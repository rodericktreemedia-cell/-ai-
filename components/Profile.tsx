
import React, { useState, useEffect } from 'react';
import { User } from '../types';

interface ProfileProps {
  user: User;
  onUpdateUser: (updatedUser: User) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onUpdateUser }) => {
  const [formData, setFormData] = useState({
    name: user.name,
    avatar: user.avatar,
    bio: user.bio
  });

  const wordCount = formData.bio.length;
  const isOptimal = wordCount >= 100 && wordCount <= 150;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (wordCount < 100) {
      if (!window.confirm('介绍字数少于100字，可能会影响专业感展示。确定保存吗？')) return;
    }
    onUpdateUser({
      ...user,
      ...formData
    });
    alert('个人名片已成功更新并生效！');
  };

  return (
    <div className="max-w-6xl mx-auto py-8 lg:py-12 px-4 h-full overflow-y-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* 编辑区 */}
        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          <div className="bg-indigo-600 p-8 text-white">
            <h2 className="text-2xl font-bold">编辑个人名片</h2>
            <p className="text-indigo-100 text-sm mt-1 opacity-80">设置您的专业对外展示形象</p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">专业展示姓名</label>
              <input
                type="text"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3.5 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                placeholder="如：王心理咨询师"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">头像地址 (URL)</label>
              <input
                type="text"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3.5 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                value={formData.avatar}
                onChange={e => setFormData({...formData, avatar: e.target.value})}
                placeholder="头像链接"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-bold text-slate-700">专业个人介绍</label>
                <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${isOptimal ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'}`}>
                  {wordCount} / 150 字
                </span>
              </div>
              <textarea
                rows={6}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none leading-relaxed"
                placeholder="建议包含：从业背景、擅长领域、咨询理念..."
                value={formData.bio}
                onChange={e => setFormData({...formData, bio: e.target.value})}
              ></textarea>
              <p className="text-[10px] text-slate-400 mt-2 italic leading-relaxed">
                * 请确保介绍在 100-150 字之间，过短会显得不够资深，过长会导致在移动端名片页显示不全。
              </p>
            </div>

            <button
              type="submit"
              className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl hover:bg-slate-800 transition-all shadow-xl shadow-slate-200"
            >
              更新并保存名片
            </button>
          </form>
        </div>

        {/* 预览区 (1920:1080 大屏幕下更显高级) */}
        <div className="flex flex-col justify-center">
          <div className="text-center lg:text-left mb-6 lg:pl-4">
            <h3 className="text-xl font-bold text-slate-800">名片实时预览</h3>
            <p className="text-sm text-slate-500">此预览为您在客户沟通界面展现的样式</p>
          </div>

          <div className="relative group perspective">
            <div className="w-full max-w-sm mx-auto lg:mx-0 bg-white rounded-[3rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-slate-50 overflow-hidden transform transition-all group-hover:rotate-y-2">
              <div className="h-28 bg-gradient-to-br from-indigo-500 to-indigo-700"></div>
              <div className="px-8 pb-10 flex flex-col items-center">
                <div className="relative -mt-14 mb-4">
                  <img 
                    src={formData.avatar} 
                    className="w-28 h-28 rounded-[2rem] border-4 border-white shadow-xl object-cover bg-white" 
                    alt="Preview" 
                  />
                  <div className="absolute -bottom-1 -right-1 bg-green-500 w-6 h-6 rounded-full border-4 border-white"></div>
                </div>
                <h4 className="text-xl font-bold text-slate-800">{formData.name || '您的姓名'}</h4>
                <div className="bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full mt-2 mb-6">
                  资深心理疗愈师
                </div>
                <p className="text-slate-600 text-sm text-center leading-relaxed italic line-clamp-6 px-2">
                  {formData.bio || '尚未填写个人介绍，优秀的介绍能快速建立医患信任关系。'}
                </p>
                <div className="w-full h-px bg-slate-100 my-6"></div>
                <div className="flex space-x-4">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                    <i className="fab fa-weixin"></i>
                  </div>
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                    <i className="fas fa-phone"></i>
                  </div>
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                    <i className="fas fa-qrcode"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
