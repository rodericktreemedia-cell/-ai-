
import React, { useState } from 'react';
import { ChildProblem, ClientProfile } from '../types';

interface ClientFormProps {
  onAddClient: (client: ClientProfile) => void;
}

const ClientForm: React.FC<ClientFormProps> = ({ onAddClient }) => {
  const [formData, setFormData] = useState({
    province: '',
    parentName: '',
    childName: '',
    parentAge: '',
    childAge: '',
    problem: ChildProblem.Depression,
    durationStatus: '',
    familyHistory: '',
    marriageStatus: '已婚' as any,
    incomeLevel: '中' as any,
    workStatus: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newClient: ClientProfile = {
      id: Math.random().toString(36).substr(2, 9),
      province: formData.province,
      parentName: formData.parentName,
      childName: formData.childName,
      parentAge: parseInt(formData.parentAge) || 0,
      childAge: parseInt(formData.childAge) || 0,
      problem: formData.problem,
      durationStatus: formData.durationStatus,
      familyHistory: formData.familyHistory,
      marriageStatus: formData.marriageStatus,
      incomeLevel: formData.incomeLevel,
      workStatus: formData.workStatus,
      chatHistory: [],
      createdAt: Date.now(),
      teacherId: '', 
      teacherName: ''
    };
    onAddClient(newClient);
    setFormData({
      province: '',
      parentName: '',
      childName: '',
      parentAge: '',
      childAge: '',
      problem: ChildProblem.Depression,
      durationStatus: '',
      familyHistory: '',
      marriageStatus: '已婚',
      incomeLevel: '中',
      workStatus: ''
    });
  };

  return (
    <div className="max-w-4xl mx-auto py-8 lg:py-12 px-4 h-full overflow-y-auto no-scrollbar pb-32 lg:pb-12">
      <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 overflow-hidden border border-slate-100 animate-fade-in">
        <div className="bg-indigo-600 p-8 lg:p-12 text-white relative">
          <div className="relative z-10">
            <h2 className="text-3xl font-black tracking-tight">意向客户登记</h2>
            <p className="text-indigo-100 text-sm lg:text-base mt-2 opacity-80">录入精准画像，为 AI 生成个性化沟通话术提供依据</p>
          </div>
          <i className="fas fa-user-pen absolute right-12 top-1/2 -translate-y-1/2 text-7xl opacity-10"></i>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 lg:p-12 space-y-8">
          <section>
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center">
              <span className="w-8 h-px bg-slate-200 mr-3"></span>
              基础核心信息
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">家长称呼</label>
                <input
                  required
                  type="text"
                  placeholder="如：刘女士"
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white rounded-2xl px-5 py-3.5 transition-all outline-none font-medium"
                  value={formData.parentName}
                  onChange={e => setFormData({...formData, parentName: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">孩子昵称</label>
                <input
                  required
                  type="text"
                  placeholder="如：小宇"
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white rounded-2xl px-5 py-3.5 transition-all outline-none font-medium"
                  value={formData.childName}
                  onChange={e => setFormData({...formData, childName: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">省份城市</label>
                <input
                  required
                  type="text"
                  placeholder="如：四川成都"
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white rounded-2xl px-5 py-3.5 transition-all outline-none font-medium"
                  value={formData.province}
                  onChange={e => setFormData({...formData, province: e.target.value})}
                />
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center">
              <span className="w-8 h-px bg-slate-200 mr-3"></span>
              心理及现状描述
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">核心问题</label>
                <select
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white rounded-2xl px-5 py-3.5 transition-all outline-none font-medium appearance-none"
                  value={formData.problem}
                  onChange={e => setFormData({...formData, problem: e.target.value as ChildProblem})}
                >
                  {Object.values(ChildProblem).map(v => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">现状时长/诊断情况</label>
                <input
                  required
                  type="text"
                  placeholder="如：抑郁厌学半年，去过华西确诊，目前居家躺平"
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white rounded-2xl px-5 py-3.5 transition-all outline-none font-medium"
                  value={formData.durationStatus}
                  onChange={e => setFormData({...formData, durationStatus: e.target.value})}
                />
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center">
              <span className="w-8 h-px bg-slate-200 mr-3"></span>
              家庭背景画像
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">家长年龄</label>
                <input
                  required
                  type="number"
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white rounded-2xl px-5 py-3.5 transition-all outline-none font-medium"
                  value={formData.parentAge}
                  onChange={e => setFormData({...formData, parentAge: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">孩子年龄</label>
                <input
                  required
                  type="number"
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white rounded-2xl px-5 py-3.5 transition-all outline-none font-medium"
                  value={formData.childAge}
                  onChange={e => setFormData({...formData, childAge: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">婚姻状况</label>
                <select
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white rounded-2xl px-5 py-3.5 transition-all outline-none font-medium"
                  value={formData.marriageStatus}
                  onChange={e => setFormData({...formData, marriageStatus: e.target.value as any})}
                >
                  <option value="已婚">已婚</option>
                  <option value="离异">离异</option>
                  <option value="单亲">单亲</option>
                  <option value="再婚">再婚</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">家庭收入</label>
                <select
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white rounded-2xl px-5 py-3.5 transition-all outline-none font-medium"
                  value={formData.incomeLevel}
                  onChange={e => setFormData({...formData, incomeLevel: e.target.value as any})}
                >
                  <option value="低">低收入 (生存型)</option>
                  <option value="中">中产收入 (稳健型)</option>
                  <option value="高">高收入 (优越型)</option>
                </select>
              </div>
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">原生家庭及教育方式</label>
              <textarea
                rows={3}
                placeholder="描述家长的性格、对孩子的管教方式，是否有冲突..."
                className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white rounded-2xl px-5 py-4 transition-all outline-none font-medium resize-none leading-relaxed"
                value={formData.familyHistory}
                onChange={e => setFormData({...formData, familyHistory: e.target.value})}
              ></textarea>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">家长工作背景</label>
              <textarea
                rows={3}
                placeholder="家长的职业属性、忙碌程度，对解决问题的急迫感..."
                className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white rounded-2xl px-5 py-4 transition-all outline-none font-medium resize-none leading-relaxed"
                value={formData.workStatus}
                onChange={e => setFormData({...formData, workStatus: e.target.value})}
              ></textarea>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-slate-900 text-white font-black py-5 rounded-[1.8rem] hover:bg-indigo-600 transition-all duration-500 shadow-2xl shadow-indigo-200 flex items-center justify-center space-x-3 group active-scale"
          >
            <span className="text-lg">完成登记并开启 AI 话术辅助</span>
            <i className="fas fa-magic group-hover:rotate-12 transition-transform"></i>
          </button>
        </form>
      </div>
      <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-[0.3em] mt-8">
        Soul Navigator Internal Data System v3.1
      </p>
    </div>
  );
};

export default ClientForm;
