
import React, { useState, useMemo } from 'react';
import { ClientProfile, ChatMessage } from '../types';

interface ExecutiveViewProps {
  allClients: ClientProfile[];
}

const ExecutiveView: React.FC<ExecutiveViewProps> = ({ allClients }) => {
  const [selectedClient, setSelectedClient] = useState<ClientProfile | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // 整理数据结构：按老师分组
  const teacherGroups = useMemo(() => {
    const groups: Record<string, ClientProfile[]> = {};
    allClients.forEach(client => {
      const name = client.teacherName || '未分配老师';
      if (!groups[name]) groups[name] = [];
      groups[name].push(client);
    });
    return groups;
  }, [allClients]);

  const today = new Date().setHours(0,0,0,0);

  return (
    <div className="flex h-full bg-[#f8fafc] overflow-hidden flex-col lg:flex-row">
      {/* 督导侧边导航 */}
      <div className="w-full lg:w-96 border-r border-slate-200/60 bg-white flex flex-col overflow-hidden">
        <div className="p-8 bg-slate-900 text-white">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-black tracking-tight">服务督导</h2>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Quality Inspection</p>
            </div>
            <div className="bg-indigo-500 text-[10px] font-black px-2 py-1 rounded-lg animate-pulse">LIVE</div>
          </div>
          <div className="relative">
            <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"></i>
            <input 
              type="text" 
              placeholder="搜索老师、家长或孩子姓名..."
              className="w-full bg-slate-800/50 border-none rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-600"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-8 no-scrollbar">
          {(Object.entries(teacherGroups) as [string, ClientProfile[]][]).map(([teacherName, clients]) => (
            <div key={teacherName}>
              <div className="flex items-center space-x-3 px-3 mb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <i className="fas fa-user-tie text-indigo-400"></i>
                <span>{teacherName} ({clients.length})</span>
                <div className="flex-1 h-px bg-slate-100"></div>
              </div>
              <div className="space-y-3">
                {clients
                  .filter(c => 
                    c.parentName.includes(searchTerm) || 
                    c.childName.includes(searchTerm) || 
                    teacherName.includes(searchTerm)
                  )
                  .map(client => (
                  <button
                    key={client.id}
                    onClick={() => setSelectedClient(client)}
                    className={`w-full text-left p-5 rounded-[1.8rem] transition-all duration-300 border active-scale ${
                      selectedClient?.id === client.id 
                      ? 'bg-indigo-50 border-indigo-200 shadow-xl shadow-indigo-100 ring-1 ring-indigo-200' 
                      : 'bg-white border-transparent hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-black text-slate-800 text-base">{client.parentName}</span>
                      {client.createdAt >= today && (
                        <span className="bg-green-100 text-green-700 text-[9px] px-2 py-0.5 rounded-full font-black uppercase tracking-tighter">NEW</span>
                      )}
                    </div>
                    <div className="flex items-center space-x-2 text-[10px] text-slate-500 mb-3">
                      <span className="bg-slate-100 px-2 py-0.5 rounded-lg font-bold text-indigo-600">{client.problem}</span>
                      <span>{client.childAge} 岁</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px] font-bold">
                      <span className="text-slate-400 italic truncate max-w-[140px]">{client.durationStatus}</span>
                      <span className={`${client.chatHistory.length > 0 ? 'text-indigo-600' : 'text-slate-300'}`}>
                        {client.chatHistory.length} 回合
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 督导详情区 */}
      <div className="flex-1 flex flex-col bg-[#f8fafc] h-full overflow-hidden relative">
        {selectedClient ? (
          <>
            <div className="bg-white border-b border-slate-100 px-8 lg:px-12 py-8 shadow-sm z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-center space-x-6">
                <div className="w-16 h-16 bg-slate-900 text-white rounded-[2rem] flex items-center justify-center text-3xl shadow-2xl">
                  <i className="fas fa-magnifying-glass-chart"></i>
                </div>
                <div>
                  <h3 className="font-black text-slate-800 text-2xl lg:text-3xl tracking-tight">对话深度质检</h3>
                  <div className="flex flex-wrap items-center gap-3 text-[10px] lg:text-xs text-slate-500 mt-2">
                    <span className="bg-indigo-600 text-white px-3 py-1 rounded-full font-black">执教：{selectedClient.teacherName}</span>
                    <span className="font-bold border-l border-slate-200 pl-3">案主：{selectedClient.childName}</span>
                    <span className="font-bold border-l border-slate-200 pl-3">客源：{selectedClient.province}</span>
                  </div>
                </div>
              </div>
              <div className="flex space-x-3">
                <button className="bg-white border-2 border-slate-100 text-slate-700 px-5 py-3 rounded-2xl text-xs font-black hover:bg-slate-50 transition-all active-scale">
                  导出报告
                </button>
                <button className="bg-slate-900 text-white px-5 py-3 rounded-2xl text-xs font-black hover:bg-indigo-600 transition-all shadow-xl shadow-slate-200 active-scale">
                  完成评价
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 lg:p-12 no-scrollbar">
              <div className="max-w-5xl mx-auto space-y-12 pb-32 lg:pb-0">
                {selectedClient.chatHistory.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-40 text-slate-300">
                    <i className="fas fa-ghost text-6xl mb-8 opacity-10"></i>
                    <p className="text-sm font-black uppercase tracking-[0.3em]">尚未产生实质对话</p>
                  </div>
                ) : (
                  selectedClient.chatHistory.map((msg, i) => (
                    <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-start' : 'items-end'} animate-fade-in`}>
                      <div className={`mb-3 text-[10px] font-black uppercase tracking-widest flex items-center space-x-2 ${msg.role === 'user' ? 'text-amber-600' : 'text-indigo-600'}`}>
                        {msg.role === 'user' ? (
                          <><i className="fas fa-comment-dots"></i><span>客户反馈快照</span></>
                        ) : (
                          <><i className="fas fa-shield-halved"></i><span>AI 专家引导话术</span></>
                        )}
                      </div>
                      <div className={`w-full lg:max-w-[90%] rounded-[2.5rem] p-8 lg:p-10 shadow-sm border-2 ${
                        msg.role === 'user' 
                          ? 'bg-amber-50/20 border-amber-100 rounded-tl-none' 
                          : 'bg-white border-slate-100 rounded-tr-none'
                      }`}>
                        <div className="text-slate-800 leading-[2] text-sm lg:text-lg font-medium whitespace-pre-wrap">
                          {msg.content}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-12 text-center h-full">
            <div className="w-56 h-56 bg-white rounded-[4rem] flex items-center justify-center shadow-2xl mb-10 group overflow-hidden">
               <i className="fas fa- binoculars text-7xl text-slate-100 group-hover:scale-110 group-hover:text-indigo-50 transition-all duration-700"></i>
            </div>
            <h3 className="text-3xl font-black text-slate-800 tracking-tight italic">督导视野</h3>
            <p className="text-slate-400 text-sm lg:text-base max-w-sm mt-4 leading-relaxed font-medium">
              选择一名老师的访谈记录，以全景视角复盘每一次专业的疗愈触达。
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExecutiveView;
