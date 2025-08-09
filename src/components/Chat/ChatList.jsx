import React from 'react';
import { useChat } from '../../contexts/ChatContext';
import { useAuth } from '../../contexts/AuthContext';

export default function ChatList({ chats }) {
  const { selectChat, activeChat, onlineUsers } = useChat();
  const { user } = useAuth();

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    
    if (date.toDateString() === now.toDateString()) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
  };

  const getChatName = (chat) => {
    if (chat.type === 'group' || chat.type === 'channel') {
      return chat.name;
    }
    // For private chats, show the other person's name
    const otherUser = chat.participants?.find(p => p.id !== user.id);
    return otherUser?.fullName || 'Unknown User';
  };

  const getChatAvatar = (chat) => {
    if (chat.type === 'group' || chat.type === 'channel') {
      return chat.name?.charAt(0)?.toUpperCase() || 'G';
    }
    const otherUser = chat.participants?.find(p => p.id !== user.id);
    return otherUser?.fullName?.charAt(0)?.toUpperCase() || 'U';
  };

  const isUserOnline = (chat) => {
    if (chat.type !== 'private') return false;
    const otherUser = chat.participants?.find(p => p.id !== user.id);
    return onlineUsers.includes(otherUser?.id);
  };

  if (chats.length === 0) {
    return (
      <div className="p-4 text-center">
        <p className="text-gray-500 dark:text-gray-400">No chats yet</p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-700">
      {chats.map((chat) => (
        <div
          key={chat.id}
          onClick={() => selectChat(chat)}
          className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors duration-200 ${
            activeChat?.id === chat.id ? 'bg-blue-50 dark:bg-blue-900/20 border-r-2 border-blue-600' : ''
          }`}
        >
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                chat.type === 'channel' ? 'bg-green-600' : 
                chat.type === 'group' ? 'bg-purple-600' : 'bg-blue-600'
              }`}>
                <span className="text-white font-medium">
                  {getChatAvatar(chat)}
                </span>
              </div>
              {isUserOnline(chat) && (
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full"></div>
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-gray-900 dark:text-white truncate">
                  {getChatName(chat)}
                </h3>
                {chat.lastMessageTime && (
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {formatTime(chat.lastMessageTime)}
                  </span>
                )}
              </div>
              
              <div className="flex items-center justify-between mt-1">
                <p className="text-sm text-gray-600 dark:text-gray-300 truncate">
                  {chat.lastMessage?.content || 'No messages yet'}
                </p>
                {chat.unreadCount > 0 && (
                  <span className="bg-blue-600 text-white text-xs rounded-full px-2 py-1 min-w-[1.25rem] text-center">
                    {chat.unreadCount}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}