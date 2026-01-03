
import React, { useState } from 'react';
import { KnowledgeItem } from '../types';

interface KnowledgeManagerProps {
  knowledgeBase: KnowledgeItem[];
  onAddKnowledge: (item: KnowledgeItem) => void;
}

const KnowledgeManager: React.FC<KnowledgeManagerProps> = ({ knowledgeBase, onAddKnowledge }) => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    type: 'CASE' as 'CASE' | 'ARTICLE' | 'DATA'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.content) return;

    const newItem: KnowledgeItem = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData
    };
    onAddKnowledge(newItem);
    setFormData({ title: '', content: '', type: 'CASE' });
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
          <i className="fas fa-plus-circle mr-2 text-indigo-500"></i>
          灌入专业内容 / 案例 / 数据
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">内容标题</label>
              <input
                type="text"
                placeholder="如：2024青少年抑郁流行病学数据"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">分类</label>
              <select
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none"
                value={formData.type}
                onChange={e => setFormData({...formData, type: e.target.value as any})}
              >
                <option value="CASE">成功案例 (引导转化)</option>
                <option value="ARTICLE">权威文章 (提升专业感)</option>
                <option value="DATA">统计数据 (增强说服力)</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">具体内容 / 文本段落</label>
            <textarea
              rows={6}
              placeholder="请粘贴详细的对话文本、案例过程或权威文章截取内容..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
              value={formData.content}
              onChange={e => setFormData({...formData, content: e.target.value})}
            ></textarea>
          </div>
          <button
            type="submit"
            className="bg-slate-900 text-white font-bold py-3 px-8 rounded-xl hover:bg-slate-800 transition-all"
          >
            保存至 AI 知识库
          </button>
        </form>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-slate-800 px-2 flex items-center">
          <i className="fas fa-list-ul mr-2 text-indigo-500"></i>
          已灌入的知识库 (共 {knowledgeBase.length} 条)
        </h3>
        <div className="grid grid-cols-1 gap-4">
          {knowledgeBase.length === 0 ? (
            <div className="bg-white p-12 text-center rounded-3xl border border-dashed border-slate-300 text-slate-400">
              暂无知识库内容，请从上方表单灌入
            </div>
          ) : (
            knowledgeBase.map(item => (
              <div key={item.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start space-x-3">
                  <div className={`mt-1 w-8 h-8 rounded-lg flex items-center justify-center text-xs flex-shrink-0 ${
                    item.type === 'CASE' ? 'bg-green-100 text-green-600' : 
                    item.type === 'ARTICLE' ? 'bg-blue-100 text-blue-600' : 'bg-orange-100 text-orange-600'
                  }`}>
                    <i className={`fas ${item.type === 'CASE' ? 'fa-briefcase' : item.type === 'ARTICLE' ? 'fa-newspaper' : 'fa-chart-line'}`}></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">{item.title}</h4>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-1">{item.content}</p>
                  </div>
                </div>
                <div className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded uppercase flex-shrink-0 text-center">
                  {item.type}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default KnowledgeManager;
