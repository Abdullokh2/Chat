import React, { useRef, useEffect } from 'react';
import { Download, FileText } from 'lucide-react';
import { useChat } from '../../contexts/ChatContext';
import { useAuth } from '../../contexts/AuthContext';

export default function MessageList() {
  const { messages, activeChat } = useChat();
  const { user } = useAuth();
  const messagesEndRef = useRef(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const getSenderName = (senderId) => {
    if (senderId === user.id) return 'You';
    const sender = activeChat?.participants?.find(p => p.id === senderId);
    return sender?.fullName?.split(' ')[0] || 'Unknown';
  };

  const getSenderAvatar = (senderId) => {
    if (senderId === user.id) return user.fullName?.charAt(0)?.toUpperCase() || 'Y';
    const sender = activeChat?.participants?.find(p => p.id === senderId);
    return sender?.fullName?.charAt(0)?.toUpperCase() || 'U';
  };

  const downloadFile = (file) => {
    const link = document.createElement('a');
    link.href = file.data;
    link.download = file.name;
    link.click();
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center">
          <div className="text-6xl mb-4">💬</div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No messages yet
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Start the conversation by sending a message
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 animate-fadeIn">
      {messages.map((message) => {
        const isOwn = message.senderId === user.id;
        const showAvatar = activeChat?.type !== 'private';
        
        return (
          <div
            key={message.id}
            className={`flex ${isOwn ? 'justify-end' : 'justify-start'} ${
              showAvatar && !isOwn ? 'items-end space-x-2' : ''
            } animate-messageSlideIn`}
          >
            {showAvatar && !isOwn && (
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0 animate-bounceIn">
                <span className="text-white text-xs font-medium">
                  {getSenderAvatar(message.senderId)}
                </span>
              </div>
            )}
            
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                isOwn
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-br-sm shadow-lg'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-bl-sm shadow-md'
              } transform hover:scale-[1.02] transition-all duration-200`}
            >
              {showAvatar && !isOwn && activeChat?.type === 'group' && (
                <div className="text-xs font-medium mb-1 text-blue-600 dark:text-blue-400">
                  {getSenderName(message.senderId)}
                </div>
              )}
              
              {message.type === 'text' && (
                <div className="break-words animate-fadeIn">{message.content}</div>
              )}
              
              {message.type === 'image' && (
                <div className="animate-fadeIn">
                  <img
                    src={message.file?.data}
                    alt={message.file?.name}
                    className="max-w-full h-auto rounded-lg mb-2 hover:scale-105 transition-transform duration-200 cursor-pointer"
                  />
                  <div className="text-xs opacity-75">{message.content}</div>
                </div>
              )}
              
              {message.type === 'file' && (
                <div className="flex items-center space-x-2 animate-fadeIn">
                  <div className="p-2 bg-white bg-opacity-20 rounded hover:bg-opacity-30 transition-colors duration-200">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">
                      {message.file?.name}
                    </div>
                    <div className="text-xs opacity-75">
                      {formatFileSize(message.file?.size)}
                    </div>
                  </div>
                  <button
                    onClick={() => downloadFile(message.file)}
                    className="p-1 hover:bg-white hover:bg-opacity-20 rounded transition-all duration-200 hover:scale-110"
                  >
                    <Download className="h-4 w-4" />
                  </button>
                </div>
              )}
              
              <div className={`text-xs mt-1 ${isOwn ? 'text-blue-200' : 'text-gray-500 dark:text-gray-400'}`}>
                {formatTime(message.timestamp)}
                {isOwn && message.readBy && message.readBy.length > 1 && (
                  <span className="ml-1 animate-pulse">✓✓</span>
                )}
              </div>
            </div>
          </div>
        );
      })}
      <div ref={messagesEndRef} />
    </div>
  );
}