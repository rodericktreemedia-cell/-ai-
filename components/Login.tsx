
import React, { useState } from 'react';
import { User, UserRole } from '../types';

interface LoginProps {
  users: User[];
  onLogin: (user: User) => void;
  onRegister: (userData: Omit<User, 'id' | 'role' | 'avatar' | 'bio'>) => void;
}

const Login: React.FC<LoginProps> = ({ users, onLogin, onRegister }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isRegistering) {
      if (users.find(u => u.username === username)) {
        setError('用户名已存在');
        return;
      }
      onRegister({ username, password, name });
      alert('注册申请已提交，请联系管理员审核！');
      setIsRegistering(false);
      setUsername('');
      setPassword('');
      setName('');
    } else {
      const user = users.find(u => u.username === username && u.password === password);
      if (user) {
        if (user.role === UserRole.PENDING) {
          setError('您的账号正在审核中，请稍后再试');
          return;
        }
        onLogin(user);
      } else {
        setError('用户名或密码错误');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden p-8">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-indigo-600 rounded-2xl mx-auto flex items-center justify-center text-white text-3xl mb-4 shadow-xl shadow-indigo-200">
            <i className="fas fa-heart-pulse"></i>
          </div>
          <h2 className="text-3xl font-bold text-slate-800">心灵领航</h2>
          <p className="text-slate-500 mt-2 italic font-medium">
            {isRegistering ? '新员工入职注册' : '专业心理咨询辅助系统'}
          </p>
        </div>
        
        {error && (
          <div className="mb-6 bg-red-50 text-red-600 text-xs p-3 rounded-xl border border-red-100 flex items-center space-x-2">
            <i className="fas fa-circle-exclamation"></i>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleAuth} className="space-y-5">
          {isRegistering && (
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">真实姓名</label>
              <div className="relative">
                <span className="absolute left-4 top-3 text-slate-400"><i className="fas fa-id-card"></i></span>
                <input
                  required
                  type="text"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  placeholder="请输入您的真实姓名"
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
              </div>
            </div>
          )}
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">用户名</label>
            <div className="relative">
              <span className="absolute left-4 top-3 text-slate-400"><i className="fas fa-user"></i></span>
              <input
                required
                type="text"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                placeholder="设置登录账号"
                value={username}
                onChange={e => setUsername(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">密码</label>
            <div className="relative">
              <span className="absolute left-4 top-3 text-slate-400"><i className="fas fa-lock"></i></span>
              <input
                required
                type="password"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                placeholder="请输入密码"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>
          </div>
          
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 mt-4"
          >
            {isRegistering ? '提交注册申请' : '立即登录'}
          </button>
        </form>
        
        <div className="mt-8 text-center">
          <button 
            onClick={() => {
              setIsRegistering(!isRegistering);
              setError('');
            }}
            className="text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            {isRegistering ? '已有账号？立即登录' : '没有账号？申请注册'}
          </button>
        </div>

        {!isRegistering && (
          <div className="mt-10 text-center text-[10px] text-slate-400 border-t border-slate-100 pt-6">
            <p>演示账号：admin / admin, exec / exec, teacher / teacher</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
