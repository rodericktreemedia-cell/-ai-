
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { ClientProfile, ChildProblem } from '../types';

interface DashboardProps {
  clients: ClientProfile[];
}

interface ProblemIncomeStats {
  name: string;
  低: number;
  中: number;
  高: number;
}

const Dashboard: React.FC<DashboardProps> = ({ clients }) => {
  const problemCounts = clients.reduce((acc, curr) => {
    acc[curr.problem] = (acc[curr.problem] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const problemData: { name: string; value: number }[] = Object.entries(problemCounts).map(([name, value]) => ({
    name,
    value: value as number
  }));

  const problemByIncome = clients.reduce((acc, curr) => {
    const key = curr.problem;
    if (!acc[key]) acc[key] = { name: key, 低: 0, 中: 0, 高: 0 };
    acc[key][curr.incomeLevel as '低' | '中' | '高']++;
    return acc;
  }, {} as Record<string, ProblemIncomeStats>);

  const barData: ProblemIncomeStats[] = Object.values(problemByIncome);
  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];
  const sortedProblemData = [...problemData].sort((a, b) => (b.value as number) - (a.value as number));
  const topProblem = sortedProblemData[0];

  return (
    <div className="p-4 lg:p-8 space-y-6 lg:space-y-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-6">
        <div className="bg-white p-4 lg:p-6 rounded-2xl lg:rounded-3xl shadow-sm border border-slate-100">
          <p className="text-slate-400 text-[10px] lg:text-xs font-bold uppercase tracking-wider mb-1">累计客户</p>
          <p className="text-xl lg:text-3xl font-bold text-slate-800">{clients.length}</p>
        </div>
        <div className="bg-white p-4 lg:p-6 rounded-2xl lg:rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <p className="text-slate-400 text-[10px] lg:text-xs font-bold uppercase tracking-wider mb-1">核心问题</p>
          <p className="text-sm lg:text-xl font-bold text-indigo-600 truncate">
            {topProblem?.name || '无数据'}
          </p>
        </div>
        <div className="bg-white p-4 lg:p-6 rounded-2xl lg:rounded-3xl shadow-sm border border-slate-100">
          <p className="text-slate-400 text-[10px] lg:text-xs font-bold uppercase tracking-wider mb-1">平均年龄</p>
          <p className="text-xl lg:text-3xl font-bold text-slate-800">
            {clients.length ? (clients.reduce((s, c) => s + c.childAge, 0) / clients.length).toFixed(1) : 0}
          </p>
        </div>
        <div className="bg-white p-4 lg:p-6 rounded-2xl lg:rounded-3xl shadow-sm border border-slate-100">
          <p className="text-slate-400 text-[10px] lg:text-xs font-bold uppercase tracking-wider mb-1">覆盖省份</p>
          <p className="text-xl lg:text-3xl font-bold text-slate-800">
            {new Set(clients.map(c => c.province)).size}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        <div className="bg-white p-6 lg:p-8 rounded-2xl lg:rounded-3xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-800 mb-6 flex items-center text-sm lg:text-base">
            <i className="fas fa-chart-pie mr-2 text-indigo-500"></i>
            问题分布统计
          </h3>
          <div className="h-64 lg:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={problemData} cx="50%" cy="50%" innerRadius={40} outerRadius={80} paddingAngle={5} dataKey="value">
                  {problemData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend iconSize={10} wrapperStyle={{ fontSize: '10px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 lg:p-8 rounded-2xl lg:rounded-3xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-800 mb-6 flex items-center text-sm lg:text-base">
            <i className="fas fa-chart-bar mr-2 text-indigo-500"></i>
            收入与问题交叉分析
          </h3>
          <div className="h-64 lg:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <XAxis dataKey="name" fontSize={10} />
                <YAxis fontSize={10} />
                <Tooltip />
                <Legend iconSize={10} wrapperStyle={{ fontSize: '10px' }} />
                <Bar dataKey="低" stackId="a" fill="#ef4444" />
                <Bar dataKey="中" stackId="a" fill="#6366f1" />
                <Bar dataKey="高" stackId="a" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-indigo-50 p-6 lg:p-8 rounded-2xl lg:rounded-3xl border border-indigo-100">
        <h3 className="font-bold text-indigo-900 mb-4 flex items-center text-sm lg:text-base">
          <i className="fas fa-lightbulb mr-2"></i>
          AI 数据洞察
        </h3>
        <div className="text-xs lg:text-sm text-indigo-800 space-y-3 leading-relaxed">
          <p>发现 <b>{topProblem?.name || '未知'}</b> 问题最为显著，占总量的 <b>{clients.length > 0 ? (((topProblem?.value as number) || 0) / clients.length * 100).toFixed(1) : 0}%</b>。</p>
          <p>建议：针对 {(barData.find((d: ProblemIncomeStats) => d.name === '抑郁')?.高 || 0) > 0 ? '中高收入家庭' : '普通家庭'} 的核心痛点进行精细化话术设计。</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
