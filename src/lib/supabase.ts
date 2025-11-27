import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Cases API
export const casesAPI = {
  create: async (caseData: {
    id: string;
    client_name: string;
    email: string;
    phone: string;
    telegram_username: string;
    amount_lost: number;
    date_of_scam: string;
    scammer_contact?: string;
    description: string;
  }) => {
    return await supabase
      .from('cases')
      .insert(caseData)
      .select()
      .single();
  },

  getAll: async () => {
    return await supabase
      .from('cases')
      .select('*')
      .order('created_at', { ascending: false });
  },

  updateStatus: async (caseId: string, status: string) => {
    return await supabase
      .from('cases')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', caseId);
  },

  updatePriority: async (caseId: string, priority: string) => {
    return await supabase
      .from('cases')
      .update({ priority, updated_at: new Date().toISOString() })
      .eq('id', caseId);
  }
};

// Support Chats API
export const supportChatsAPI = {
  create: async (caseId: string, userName: string, userEmail: string, telegramUsername: string) => {
    return await supabase
      .from('support_chats')
      .insert({
        case_id: caseId || null,
        user_name: userName,
        user_email: userEmail,
        telegram_username: telegramUsername,
        status: 'active',
        unread_count: 0
      })
      .select()
      .single();
  },

  getAll: async () => {
    return await supabase
      .from('support_chats')
      .select('*')
      .order('updated_at', { ascending: false });
  },

  updateStatus: async (chatId: string, status: string) => {
    return await supabase
      .from('support_chats')
      .update({ status })
      .eq('id', chatId);
  },

  incrementUnreadCount: async (chatId: string) => {
    const { data } = await supabase
      .from('support_chats')
      .select('unread_count')
      .eq('id', chatId)
      .single();
    
    if (data) {
      return await supabase
        .from('support_chats')
        .update({ unread_count: (data.unread_count || 0) + 1 })
        .eq('id', chatId);
    }
  },

  resetUnreadCount: async (chatId: string) => {
    return await supabase
      .from('support_chats')
      .update({ unread_count: 0 })
      .eq('id', chatId);
  }
};

// Support Messages API
export const supportMessagesAPI = {
  create: async (chatId: string, sender: 'user' | 'admin', message: string, senderName?: string) => {
    return await supabase
      .from('support_messages')
      .insert({
        chat_id: chatId,
        sender,
        message,
        sender_name: senderName
      })
      .select()
      .single();
  },

  getByChatId: async (chatId: string) => {
    return await supabase
      .from('support_messages')
      .select('*')
      .eq('chat_id', chatId)
      .order('created_at', { ascending: true });
  }
};