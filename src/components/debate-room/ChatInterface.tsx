import { useState } from 'react';
import { Users, MessageSquare, Send } from 'lucide-react';

export interface DebateChatMessage {
  id: number;
  user: string;
  message: string;
  time: string;
}

interface ChatInterfaceProps {
  messages: DebateChatMessage[];
  onSendMessage: (msg: string) => void;
  viewers: number;
  canSendMessage?: boolean;
  className?: string; 
}

export function ChatInterface({ messages, onSendMessage, viewers, canSendMessage = true, className }: ChatInterfaceProps) {
  const [activeTab, setActiveTab] = useState<'chat' | 'voters'>('chat');
  const [inputVal, setInputVal] = useState("");

  const handleSend = () => {
    if (canSendMessage && inputVal.trim()) {
      onSendMessage(inputVal);
      setInputVal("");
    }
  };

  return (
    <div className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden custom-scrollbar transition-colors ${className}`}>
      {/* Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 shrink-0">
        <button
          onClick={() => setActiveTab('voters')}
          className={`flex-1 px-4 py-3 flex items-center justify-center gap-2 transition-all text-sm font-medium ${
            activeTab === 'voters' 
              ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border-b-2 border-blue-600' 
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/50'
          }`}
        >
          <Users className="w-4 h-4" />
          Audience
        </button>
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex-1 px-4 py-3 flex items-center justify-center gap-2 transition-all text-sm font-medium ${
            activeTab === 'chat' 
              ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border-b-2 border-blue-600' 
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/50'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          Chat
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        {activeTab === 'voters' && (
          <div className="space-y-3">
            <p className="text-slate-500 text-center text-sm py-4">{viewers} viewers watching</p>
            {[...Array(8)].map((_, i) => (
              <div key={i} className="flex items-center gap-3 p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-700">
                <div className="w-8 h-8 rounded-full bg-linear-to-br from-blue-500 to-teal-500 flex items-center justify-center text-white text-xs font-bold shadow-sm">
                  U{i + 1}
                </div>
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium">User {i + 1}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'chat' && (
          <div className="space-y-3">
            {messages.map((msg) => (
              <div key={msg.id} className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg">
                <div className="flex justify-between mb-1">
                  <span className="text-blue-600 dark:text-blue-400 text-sm font-medium">{msg.user}</span>
                  <span className="text-slate-500 text-[10px]">{msg.time}</span>
                </div>
                <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">{msg.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Input Area */}
      {activeTab === 'chat' && (
        <div className="border-t border-slate-200 dark:border-slate-800 p-3 shrink-0 bg-white dark:bg-slate-900">
          <div className="flex gap-2">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              disabled={!canSendMessage}
              placeholder={canSendMessage ? "Type a message..." : "Available on your turn"}
              className="flex-1 px-3 py-2 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-500 text-sm transition-all"
            />
            <button
              onClick={handleSend}
              disabled={!canSendMessage || !inputVal.trim()}
              className="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-all shrink-0 text-white"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}