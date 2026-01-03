
export enum ChildProblem {
  Depression = '抑郁',
  SchoolRefusal = '厌学',
  LyingFlat = '躺平',
  Schizophrenia = '精分',
  Bipolar = '双相情感障碍',
  Other = '其他'
}

export enum UserRole {
  TEACHER = 'SERVICE_TEACHER',
  EXECUTIVE = 'EXECUTIVE',
  ADMIN = 'ADMIN',
  PENDING = 'PENDING' // 新增：待审核角色
}

export interface User {
  id: string;
  username: string;
  password?: string; // 模拟存储
  name: string;
  role: UserRole;
  avatar: string;
  bio: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export interface ClientProfile {
  id: string;
  province: string;
  parentName: string;
  childName: string;
  parentAge: number;
  childAge: number;
  problem: ChildProblem;
  durationStatus: string;
  familyHistory: string;
  marriageStatus: '已婚' | '离异' | '单亲' | '再婚';
  incomeLevel: '低' | '中' | '高';
  workStatus: string;
  chatHistory: ChatMessage[];
  createdAt: number;
  teacherId: string;
  teacherName: string;
}

export interface KnowledgeItem {
  id: string;
  title: string;
  content: string;
  type: 'CASE' | 'ARTICLE' | 'DATA';
}
