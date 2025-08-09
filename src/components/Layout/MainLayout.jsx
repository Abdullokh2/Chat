import React from 'react';
import Sidebar from './Sidebar';
import ChatArea from '../Chat/ChatArea';
import { useChat } from '../../contexts/ChatContext';

export default function MainLayout() {
  const { activeChat } = useChat();

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        {activeChat ? (
          <ChatArea />
        ) : (
          <div className="flex-1 flex items-center justify-center bg-white dark:bg-gray-800">
            <div className="text-center">
              <div className="mb-4">
                <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-4xl text-gray-400">💬</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Select a chat to start messaging
              </h3>
              <p className="text-gray-500 dark:text-gray-400">
                Choose a conversation from the sidebar to begin
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}