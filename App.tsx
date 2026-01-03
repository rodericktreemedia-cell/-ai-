
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatInterface from './components/ChatInterface';
import ClientForm from './components/ClientForm';
import Dashboard from './components/Dashboard';
import KnowledgeManager from './components/KnowledgeManager';
import Login from './components/Login';
import Profile from './components/Profile';
import ExecutiveView from './components/ExecutiveView';
import AdminUserManagement from './components/AdminUserManagement';
import { ClientProfile, KnowledgeItem, ChildProblem, ChatMessage, User, UserRole } from './types';

const INITIAL_USERS: User[] = [
  {
    id: 'u_admin',
    username: 'admin',
    password: 'admin',
    name: '超级管理员',
    role: UserRole.ADMIN,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
    bio: '负责心灵领航系统的最高权限管理及全流程审核。'
  },
  {
    id: 'u_exec',
    username: 'exec',
    password: 'exec',
    name: '张主管',
    role: UserRole.EXECUTIVE,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=executive',
    bio: '资深心理疗愈督导，专注于服务团队的质量把控与员工赋能。'
  },
  {
    id: 'u_teacher_1',
    username: 'teacher',
    password: 'teacher',
    name: '王老师',
    role: UserRole.TEACHER,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=teacher',
    bio: '国家二级心理咨询师，深耕青少年心理健康领域10年。'
  }
];

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<string>('');
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('xl_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });
  const [clients, setClients] = useState<ClientProfile[]>(() => {
    const saved = localStorage.getItem('xl_clients');
    return saved ? JSON.parse(saved) : [];
  });
  const [activeClient, setActiveClient] = useState<ClientProfile | null>(null);
  const [knowledgeBase, setKnowledgeBase] = useState<KnowledgeItem[]>(() => {
    const saved = localStorage.getItem('xl_kb');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('xl_users', JSON.stringify(users));
  }, [users]);
  useEffect(() => {
    localStorage.setItem('xl_clients', JSON.stringify(clients));
  }, [clients]);
  useEffect(() => {
    localStorage.setItem('xl_kb', JSON.stringify(knowledgeBase));
  }, [knowledgeBase]);

  useEffect(() => {
    if (knowledgeBase.length === 0) {
      setKnowledgeBase([
        {
          id: '1',
          title: '中国青少年心理健康权威数据 (2024)',
          type: 'DATA',
          content: '根据《中国国民心理健康发展报告》最新数据，全国青少年抑郁风险检出率已接近25%。其中高中阶段是心理问题的“白热化”时期，厌学与社交退缩表现最为普遍。'
        },
        {
          id: '2',
          title: '厌学家长共情引导模板',
          type: 'CASE',
          content: '老师：我非常理解您此刻的心情。孩子突然“躺平”，其实是他内心防御机制的一种体现。我们想先探讨一下，孩子在第一次提出不想去学校前，家里或学校发生过什么特别的事吗？'
        }
      ]);
    }
  }, []);

  useEffect(() => {
    if (currentUser) {
      if (currentUser.role === UserRole.TEACHER) setActiveTab('chat');
      else if (currentUser.role === UserRole.EXECUTIVE) setActiveTab('executive_view');
      else if (currentUser.role === UserRole.ADMIN) setActiveTab('user_management');
      else setActiveTab('profile');
    }
  }, [currentUser]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('');
  };

  const handleRegister = (userData: any) => {
    const newUser: User = {
      id: 'u_' + Math.random().toString(36).substr(2, 9),
      ...userData,
      role: UserRole.PENDING,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.username}`,
      bio: '该员工尚未填写个人介绍。'
    };
    setUsers(prev => [...prev, newUser]);
  };

  const handleUpdateUserRole = (userId: string, newRole: UserRole) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
  };

  const handleDeleteUser = (userId: string) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
    setCurrentUser(updatedUser);
  };

  const handleAddClient = (clientData: any) => {
    if (!currentUser) return;
    const client: ClientProfile = {
      ...clientData,
      teacherId: currentUser.id,
      teacherName: currentUser.name
    };
    setClients(prev => [client, ...prev]);
    setActiveClient(client);
    setActiveTab('chat');
  };

  const handleUpdateChatHistory = (clientId: string, history: ChatMessage[]) => {
    setClients(prev => {
      const updated = prev.map(c => c.id === clientId ? { ...c, chatHistory: history } : c);
      if (activeClient?.id === clientId) {
        setActiveClient(updated.find(u => u.id === clientId) || null);
      }
      return updated;
    });
  };

  const handleAddKnowledge = (item: KnowledgeItem) => {
    setKnowledgeBase(prev => [item, ...prev]);
  };

  const handleSaveAsCase = (title: string, content: string) => {
    const newItem: KnowledgeItem = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      content,
      type: 'CASE'
    };
    setKnowledgeBase(prev => [newItem, ...prev]);
  };

  if (!currentUser) {
    return <Login users={users} onLogin={handleLogin} onRegister={handleRegister} />;
  }

  const renderContent = () => {
    const filteredClients = currentUser.role === UserRole.TEACHER 
      ? clients.filter(c => c.teacherId === currentUser.id)
      : clients;

    switch (activeTab) {
      case 'user_management':
        return (
          <AdminUserManagement 
            users={users} 
            onUpdateUserRole={handleUpdateUserRole} 
            onDeleteUser={handleDeleteUser} 
          />
        );
      case 'chat':
        return (
          <ChatInterface 
            activeClient={activeClient} 
            clients={filteredClients} 
            knowledgeBase={knowledgeBase}
            onSelectClient={setActiveClient}
            onUpdateChatHistory={handleUpdateChatHistory}
            onSaveAsCase={handleSaveAsCase}
          />
        );
      case 'register':
        return <ClientForm onAddClient={handleAddClient} />;
      case 'dashboard':
        return <Dashboard clients={clients} />;
      case 'knowledge':
        return <KnowledgeManager knowledgeBase={knowledgeBase} onAddKnowledge={handleAddKnowledge} />;
      case 'profile':
        return <Profile user={currentUser} onUpdateUser={handleUpdateUser} />;
      case 'executive_view':
        return <ExecutiveView allClients={clients} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-full w-full overflow-hidden flex-col lg:flex-row">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} user={currentUser} onLogout={handleLogout} />
      <main className="flex-1 lg:ml-64 overflow-y-auto bg-[#f8fafc] h-full relative">
        <div className="h-full pb-24 lg:pb-0">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
