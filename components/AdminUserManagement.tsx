
import React from 'react';
import { User, UserRole } from '../types';

interface AdminUserManagementProps {
  users: User[];
  onUpdateUserRole: (userId: string, newRole: UserRole) => void;
  onDeleteUser: (userId: string) => void;
}

const AdminUserManagement: React.FC<AdminUserManagementProps> = ({ users, onUpdateUserRole, onDeleteUser }) => {
  const pendingCount = users.filter(u => u.role === UserRole.PENDING).length;

  return (
    <div className="p-4 lg:p-12 max-w-7xl mx-auto h-full overflow-y-auto">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-10 gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">组织成员与权限</h2>
          <p className="text-slate-500 mt-2">管理心灵领航系统的全体员工，审核新注册的成员并分配职能权限</p>
        </div>
        <div className="flex space-x-4">
          <div className="bg-white px-6 py-4 rounded-3xl border border-slate-100 shadow-sm flex items-center space-x-4">
            <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center text-xl">
              <i className="fas fa-clock"></i>
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">待审核申请</p>
              <p className="text-xl font-bold text-slate-800">{pendingCount}</p>
            </div>
          </div>
          <div className="bg-white px-6 py-4 rounded-3xl border border-slate-100 shadow-sm flex items-center space-x-4">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center text-xl">
              <i className="fas fa-users"></i>
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">总员工数</p>
              <p className="text-xl font-bold text-slate-800">{users.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/40 border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 text-slate-400 text-[10px] font-black uppercase tracking-widest border-b border-slate-100">
                <th className="px-8 py-6">基本信息</th>
                <th className="px-8 py-6">所属角色</th>
                <th className="px-8 py-6">状态</th>
                <th className="px-8 py-6">权限分配</th>
                <th className="px-8 py-6">快捷操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50/80 transition-all group">
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        <img src={user.avatar} className="w-14 h-14 rounded-2xl bg-slate-100 object-cover shadow-sm" alt="" />
                        {user.role === UserRole.PENDING && (
                          <div className="absolute -top-1 -right-1 bg-red-500 w-3 h-3 rounded-full border-2 border-white animate-pulse"></div>
                        )}
                      </div>
                      <div>
                        <div className="font-bold text-slate-800 text-base">{user.name}</div>
                        <div className="text-xs text-slate-400 mt-0.5 tracking-tight">@{user.username}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-widest shadow-sm ${
                      user.role === UserRole.ADMIN ? 'bg-slate-900 text-white' :
                      user.role === UserRole.EXECUTIVE ? 'bg-indigo-600 text-white' :
                      user.role === UserRole.TEACHER ? 'bg-emerald-500 text-white' :
                      'bg-slate-100 text-slate-500'
                    }`}>
                      {user.role === UserRole.ADMIN ? '超级管理员' :
                       user.role === UserRole.EXECUTIVE ? '业务高管' :
                       user.role === UserRole.TEACHER ? '服务老师' : '新申请'}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${user.role === UserRole.PENDING ? 'bg-amber-400' : 'bg-green-500'}`}></div>
                      <span className="text-xs font-bold text-slate-600">{user.role === UserRole.PENDING ? '审核中' : '服务中'}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <select
                      className="bg-slate-100 border-none text-xs font-bold rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500 transition-all appearance-none cursor-pointer"
                      value={user.role}
                      onChange={(e) => onUpdateUserRole(user.id, e.target.value as UserRole)}
                    >
                      <option value={UserRole.PENDING}>待审核 (挂起)</option>
                      <option value={UserRole.TEACHER}>服务老师 (一线)</option>
                      <option value={UserRole.EXECUTIVE}>业务高管 (督导)</option>
                      <option value={UserRole.ADMIN}>超级管理员 (全限)</option>
                    </select>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => {
                          if (window.confirm('确定要移除该员工及其所有服务记录吗？')) {
                            onDeleteUser(user.id);
                          }
                        }}
                        className="bg-red-50 text-red-600 w-10 h-10 rounded-xl flex items-center justify-center hover:bg-red-600 hover:text-white transition-all shadow-sm"
                        title="删除账号"
                      >
                        <i className="fas fa-user-minus"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-indigo-50/50 p-8 rounded-[2rem] border border-indigo-100/50">
          <i className="fas fa-id-card-alt text-2xl text-indigo-600 mb-4 block"></i>
          <h4 className="font-bold text-slate-800 text-sm mb-2">老师权限</h4>
          <p className="text-[11px] text-slate-500 leading-relaxed">负责一线客资的维护、咨询对话。只能查看自己名下的客户信息与对话记录。</p>
        </div>
        <div className="bg-indigo-50/50 p-8 rounded-[2rem] border border-indigo-100/50">
          <i className="fas fa-eye text-2xl text-indigo-600 mb-4 block"></i>
          <h4 className="font-bold text-slate-800 text-sm mb-2">高管权限</h4>
          <p className="text-[11px] text-slate-500 leading-relaxed">拥有督导权，可查看全公司老师的对话细节，进行质量评估与数据分析，无法修改系统配置。</p>
        </div>
        <div className="bg-indigo-50/50 p-8 rounded-[2rem] border border-indigo-100/50">
          <i className="fas fa-user-cog text-2xl text-indigo-600 mb-4 block"></i>
          <h4 className="font-bold text-slate-800 text-sm mb-2">管理员权限</h4>
          <p className="text-[11px] text-slate-500 leading-relaxed">掌控全局。审核注册申请、分配角色、管理核心知识库，确保系统安全运行。</p>
        </div>
      </div>
    </div>
  );
};

export default AdminUserManagement;
