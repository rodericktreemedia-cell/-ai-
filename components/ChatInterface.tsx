
import React, { useState, useEffect, useRef } from 'react';
import { generateProfessionalResponse } from '../services/gemini';
import { ClientProfile, ChatMessage, KnowledgeItem } from '../types';

interface ChatInterfaceProps {
  activeClient: ClientProfile | null;
  clients: ClientProfile[];
  knowledgeBase: KnowledgeItem[];
  onSelectClient: (client: ClientProfile) => void;
  onUpdateChatHistory: (clientId: string, history: ChatMessage[]) => void;
  onSaveAsCase: (title: string, content: string) => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ 
  activeClient, 
  clients, 
  knowledgeBase, 
  onSelectClient, 
  onUpdateChatHistory,
  onSaveAsCase 
}) => {
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showClientList, setShowClientList] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleClientSelect = (client: ClientProfile) => {
    onSelectClient(client);
    if (window.innerWidth < 1024) {
      setShowClientList(false);
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [activeClient?.id, activeClient?.chatHistory]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading || !activeClient) return;

    const newUserMessage: ChatMessage = { role: 'user', content: inputValue };
    const newHistory = [...activeClient.chatHistory, newUserMessage];
    
    onUpdateChatHistory(activeClient.id, newHistory);
    setInputValue('');
    setIsLoading(true);

    try {
      const aiResponse = await generateProfessionalResponse(
        inputValue,
        activeClient.chatHistory,
        activeClient,
        knowledgeBase
      );
      const finalHistory: ChatMessage[] = [...newHistory, { role: 'model', content: aiResponse }];
      onUpdateChatHistory(activeClient.id, finalHistory);
    } catch (error) {
      onUpdateChatHistory(activeClient.id, [...newHistory, { role: 'model', content: "网络拥堵或生成出错，请稍后重试。" }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveToKnowledge = () => {
    if (!activeClient || activeClient.chatHistory.length === 0) return;
    const title = `${activeClient.childName} - ${activeClient.problem} 辅助记录`;
    const content = activeClient.chatHistory
      .map(m => `${m.role === 'user' ? '客户反馈' : '话术指导'}: ${m.content}`)
      .join('\n\n');
    onSaveAsCase(title, content);
    alert('该沟通记录已成功入库。');
  };

  return (
    <div className="flex h-full bg-[#f1f5f9] relative flex-col lg:flex-row overflow-hidden">
      {/* 客户列表切换按钮 (仅移动端) */}
      <button 
        onClick={() => setShowClientList(!showClientList)}
        className="lg:hidden fixed top-6 right-6 z-[60] bg-white/80 backdrop-blur-xl shadow-2xl w-14 h-14 rounded-full flex items-center justify-center border border-slate-200/50 active:scale-95 transition-transform"
      >
        <i className={`fas ${showClientList ? 'fa-times' : 'fa-users'} text-indigo-600 text-xl`}></i>
      </button>

      {/* 客户列表侧边栏 */}
      <div className={`${showClientList ? 'flex' : 'hidden'} lg:flex w-full lg:w-[22rem] h-full border-r border-slate-200/60 bg-white flex-col absolute inset-0 z-50 lg:relative lg:inset-auto`}>
        <div className="p-8 pb-4 pt-10 lg:pt-8 flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight">待访客户</h2>
            <p className="text-xs text-slate-400 mt-1">当前有 {clients.length} 位意向待沟通</p>
          </div>
          <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
            <i className="fas fa-filter"></i>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 no-scrollbar">
          {clients.length === 0 ? (
            <div className="py-20 text-center">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-folder-open text-slate-200 text-3xl"></i>
              </div>
              <p className="text-sm text-slate-400">暂无客资录入</p>
            </div>
          ) : (
            clients.map(client => (
              <button
                key={client.id}
                onClick={() => handleClientSelect(client)}
                className={`w-full text-left p-5 rounded-[2rem] transition-all duration-300 border ${
                  activeClient?.id === client.id 
                  ? 'bg-indigo-600 border-indigo-600 shadow-xl shadow-indigo-600/20 text-white' 
                  : 'bg-white border-transparent hover:bg-slate-50'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="font-black text-lg">{client.parentName}</span>
                  <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${activeClient?.id === client.id ? 'bg-indigo-500/50' : 'bg-slate-100 text-slate-400'}`}>
                    {client.province}
                  </span>
                </div>
                <div className={`text-xs font-bold mb-3 ${activeClient?.id === client.id ? 'text-indigo-100' : 'text-indigo-600'}`}>
                   {client.problem} | {client.childName}({client.childAge}岁)
                </div>
                <p className={`text-[10px] line-clamp-1 italic ${activeClient?.id === client.id ? 'text-indigo-200' : 'text-slate-400'}`}>
                  {client.durationStatus}
                </p>
              </button>
            ))
          )}
        </div>
      </div>

      {/* 对话工作区 */}
      <div className="flex-1 flex flex-col h-full bg-white relative">
        {activeClient ? (
          <>
            {/* 沉浸式顶部标题 */}
            <div className="h-24 lg:h-32 bg-white border-b border-slate-100 flex items-center px-6 lg:px-10 justify-between z-10">
              <div className="flex items-center space-x-4 lg:space-x-6">
                <div className="w-12 h-12 lg:w-16 lg:h-16 bg-slate-900 text-white rounded-[1.5rem] lg:rounded-[2rem] flex items-center justify-center text-xl lg:text-3xl shadow-xl shadow-slate-900/10">
                  <i className="fas fa-user-shield"></i>
                </div>
                <div>
                  <div className="flex items-center space-x-3">
                    <h3 className="text-xl lg:text-3xl font-black text-slate-800 tracking-tight">{activeClient.parentName}</h3>
                    <span className="bg-red-50 text-red-600 text-[10px] lg:text-xs px-3 py-1 rounded-full font-black border border-red-100">
                      核心：{activeClient.problem}
                    </span>
                  </div>
                  <p className="text-xs lg:text-sm text-slate-400 font-medium mt-1">正在进行深度需求梳理...</p>
                </div>
              </div>
              
              <button 
                onClick={handleSaveToKnowledge}
                className="hidden sm:flex bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-500 w-12 h-12 lg:w-14 lg:h-14 rounded-[1.2rem] lg:rounded-[1.5rem] items-center justify-center transition-all duration-300 shadow-sm"
                title="保存为典型案例"
              >
                <i className="fas fa-bookmark text-lg"></i>
              </button>
            </div>

            {/* 对话内容 (1080p 优化) */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 lg:p-12 space-y-8 no-scrollbar bg-[#f8fafc]">
              {activeClient.chatHistory.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center space-y-6 opacity-30 text-center py-20">
                  <div className="w-32 h-32 bg-indigo-50 rounded-full flex items-center justify-center">
                    <i className="fas fa-comment-dots text-5xl text-indigo-300"></i>
                  </div>
                  <div className="max-w-xs space-y-2">
                    <p className="font-black text-slate-800 text-lg">开启专业对话</p>
                    <p className="text-sm text-slate-500">录入客户反馈，AI 专家将为您提供最具同理心且利于转化的回复建议</p>
                  </div>
                </div>
              )}
              {activeClient.chatHistory.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
                  <div className={`max-w-[90%] lg:max-w-[65%] rounded-[2rem] p-6 lg:p-8 shadow-2xl ${
                    msg.role === 'user' 
                      ? 'bg-indigo-600 text-white rounded-tr-none shadow-indigo-600/10' 
                      : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none shadow-slate-200/20'
                  }`}>
                    <div className={`text-[10px] font-black uppercase tracking-widest mb-3 opacity-60 flex items-center space-x-2`}>
                      <i className={`fas ${msg.role === 'user' ? 'fa-quote-right' : 'fa-brain'}`}></i>
                      <span>{msg.role === 'user' ? '客户反馈记录' : '专家话术建议'}</span>
                    </div>
                    <div className="text-base lg:text-lg leading-[1.8] font-medium">
                      {msg.content}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start animate-fade-in">
                  <div className="bg-white border border-slate-100 rounded-[2rem] rounded-tl-none p-6 shadow-xl flex items-center space-x-4">
                    <div className="flex space-x-1.5">
                      <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                      <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    </div>
                    <span className="text-xs font-black text-slate-400 uppercase tracking-widest">专家正在思考...</span>
                  </div>
                </div>
              )}
            </div>

            {/* 输入组件 (1920:1080 优化布局) */}
            <div className="p-6 lg:p-10 bg-white border-t border-slate-100">
              <div className="max-w-6xl mx-auto relative">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 hidden lg:block">
                  <i className="fas fa-pencil-alt"></i>
                </div>
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={`在此输入 ${activeClient.parentName} 的对话原话...`}
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white rounded-[2rem] lg:pl-14 pr-20 lg:pr-32 py-5 lg:py-7 text-base lg:text-xl outline-none transition-all duration-300 shadow-inner placeholder:text-slate-300 font-medium"
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading || !inputValue.trim()}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-indigo-600 text-white w-14 h-14 lg:w-16 lg:h-16 rounded-full hover:bg-indigo-700 transition-all disabled:opacity-30 flex items-center justify-center shadow-xl shadow-indigo-600/30 active:scale-90"
                >
                  <i className="fas fa-arrow-up text-xl lg:text-2xl"></i>
                </button>
              </div>
              <p className="text-[10px] text-center text-slate-300 mt-4 uppercase font-bold tracking-widest hidden lg:block">
                Powered by Gemini Pro AI • 心灵领航专业版
              </p>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-12 text-center bg-[#f8fafc]">
            <div className="w-64 h-64 bg-white rounded-[4rem] shadow-2xl flex items-center justify-center mb-10 group overflow-hidden">
               <i className="fas fa-street-view text-8xl text-slate-100 group-hover:scale-110 group-hover:text-indigo-50 transition-all duration-700"></i>
            </div>
            <h3 className="text-3xl font-black text-slate-800 tracking-tight">就绪，等待服务</h3>
            <p className="text-slate-400 text-sm lg:text-base max-w-sm mt-4 leading-relaxed font-medium">
              请在左侧列表点击一名客资，进入沉浸式辅助对话空间。
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatInterface;
