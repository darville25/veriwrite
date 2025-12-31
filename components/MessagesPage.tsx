
import React, { useState } from 'react';
import { MOCK_MESSAGES } from '../constants';

const MessagesPage: React.FC = () => {
  const [messages, setMessages] = useState(MOCK_MESSAGES);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (!input.trim()) return;
    const newMessage = {
      id: Date.now().toString(),
      sender: 'Me',
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };
    setMessages([...messages, newMessage]);
    setInput('');
  };

  return (
    <div className="h-[calc(100vh-160px)] flex flex-col bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden animate-in fade-in duration-500">
      {/* Header */}
      <header className="px-8 py-5 border-b border-gray-100 flex items-center gap-4">
        <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">S</div>
        <div>
          <h2 className="font-bold text-gray-900">Sarah (Support Lead)</h2>
          <p className="text-xs text-green-500 flex items-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            Online
          </p>
        </div>
      </header>

      {/* Message List */}
      <div className="flex-1 overflow-auto p-8 space-y-6 flex flex-col">
        {messages.map((m) => (
          <div key={m.id} className={`max-w-[80%] flex flex-col ${m.isMe ? 'self-end items-end' : 'self-start items-start'}`}>
            <div className={`px-5 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
              m.isMe ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-800'
            }`}>
              {m.content}
            </div>
            <span className="text-[10px] text-gray-400 mt-1 font-bold">{m.timestamp}</span>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="p-6 border-t border-gray-100 bg-gray-50/50">
        <div className="flex gap-4">
          <input 
            type="text" 
            className="flex-1 px-6 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none bg-white shadow-inner"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          />
          <button 
            onClick={sendMessage}
            className="bg-indigo-600 text-white w-12 h-12 rounded-xl flex items-center justify-center hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;
