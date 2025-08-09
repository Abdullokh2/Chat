import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { apiRequest } from '../config/api';

const ChatContext = createContext();

export function useChat() {
  return useContext(ChatContext);
}

export function ChatProvider({ children }) {
  const { socket, user } = useAuth();
  const [chats, setChats] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [typingUsers, setTypingUsers] = useState([]);

  useEffect(() => {
    if (socket && user) {
      // Load chats
      loadChats();

      // Socket event listeners
      socket.on('message', (message) => {
        if (activeChat && message.chatId === activeChat.id) {
          setMessages(prev => [...prev, message]);
        }
        updateChatLastMessage(message);
      });

      socket.on('online_users', (users) => {
        setOnlineUsers(users);
      });

      socket.on('user_typing', ({ userId, chatId, isTyping }) => {
        if (activeChat && chatId === activeChat.id) {
          setTypingUsers(prev => {
            if (isTyping) {
              return [...prev.filter(id => id !== userId), userId];
            } else {
              return prev.filter(id => id !== userId);
            }
          });
        }
      });

      socket.on('message_read', ({ messageId, userId }) => {
        setMessages(prev => prev.map(msg => 
          msg.id === messageId ? { ...msg, readBy: [...(msg.readBy || []), userId] } : msg
        ));
      });

      return () => {
        socket.off('message');
        socket.off('online_users');
        socket.off('user_typing');
        socket.off('message_read');
      };
    }
  }, [socket, user, activeChat]);

  const loadChats = async () => {
    try {
      const data = await apiRequest(`/api/chats?userId=${user.id}`);
      setChats(data);
    } catch (error) {
      console.error('Error loading chats:', error);
    }
  };

  const loadMessages = async (chatId) => {
    try {
      const data = await apiRequest(`/api/messages/${chatId}`);
      setMessages(data);
      
      // Mark messages as read
      socket.emit('mark_read', { chatId, userId: user.id });
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  const sendMessage = (content, type = 'text', file = null) => {
    if (activeChat && socket) {
      const message = {
        id: Date.now().toString(),
        chatId: activeChat.id,
        senderId: user.id,
        content,
        type,
        timestamp: new Date().toISOString(),
        file
      };

      socket.emit('send_message', message);
    }
  };

  const createChat = async (participants, type = 'private', name = '') => {
    try {
      const newChat = await apiRequest('/api/chats', {
        method: 'POST',
        body: JSON.stringify({
          participants,
          type,
          name,
          createdBy: user.id
        }),
      });

      setChats(prev => [newChat, ...prev]);
      return newChat;
    } catch (error) {
      console.error('Error creating chat:', error);
    }
  };

  const selectChat = (chat) => {
    setActiveChat(chat);
    setMessages([]);
    setTypingUsers([]);
    loadMessages(chat.id);
    socket.emit('join_chat', chat.id);
  };

  const startTyping = () => {
    if (activeChat && socket) {
      socket.emit('typing', { chatId: activeChat.id, isTyping: true });
    }
  };

  const stopTyping = () => {
    if (activeChat && socket) {
      socket.emit('typing', { chatId: activeChat.id, isTyping: false });
    }
  };

  const updateChatLastMessage = (message) => {
    setChats(prev => prev.map(chat => 
      chat.id === message.chatId 
        ? { ...chat, lastMessage: message, lastMessageTime: message.timestamp }
        : chat
    ));
  };

  const value = {
    chats,
    activeChat,
    messages,
    onlineUsers,
    typingUsers,
    sendMessage,
    createChat,
    selectChat,
    startTyping,
    stopTyping,
    loadChats
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
}