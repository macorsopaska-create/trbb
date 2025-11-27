import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircle, Send, X, AlertCircle } from "lucide-react";
import { supabase, supportChatsAPI, supportMessagesAPI } from "@/lib/supabase";
import { useToast } from "@/components/ui/use-toast";

interface Message {
  id: string;
  sender: 'user' | 'admin';
  message: string;
  created_at: string;
  sender_name?: string;
}

const CHAT_SESSION_KEY = 'trb_chat_session';

export default function SupportChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [chatId, setChatId] = useState<string | null>(null);
  const [telegramUsername, setTelegramUsername] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  // Load session on mount
  useEffect(() => {
    const savedSession = localStorage.getItem(CHAT_SESSION_KEY);
    if (savedSession) {
      try {
        const session = JSON.parse(savedSession);
        setChatId(session.chatId);
        setTelegramUsername(session.telegramUsername);
        setIsAuthenticated(true);
        loadMessages(session.chatId);
      } catch (err) {
        console.error("Failed to load session:", err);
        localStorage.removeItem(CHAT_SESSION_KEY);
      }
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Subscribe to new messages
  useEffect(() => {
    if (!chatId) return;

    console.log("Setting up real-time subscription for chat:", chatId);

    const channel = supabase
      .channel(`chat-${chatId}`)
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'support_messages',
        filter: `chat_id=eq.${chatId}`
      }, (payload) => {
        console.log("New message received:", payload);
        const newMessage = {
          id: payload.new.id,
          sender: payload.new.sender,
          message: payload.new.message,
          created_at: payload.new.created_at,
          sender_name: payload.new.sender_name
        } as Message;
        
        setMessages(prev => {
          const exists = prev.some(m => m.id === newMessage.id);
          if (exists) return prev;
          return [...prev, newMessage];
        });
        setTimeout(scrollToBottom, 100);
      })
      .subscribe((status) => {
        console.log("Subscription status:", status);
      });

    return () => {
      console.log("Cleaning up subscription");
      supabase.removeChannel(channel);
    };
  }, [chatId]);

  const loadMessages = async (chatId: string) => {
    const { data } = await supportMessagesAPI.getByChatId(chatId);
    if (data) {
      setMessages(data);
      setTimeout(scrollToBottom, 100);
    }
  };

  const handleStartChat = async () => {
    if (!telegramUsername) {
      setError("Please enter your Telegram username");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const { data, error: apiError } = await supportChatsAPI.create(
        '',
        telegramUsername,
        `${telegramUsername}@telegram.user`,
        telegramUsername
      );

      if (apiError) {
        console.error("Error creating chat:", apiError);
        setError("Failed to start chat. Please try again.");
        toast({
          title: "Error",
          description: "Failed to start chat. Please try again.",
          variant: "destructive"
        });
        return;
      }

      if (data) {
        setChatId(data.id);
        setIsAuthenticated(true);
        
        // Save session
        localStorage.setItem(CHAT_SESSION_KEY, JSON.stringify({
          chatId: data.id,
          telegramUsername
        }));
        
        const { data: messagesData } = await supportMessagesAPI.getByChatId(data.id);
        if (messagesData) {
          setMessages(messagesData);
        }

        toast({
          title: "Chat started",
          description: "You can now send messages to our support team."
        });
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      setError("An unexpected error occurred. Please try again.");
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async () => {
    if (!message.trim() || !chatId) return;

    const messageText = message;
    setMessage("");

    const tempId = `temp_${Date.now()}`;
    const tempMessage: Message = {
      id: tempId,
      sender: 'user',
      message: messageText,
      created_at: new Date().toISOString(),
      sender_name: telegramUsername
    };
    setMessages(prev => [...prev, tempMessage]);

    try {
      const { data, error: sendError } = await supportMessagesAPI.create(chatId, 'user', messageText, telegramUsername);
      
      if (sendError) {
        console.error("Error sending message:", sendError);
        setMessages(prev => prev.filter(m => m.id !== tempId));
        toast({
          title: "Error",
          description: "Failed to send message. Please try again.",
          variant: "destructive"
        });
      } else if (data) {
        // Replace temp message with real one from database
        setMessages(prev => prev.map(m => m.id === tempId ? data : m));
      }
    } catch (err) {
      console.error("Unexpected error sending message:", err);
      setMessages(prev => prev.filter(m => m.id !== tempId));
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (isAuthenticated) {
        handleSendMessage();
      } else {
        handleStartChat();
      }
    }
  };

  return (
    <>
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[hsl(45,100%,51%)] hover:bg-[hsl(45,100%,45%)] text-[hsl(220,70%,15%)] shadow-2xl z-50"
        >
          <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
        </Button>
      )}

      {isOpen && (
        <Card className="fixed bottom-0 right-0 sm:bottom-6 sm:right-6 w-full sm:w-96 h-[100dvh] sm:h-[600px] sm:max-h-[80vh] shadow-2xl z-50 flex flex-col sm:rounded-lg rounded-none">
          <CardHeader className="bg-[hsl(220,70%,15%)] text-white sm:rounded-t-lg p-3 sm:p-4">
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className="text-base sm:text-lg">Live Support</CardTitle>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 h-8 w-8 p-0"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
            {!isAuthenticated ? (
              <div className="flex-1 flex flex-col justify-center p-4 sm:p-6 space-y-4">
                <div>
                  <h3 className="font-semibold text-[hsl(220,70%,15%)] mb-2 text-sm sm:text-base">
                    Start a conversation
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mb-4">
                    Enter your Telegram username to begin chatting with our support team.
                  </p>
                </div>
                
                {error && (
                  <div className="flex items-center gap-2 p-2 sm:p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-xs sm:text-sm">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}
                
                <div className="space-y-3">
                  <Input
                    placeholder="@username"
                    value={telegramUsername}
                    onChange={(e) => {
                      setTelegramUsername(e.target.value);
                      setError(null);
                    }}
                    onKeyPress={handleKeyPress}
                    disabled={isLoading}
                    autoFocus
                    className="text-sm"
                  />
                  <Button
                    onClick={handleStartChat}
                    className="w-full bg-[hsl(45,100%,51%)] hover:bg-[hsl(45,100%,45%)] text-[hsl(220,70%,15%)] text-sm"
                    disabled={!telegramUsername || isLoading}
                  >
                    {isLoading ? "Starting..." : "Start Chat"}
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 bg-gray-50">
                  {messages.length === 0 && (
                    <div className="text-center text-gray-500 text-xs sm:text-sm mt-8">
                      No messages yet. Start the conversation!
                    </div>
                  )}
                  
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] sm:max-w-[75%] rounded-lg p-2 sm:p-3 ${
                          msg.sender === 'user'
                            ? 'bg-[hsl(45,100%,51%)] text-[hsl(220,70%,15%)]'
                            : 'bg-white text-gray-800 border border-gray-200'
                        }`}
                      >
                        {msg.sender === 'admin' && msg.sender_name && (
                          <p className="text-xs font-semibold mb-1 text-gray-600">
                            {msg.sender_name}
                          </p>
                        )}
                        <p className="text-xs sm:text-sm">{msg.message}</p>
                        <p className={`text-xs mt-1 ${
                          msg.sender === 'user' ? 'text-[hsl(220,70%,15%)]/70' : 'text-gray-500'
                        }`}>
                          {new Date(msg.created_at).toLocaleTimeString([], { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </p>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                <div className="p-3 sm:p-4 border-t bg-white">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Type your message..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="text-sm"
                    />
                    <Button
                      onClick={handleSendMessage}
                      disabled={!message.trim()}
                      className="bg-[hsl(45,100%,51%)] hover:bg-[hsl(45,100%,45%)] text-[hsl(220,70%,15%)]"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      )}
    </>
  );
}