
import React from 'react';
import { User, UserRole } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
  user: User;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, user, onLogout }) => {
  const teacherMenu = [
    { id: 'chat', icon: 'fa-comments', label: '对话辅助' },
    { id: 'register', icon: 'fa-user-plus', label: '登记' },
    { id: 'knowledge', icon: 'fa-book-open', label: '知识库' },
  ];

  const executiveMenu = [
    { id: 'executive_view', icon: 'fa-users-cog', label: '督导' },
    { id: 'dashboard', icon: 'fa-chart-pie', label: '统计' },
    { id: 'knowledge', icon: 'fa-book-open', label: '案例' },
  ];

  const adminMenu = [
    { id: 'user_management', icon: 'fa-user-shield', label: '权限' },
    { id: 'executive_view', icon: 'fa-users-cog', label: '督导' },
    { id: 'dashboard', icon: 'fa-chart-pie', label: '统计' },
    { id: 'knowledge', icon: 'fa-book-open', label: '内容' },
  ];

  const getMenu = () => {
    if (user.role === UserRole.ADMIN) return adminMenu;
    if (user.role === UserRole.EXECUTIVE) return executiveMenu;
    return teacherMenu;
  };

  const menuItems = [...getMenu(), { id: 'profile', icon: 'fa-user', label: '我的' }];

  return (
    <>
      {/* 桌面端侧边栏 (1920:1080 优化) */}
      <aside className="hidden lg:flex w-64 bg-slate-900 h-screen text-white flex-col fixed left-0 top-0 z-50 border-r border-slate-800">
        <div className="p-8 flex items-center space-x-4 border-b border-slate-800/50">
          <div className="w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-indigo-500/20">
            <i className="fas fa-heart-pulse text-2xl"></i>
          </div>
          <div>
            <h1 className="font-black text-lg tracking-tight leading-none">心灵领航</h1>
            <p className="text-[10px] text-indigo-400 font-black uppercase tracking-[0.2em] mt-1">PRO SYSTEM</p>
          </div>
        </div>
        
        <nav className="flex-1 mt-8 px-4 overflow-y-auto space-y-2 no-scrollbar">
          <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-4 mb-4">主要功能</div>
          {getMenu().map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-4 px-5 py-4 rounded-2xl transition-all duration-300 group ${
                activeTab === item.id 
                  ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <i className={`fas ${item.icon} text-lg w-6 text-center group-hover:scale-110 transition-transform`}></i>
              <span className="font-bold text-sm">{item.label}</span>
            </button>
          ))}

          <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-4 mb-4 mt-10">个人中心</div>
          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full flex items-center space-x-4 px-5 py-4 rounded-2xl transition-all duration-300 group ${
              activeTab === 'profile' 
                ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <i className="fas fa-address-card text-lg w-6 text-center group-hover:scale-110 transition-transform"></i>
            <span className="font-bold text-sm">专家名片</span>
          </button>
        </nav>

        <div className="p-6 bg-slate-900/80 backdrop-blur-md border-t border-slate-800">
          <div className="flex items-center space-x-4 mb-6">
            <div className="relative">
              <img src={user.avatar} className="w-12 h-12 rounded-2xl object-cover border-2 border-slate-700" alt="User" />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-4 border-slate-900 rounded-full"></div>
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-black truncate">{user.name}</p>
              <p className="text-[10px] text-slate-500 font-bold uppercase truncate">
                {user.role === UserRole.ADMIN ? '系统管理员' : user.role === UserRole.EXECUTIVE ? '高管督导' : '心理咨询老师'}
              </p>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="w-full bg-slate-800 hover:bg-red-500/10 hover:text-red-400 text-slate-400 font-black py-3 rounded-xl text-xs transition-all border border-slate-700 flex items-center justify-center space-x-2"
          >
            <i className="fas fa-power-off"></i>
            <span>退出系统</span>
          </button>
        </div>
      </aside>

      {/* 移动端底部导航 (1080:1920 优化) */}
      <nav className="lg:hidden fixed bottom-4 left-4 right-4 bg-white/90 backdrop-blur-2xl border border-slate-200/50 z-[100] rounded-[2rem] px-4 py-2 flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.1)] pb-safe">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center justify-center p-3 min-w-[60px] rounded-2xl transition-all relative ${
              activeTab === item.id ? 'text-indigo-600' : 'text-slate-400'
            }`}
          >
            <div className={`text-xl mb-1 transition-transform ${activeTab === item.id ? 'scale-110 -translate-y-1' : ''}`}>
              <i className={`fas ${item.icon}`}></i>
            </div>
            <span className="text-[9px] font-black uppercase tracking-tighter">{item.label}</span>
            {activeTab === item.id && (
              <div className="absolute -bottom-1 w-1 h-1 bg-indigo-600 rounded-full shadow-[0_0_10px_rgba(79,70,229,0.8)]"></div>
            )}
          </button>
        ))}
      </nav>
    </>
  );
};

export default Sidebar;
