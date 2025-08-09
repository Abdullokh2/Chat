import React, { useState, useEffect } from 'react';
import { X, Search, Users, Hash, Lock, Plus } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useChat } from '../../contexts/ChatContext';
import { apiRequest } from '../../config/api';
import CreateGroupModal from './CreateGroupModal';
import CreateChannelModal from './CreateChannelModal';

export default function NewChatModal({ onClose }) {
  const [activeTab, setActiveTab] = useState('private');
  const [searchQuery, setSearchQuery] = useState('');
  const [users, setUsers] = useState([]);
  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const [showCreateChannel, setShowCreateChannel] = useState(false);
  
  const { user } = useAuth();
  const { createChat } = useChat();

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await apiRequest('/api/users');
      setUsers(data.filter(u => u.id !== user.id));
    } catch (error) {
      console.error('Error loading users:', error);
    }
  };

  const filteredUsers = users.filter(u => 
    u.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePrivateChat = async (selectedUser) => {
    await createChat([user, selectedUser], 'private');
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fadeIn">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-md max-h-[80vh] overflow-hidden transform animate-slideUp">
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Start New Chat
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors duration-200"
          >
            <X className="h-5 w-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setActiveTab('private')}
            className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 text-sm font-medium ${
              activeTab === 'private'
                ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            <Lock className="h-4 w-4" />
            <span>Private</span>
          </button>
          <button
            onClick={() => setActiveTab('group')}
            className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 text-sm font-medium transition-colors duration-200 ${
              activeTab === 'group'
                ? 'text-purple-600 dark:text-purple-400 border-b-2 border-purple-600 dark:border-purple-400'
                : 'text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400'
            }`}
          >
            <Users className="h-4 w-4" />
            <span>Group</span>
          </button>
          <button
            onClick={() => setActiveTab('channel')}
            className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 text-sm font-medium transition-colors duration-200 ${
              activeTab === 'channel'
                ? 'text-green-600 dark:text-green-400 border-b-2 border-green-600 dark:border-green-400'
                : 'text-gray-500 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400'
            }`}
          >
            <Hash className="h-4 w-4" />
            <span>Channel</span>
          </button>
        </div>

        <div className="p-4 space-y-4">
          {activeTab === 'private' ? (
            <>
              {/* Search users */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search users..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-700 border-0 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                />
              </div>

              {/* User list */}
              <div className="max-h-64 overflow-y-auto space-y-2">
                {filteredUsers.map(u => (
                  <div
                    key={u.id}
                    onClick={() => handlePrivateChat(u)}
                    className="flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-all duration-200 hover:bg-gray-50 dark:hover:bg-gray-700 hover:scale-[0.98] animate-slideIn"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-medium">
                        {u.fullName.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-gray-900 dark:text-white">
                        {u.fullName}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400 truncate">
                        {u.email}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : activeTab === 'group' ? (
            <div className="text-center py-8">
              <div
                onClick={() => setShowCreateGroup(true)}
                className="inline-flex flex-col items-center p-6 border-2 border-dashed border-purple-300 dark:border-purple-600 rounded-xl cursor-pointer hover:border-purple-400 dark:hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/10 transition-all duration-200 group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200">
                  <Plus className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Create New Group</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
                  Start a group chat with multiple people
                </p>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <div
                onClick={() => setShowCreateChannel(true)}
                className="inline-flex flex-col items-center p-6 border-2 border-dashed border-green-300 dark:border-green-600 rounded-xl cursor-pointer hover:border-green-400 dark:hover:border-green-500 hover:bg-green-50 dark:hover:bg-green-900/10 transition-all duration-200 group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200">
                  <Plus className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Create New Channel</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
                  Create a channel for broadcasting messages
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      </div>

      {/* Modals */}
      {showCreateGroup && (
        <CreateGroupModal onClose={() => setShowCreateGroup(false)} />
      )}
      
      {showCreateChannel && (
        <CreateChannelModal onClose={() => setShowCreateChannel(false)} />
      )}
    </>
  );
}