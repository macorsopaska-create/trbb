import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { 
  Users, 
  DollarSign, 
  TrendingUp, 
  FileText,
  Search,
  Filter,
  MessageCircle,
  Send,
  Bell,
  Eye,
  Mail,
  Phone,
  Calendar,
  AlertCircle
} from "lucide-react";
import { supabase, supportChatsAPI, supportMessagesAPI, casesAPI } from "@/lib/supabase";
import { useToast } from "@/components/ui/use-toast";

interface AdminPanelProps {
  onLogout?: () => void;
}

export default function AdminPanel({ onLogout }: AdminPanelProps) {
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("cases");
  const [selectedCase, setSelectedCase] = useState<any>(null);
  const [showCaseDialog, setShowCaseDialog] = useState(false);
  const { toast } = useToast();
  
  // Cases state
  const [cases, setCases] = useState<any[]>([]);
  const [loadingCases, setLoadingCases] = useState(true);
  const [newCaseIds, setNewCaseIds] = useState<Set<string>>(new Set());
  
  // Chat state
  const [chats, setChats] = useState<any[]>([]);
  const [selectedChat, setSelectedChat] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [unreadChats, setUnreadChats] = useState<Set<string>>(new Set());
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Request notification permission on mount
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  // Function to show browser notification
  const showBrowserNotification = (title: string, body: string) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, {
        body,
        icon: '/vite.svg',
        badge: '/vite.svg'
      });
    }
  };

  // Load cases
  useEffect(() => {
    loadCases();
  }, []);

  // Load chats
  useEffect(() => {
    loadChats();
  }, []);

  // Load messages when chat is selected
  useEffect(() => {
    if (selectedChat) {
      loadMessages(selectedChat.id);
    }
  }, [selectedChat]);

  // Real-time subscription for new cases
  useEffect(() => {
    console.log("Setting up cases subscription");
    const channel = supabase
      .channel('cases-realtime')
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'cases'
      }, (payload) => {
        console.log("New case received:", payload);
        const newCase = payload.new;
        setCases(prev => [newCase, ...prev]);
        
        // Mark case as new
        setNewCaseIds(prev => {
          const newSet = new Set(prev);
          newSet.add(newCase.id);
          return newSet;
        });
        
        toast({
          title: "🔔 New Case Submitted",
          description: `Case ${newCase.id} from ${newCase.client_name}`,
        });

        showBrowserNotification(
          "New Case Submitted",
          `${newCase.client_name} submitted a new case for $${newCase.amount_lost?.toLocaleString()}`
        );
      })
      .on('postgres_changes', {
        event: 'UPDATE',
        schema: 'public',
        table: 'cases'
      }, (payload) => {
        const updatedCase = payload.new;
        setCases(prev => prev.map(c => c.id === updatedCase.id ? updatedCase : c));
      })
      .subscribe((status) => {
        console.log("Cases subscription status:", status);
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [toast]);

  // Real-time subscription for new chats
  useEffect(() => {
    console.log("Setting up chats subscription");
    const channel = supabase
      .channel('chats-realtime')
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'support_chats'
      }, (payload) => {
        console.log("New chat received:", payload);
        const newChat = payload.new;
        setChats(prev => [newChat, ...prev]);
        
        toast({
          title: "💬 New Chat Started",
          description: `${newChat.user_name} started a conversation`,
        });

        showBrowserNotification(
          "New Chat Started",
          `${newChat.user_name} (${newChat.telegram_username}) started a conversation`
        );
      })
      .on('postgres_changes', {
        event: 'UPDATE',
        schema: 'public',
        table: 'support_chats'
      }, (payload) => {
        const updatedChat = payload.new;
        setChats(prev => prev.map(c => c.id === updatedChat.id ? updatedChat : c));
      })
      .subscribe((status) => {
        console.log("Chats subscription status:", status);
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [toast]);

  // Real-time subscription for messages in selected chat
  useEffect(() => {
    if (!selectedChat) return;

    console.log("Setting up messages subscription for chat:", selectedChat.id);

    // Clear unread status when viewing a chat
    setUnreadChats(prev => {
      const newSet = new Set(prev);
      newSet.delete(selectedChat.id);
      return newSet;
    });

    const channel = supabase
      .channel(`admin-chat-${selectedChat.id}`)
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'support_messages',
        filter: `chat_id=eq.${selectedChat.id}`
      }, (payload) => {
        console.log("New message in selected chat:", payload);
        const newMessage = {
          id: payload.new.id,
          sender: payload.new.sender,
          message: payload.new.message,
          created_at: payload.new.created_at,
          sender_name: payload.new.sender_name
        };
        
        setMessages(prev => {
          const exists = prev.some(m => m.id === newMessage.id);
          if (exists) return prev;
          return [...prev, newMessage];
        });
        setTimeout(scrollToBottom, 100);

        // Clear unread status for this chat when receiving messages while viewing it
        setUnreadChats(prev => {
          const newSet = new Set(prev);
          newSet.delete(selectedChat.id);
          return newSet;
        });
      })
      .subscribe((status) => {
        console.log("Messages subscription status:", status);
      });

    return () => {
      console.log("Cleaning up messages subscription");
      supabase.removeChannel(channel);
    };
  }, [selectedChat]);

  // Global subscription for all new messages (for notifications)
  useEffect(() => {
    console.log("Setting up global messages subscription");
    const channel = supabase
      .channel('all-messages-notifications')
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'support_messages'
      }, (payload) => {
        console.log("New message globally:", payload);
        const newMessage = payload.new as any;
        
        if (newMessage.sender === 'user') {
          // Always mark chat as having unread messages (regardless of tab or selected chat)
          setUnreadChats(prev => {
            const newSet = new Set(prev);
            newSet.add(newMessage.chat_id);
            return newSet;
          });

          setChats(prev => prev.map(chat => {
            if (chat.id === newMessage.chat_id) {
              return {
                ...chat,
                unread_count: (chat.unread_count || 0) + 1,
                last_message: newMessage.message
              };
            }
            return chat;
          }));

          // Show notification for all user messages (regardless of tab or selected chat)
          const notificationText = `${newMessage.sender_name || 'User'}: ${newMessage.message.substring(0, 50)}${newMessage.message.length > 50 ? '...' : ''}`;
          
          toast({
            title: "💬 New Support Message",
            description: notificationText,
          });

          showBrowserNotification(
            "New Support Message",
            notificationText
          );
        }
      })
      .subscribe((status) => {
        console.log("Global messages subscription status:", status);
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [toast]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const loadCases = async () => {
    setLoadingCases(true);
    const { data } = await casesAPI.getAll();
    if (data) {
      setCases(data);
    }
    setLoadingCases(false);
  };

  const loadChats = async () => {
    const { data } = await supportChatsAPI.getAll();
    if (data) {
      setChats(data);
    }
  };

  const loadMessages = async (chatId: string) => {
    const { data } = await supportMessagesAPI.getByChatId(chatId);
    if (data) {
      setMessages(data);
      setTimeout(scrollToBottom, 100);
    }
    // Reset unread count
    await supportChatsAPI.resetUnreadCount(chatId);
    loadChats(); // Refresh chat list
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedChat) return;

    const messageText = newMessage;
    setNewMessage("");

    const tempMessage = {
      id: `temp_${Date.now()}`,
      sender: 'admin',
      message: messageText,
      created_at: new Date().toISOString(),
      sender_name: 'Support Team'
    };
    setMessages(prev => [...prev, tempMessage]);
    setTimeout(scrollToBottom, 100);

    try {
      console.log("Sending admin message:", messageText);
      const { data, error } = await supportMessagesAPI.create(selectedChat.id, 'admin', messageText, 'Support Team');
      
      if (error) {
        console.error("Error sending message:", error);
        setMessages(prev => prev.filter(m => m.id !== tempMessage.id));
        toast({
          title: "Error",
          description: "Failed to send message. Please try again.",
          variant: "destructive"
        });
      } else {
        console.log("Message sent successfully:", data);
        // Replace temp message with real one
        if (data) {
          setMessages(prev => prev.map(m => m.id === tempMessage.id ? data : m));
        }
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      setMessages(prev => prev.filter(m => m.id !== tempMessage.id));
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive"
      });
    }
  };

  // Calculate stats from real data
  const stats = {
    totalClients: cases.length,
    successRate: 85,
    totalRecovered: cases.reduce((sum, c) => sum + (c.amount_lost || 0), 0),
    activeCases: cases.filter(c => c.status !== 'Completed' && c.status !== 'Closed').length
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Under Review":
        return "bg-blue-100 text-blue-700";
      case "In Progress":
        return "bg-yellow-100 text-yellow-700";
      case "Completed":
        return "bg-green-100 text-green-700";
      case "Closed":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-700";
      case "Medium":
        return "bg-orange-100 text-orange-700";
      case "Low":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const filteredCases = cases.filter(c => {
    const matchesStatus = filterStatus === "all" || c.status === filterStatus;
    const matchesSearch = c.client_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         c.id?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         c.email?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-4 sm:py-8 md:py-12 px-2 sm:px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8">
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-[hsl(220,70%,15%)]">
              Admin Dashboard
            </h1>
            <p className="text-gray-600 mt-1 sm:mt-2 text-sm sm:text-base">
              Manage cases and monitor recovery operations
            </p>
          </div>
          {onLogout && (
            <Button
              variant="outline"
              onClick={onLogout}
              size="sm"
              className="w-full sm:w-auto"
            >
              Logout
            </Button>
          )}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8">
          <Card className="border-2 hover:border-[hsl(45,100%,51%)] transition-colors">
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-gray-600 mb-1">Total Cases</p>
                  <p className="text-xl sm:text-2xl md:text-3xl font-bold text-[hsl(220,70%,15%)]">
                    {stats.totalClients}
                  </p>
                </div>
                <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-[hsl(220,70%,15%)] rounded-full flex items-center justify-center">
                  <Users className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-[hsl(45,100%,51%)]" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-[hsl(45,100%,51%)] transition-colors">
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-gray-600 mb-1">Success Rate</p>
                  <p className="text-xl sm:text-2xl md:text-3xl font-bold text-[hsl(220,70%,15%)]">
                    {stats.successRate}%
                  </p>
                </div>
                <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-[hsl(220,70%,15%)] rounded-full flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-[hsl(45,100%,51%)]" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-[hsl(45,100%,51%)] transition-colors">
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-gray-600 mb-1">Total Amount</p>
                  <p className="text-xl sm:text-2xl md:text-3xl font-bold text-[hsl(220,70%,15%)]">
                    ${(stats.totalRecovered / 1000).toFixed(0)}K
                  </p>
                </div>
                <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-[hsl(220,70%,15%)] rounded-full flex items-center justify-center">
                  <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-[hsl(45,100%,51%)]" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-[hsl(45,100%,51%)] transition-colors">
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-gray-600 mb-1">Active Cases</p>
                  <p className="text-xl sm:text-2xl md:text-3xl font-bold text-[hsl(220,70%,15%)]">
                    {stats.activeCases}
                  </p>
                </div>
                <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-[hsl(220,70%,15%)] rounded-full flex items-center justify-center">
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-[hsl(45,100%,51%)]" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs for Cases and Support Chat */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4 sm:space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="cases" className="text-xs sm:text-sm">
              <span className="hidden sm:inline">Case Management</span>
              <span className="sm:hidden">Cases</span>
              {newCaseIds.size > 0 && (
                <Badge className="ml-1 sm:ml-2 bg-red-500 text-white animate-pulse text-xs">
                  {newCaseIds.size}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="support" className="text-xs sm:text-sm">
              <span className="hidden sm:inline">Support Chat</span>
              <span className="sm:hidden">Chat</span>
              {unreadChats.size > 0 && (
                <Badge className="ml-1 sm:ml-2 bg-red-500 text-white animate-pulse text-xs">
                  {unreadChats.size}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          {/* Cases Tab */}
          <TabsContent value="cases">
            <Card className="border-2">
              <CardHeader className="bg-[hsl(220,70%,15%)] text-white p-3 sm:p-4 md:p-6">
                <CardTitle className="text-base sm:text-lg md:text-xl">Case Management</CardTitle>
              </CardHeader>
              <CardContent className="p-3 sm:p-4 md:p-6">
                {/* Filters */}
                <div className="flex flex-col gap-3 sm:gap-4 mb-4 sm:mb-6">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 text-sm"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Select value={filterStatus} onValueChange={setFilterStatus}>
                      <SelectTrigger className="w-full sm:w-[180px] text-sm">
                        <Filter className="w-4 h-4 mr-2" />
                        <SelectValue placeholder="Filter" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="Under Review">Under Review</SelectItem>
                        <SelectItem value="In Progress">In Progress</SelectItem>
                        <SelectItem value="Completed">Completed</SelectItem>
                        <SelectItem value="Closed">Closed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Table */}
                {loadingCases ? (
                  <div className="text-center py-12 text-gray-500">
                    Loading cases...
                  </div>
                ) : (
                  <>
                    <div className="rounded-lg border overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-gray-50">
                            <TableHead className="font-bold min-w-[120px]">Case ID</TableHead>
                            <TableHead className="font-bold min-w-[180px]">Client</TableHead>
                            <TableHead className="font-bold min-w-[100px]">Amount</TableHead>
                            <TableHead className="font-bold min-w-[100px]">Status</TableHead>
                            <TableHead className="font-bold min-w-[100px]">Priority</TableHead>
                            <TableHead className="font-bold min-w-[120px]">Date</TableHead>
                            <TableHead className="font-bold min-w-[100px]">Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredCases.map((caseItem) => (
                            <TableRow 
                              key={caseItem.id} 
                              className={`hover:bg-gray-50 ${newCaseIds.has(caseItem.id) ? 'bg-yellow-50 border-l-4 border-yellow-400' : ''}`}
                            >
                              <TableCell className="font-mono text-sm">
                                {caseItem.id}
                                {newCaseIds.has(caseItem.id) && (
                                  <Badge className="ml-2 bg-yellow-500 text-white animate-pulse">
                                    New
                                  </Badge>
                                )}
                              </TableCell>
                              <TableCell>
                                <div>
                                  <p className="font-semibold text-[hsl(220,70%,15%)]">
                                    {caseItem.client_name}
                                  </p>
                                  <p className="text-sm text-gray-600">{caseItem.email}</p>
                                  <p className="text-xs text-gray-500">{caseItem.telegram_username}</p>
                                </div>
                              </TableCell>
                              <TableCell className="font-semibold">
                                ${caseItem.amount_lost?.toLocaleString()}
                              </TableCell>
                              <TableCell>
                                <Badge className={getStatusColor(caseItem.status)}>
                                  {caseItem.status}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <Badge className={getPriorityColor(caseItem.priority)}>
                                  {caseItem.priority}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-sm text-gray-600">
                                {new Date(caseItem.created_at).toLocaleDateString()}
                              </TableCell>
                              <TableCell>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    setSelectedCase(caseItem);
                                    setShowCaseDialog(true);
                                    setNewCaseIds(prev => {
                                      const newSet = new Set(prev);
                                      newSet.delete(caseItem.id);
                                      return newSet;
                                    });
                                  }}
                                >
                                  <Eye className="w-4 h-4 mr-1" />
                                  View
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>

                    {filteredCases.length === 0 && (
                      <div className="text-center py-12 text-gray-500">
                        {cases.length === 0 ? "No cases submitted yet" : "No cases found matching your filters"}
                      </div>
                    )}
                  </>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Support Chat Tab */}
          <TabsContent value="support">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
              {/* Chat List */}
              <Card className="lg:col-span-1">
                <CardHeader className="bg-[hsl(220,70%,15%)] text-white p-3 sm:p-4">
                  <CardTitle className="text-sm sm:text-base md:text-lg">Active Chats</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y max-h-[300px] sm:max-h-[400px] lg:max-h-[600px] overflow-y-auto">
                    {chats.length === 0 && (
                      <div className="p-4 sm:p-6 text-center text-gray-500 text-sm">
                        No active chats
                      </div>
                    )}
                    {chats.map((chat) => (
                      <div
                        key={chat.id}
                        onClick={() => {
                          setSelectedChat(chat);
                          setUnreadChats(prev => {
                            const newSet = new Set(prev);
                            newSet.delete(chat.id);
                            return newSet;
                          });
                        }}
                        className={`p-3 sm:p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                          selectedChat?.id === chat.id ? 'bg-amber-50 border-l-4 border-[hsl(45,100%,51%)]' : ''
                        } ${unreadChats.has(chat.id) ? 'bg-yellow-50 border-l-4 border-yellow-400' : ''}`}
                      >
                        <div className="flex justify-between items-start mb-1">
                          <p className="font-semibold text-[hsl(220,70%,15%)] text-sm sm:text-base">
                            {chat.user_name}
                            {unreadChats.has(chat.id) && (
                              <Badge className="ml-2 bg-yellow-500 text-white animate-pulse text-xs">
                                New
                              </Badge>
                            )}
                          </p>
                          {chat.unread_count > 0 && (
                            <Badge className="bg-red-500 text-white animate-pulse text-xs">
                              {chat.unread_count}
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm text-gray-600 truncate">
                          {chat.user_email}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {chat.telegram_username}
                        </p>
                        {chat.last_message && (
                          <p className="text-xs text-gray-600 mt-2 italic truncate">
                            "{chat.last_message}"
                          </p>
                        )}
                        <p className="text-xs text-gray-400 mt-1">
                          {new Date(chat.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Chat Messages */}
              <Card className="lg:col-span-2">
                <CardHeader className="bg-[hsl(220,70%,15%)] text-white p-3 sm:p-4">
                  <CardTitle className="text-sm sm:text-base md:text-lg truncate">
                    {selectedChat ? `Chat with ${selectedChat.user_name}` : 'Select a chat'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  {!selectedChat ? (
                    <div className="flex items-center justify-center h-[300px] sm:h-[400px] lg:h-[600px] text-gray-500">
                      <div className="text-center p-4">
                        <MessageCircle className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 text-gray-300" />
                        <p className="text-sm sm:text-base">Select a chat to view messages</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col h-[300px] sm:h-[400px] lg:h-[600px]">
                      {/* Messages Area */}
                      <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 bg-gray-50">
                        {messages.length === 0 && (
                          <div className="text-center text-gray-500 text-xs sm:text-sm mt-8">
                            No messages yet
                          </div>
                        )}
                        {messages.map((msg) => (
                          <div
                            key={msg.id}
                            className={`flex ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}
                          >
                            <div
                              className={`max-w-[85%] sm:max-w-[75%] rounded-lg p-2 sm:p-3 ${
                                msg.sender === 'admin'
                                  ? 'bg-[hsl(45,100%,51%)] text-[hsl(220,70%,15%)]'
                                  : 'bg-white text-gray-800 border border-gray-200'
                              }`}
                            >
                              {msg.sender_name && (
                                <p className="text-xs font-semibold mb-1">
                                  {msg.sender_name}
                                </p>
                              )}
                              <p className="text-xs sm:text-sm">{msg.message}</p>
                              <p className="text-xs mt-1 opacity-70">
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

                      {/* Input Area */}
                      <div className="p-3 sm:p-4 border-t bg-white">
                        <div className="flex gap-2">
                          <Input
                            placeholder="Type your response..."
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                handleSendMessage();
                              }
                            }}
                            className="text-sm"
                          />
                          <Button
                            onClick={handleSendMessage}
                            disabled={!newMessage.trim()}
                            className="bg-[hsl(45,100%,51%)] hover:bg-[hsl(45,100%,45%)] text-[hsl(220,70%,15%)]"
                          >
                            <Send className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Case Details Dialog */}
        <Dialog open={showCaseDialog} onOpenChange={setShowCaseDialog}>
          <DialogContent className="w-[95vw] max-w-3xl max-h-[90vh] overflow-y-auto p-3 sm:p-4 md:p-6">
            <DialogHeader>
              <DialogTitle className="text-lg sm:text-xl md:text-2xl text-[hsl(220,70%,15%)]">
                Case Details
              </DialogTitle>
            </DialogHeader>
            
            {selectedCase && (
              <div className="space-y-4 sm:space-y-6">
                {/* Case ID and Status */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 sm:p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-xs sm:text-sm text-gray-600">Case ID</p>
                    <p className="text-base sm:text-lg md:text-xl font-bold text-[hsl(220,70%,15%)] font-mono break-all">
                      {selectedCase.id}
                    </p>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    <Badge className={getStatusColor(selectedCase.status)}>
                      {selectedCase.status}
                    </Badge>
                    <Badge className={getPriorityColor(selectedCase.priority)}>
                      {selectedCase.priority}
                    </Badge>
                  </div>
                </div>

                {/* Client Information */}
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-[hsl(220,70%,15%)] mb-2 sm:mb-3">
                    Client Information
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 bg-gray-50 rounded-lg">
                      <Users className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(45,100%,51%)] mt-0.5 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm text-gray-600">Full Name</p>
                        <p className="font-semibold text-[hsl(220,70%,15%)] text-sm sm:text-base truncate">
                          {selectedCase.client_name}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 bg-gray-50 rounded-lg">
                      <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(45,100%,51%)] mt-0.5 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm text-gray-600">Email</p>
                        <p className="font-semibold text-[hsl(220,70%,15%)] text-sm sm:text-base break-all">
                          {selectedCase.email}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 bg-gray-50 rounded-lg">
                      <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(45,100%,51%)] mt-0.5 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm text-gray-600">Phone</p>
                        <p className="font-semibold text-[hsl(220,70%,15%)] text-sm sm:text-base">
                          {selectedCase.phone}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 bg-gray-50 rounded-lg">
                      <Send className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(45,100%,51%)] mt-0.5 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm text-gray-600">Telegram</p>
                        <p className="font-semibold text-[hsl(220,70%,15%)] text-sm sm:text-base truncate">
                          {selectedCase.telegram_username}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Scam Details */}
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-[hsl(220,70%,15%)] mb-2 sm:mb-3">
                    Scam Details
                  </h3>
                  <div className="space-y-3 sm:space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <div className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 bg-red-50 border border-red-200 rounded-lg">
                        <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-red-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-xs sm:text-sm text-gray-600">Amount Lost</p>
                          <p className="text-base sm:text-lg md:text-xl font-bold text-red-600">
                            ${selectedCase.amount_lost?.toLocaleString()}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 bg-gray-50 rounded-lg">
                        <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(45,100%,51%)] mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-xs sm:text-sm text-gray-600">Date of Scam</p>
                          <p className="font-semibold text-[hsl(220,70%,15%)] text-sm sm:text-base">
                            {new Date(selectedCase.date_of_scam).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </p>
                        </div>
                      </div>
                    </div>

                    {selectedCase.scammer_contact && (
                      <div className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 bg-gray-50 rounded-lg">
                        <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(45,100%,51%)] mt-0.5 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs sm:text-sm text-gray-600">Scammer Contact</p>
                          <p className="font-semibold text-[hsl(220,70%,15%)] text-sm sm:text-base break-all">
                            {selectedCase.scammer_contact}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="p-3 sm:p-4 bg-gray-50 rounded-lg">
                      <p className="text-xs sm:text-sm text-gray-600 mb-2">Description</p>
                      <p className="text-[hsl(220,70%,15%)] whitespace-pre-wrap text-sm sm:text-base">
                        {selectedCase.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Timestamps */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-3 sm:pt-4 border-t">
                  <div>
                    <p className="text-xs sm:text-sm text-gray-600">Submitted On</p>
                    <p className="font-semibold text-[hsl(220,70%,15%)] text-sm sm:text-base">
                      {new Date(selectedCase.created_at).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm text-gray-600">Last Updated</p>
                    <p className="font-semibold text-[hsl(220,70%,15%)] text-sm sm:text-base">
                      {new Date(selectedCase.updated_at).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}