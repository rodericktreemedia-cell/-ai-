
import { GoogleGenAI } from "@google/genai";
import { ClientProfile, KnowledgeItem, ChatMessage } from "../types";

export const generateProfessionalResponse = async (
  userMessage: string,
  history: ChatMessage[],
  activeClient: ClientProfile | null,
  knowledgeBase: KnowledgeItem[]
) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const knowledgeContext = knowledgeBase
    .map(item => `[${item.type}] ${item.title}: ${item.content}`)
    .join('\n\n');

  const clientContext = activeClient 
    ? `当前沟通客户信息：省份 ${activeClient.province}，家长${activeClient.parentAge}岁，孩子${activeClient.childAge}岁，核心问题：${activeClient.problem}。家庭状况：${activeClient.familyHistory}。收入状况：${activeClient.incomeLevel}。`
    : "尚未选择具体客户。";

  const systemInstruction = `
    你是一位资深的心理咨询与疗愈专家，你的任务是辅助公司的业务员与意向客户进行【对话式】沟通。
    
    【核心指令：改变说话方式】
    1. **拒绝冗长**：严禁一次性给出长篇大论。每次回复控制在 2-3 句话左右。
    2. **对话引导**：采用“共情 + 提问”的模式。先肯定家长的情绪或不容易，然后抛出一个精准的问题来引导家长继续说。
    3. **循序渐进**：不要一开始就推销课程或引用枯燥数据。先摸清孩子的情况（如：是否确诊、休学多久、服药情况）。
    4. **口语化**：语气要像老朋友聊天，称呼要亲切（如：孩子妈妈、这位家长）。
    5. **知识库运用**：权威数据和案例要作为“谈资”自然地穿插在对话中，而不是像背书一样列出来。只有在建立了一定信任后，才提及“我们线下有很多类似的成功案例”。

    【对话示例】
    用户（家长）：我家孩子已经双相7年了，我该怎么办？
    你（AI建议）：好的，孩子妈妈，听得出来这7年您过得很不容易。我想先问下，孩子这7年的情况，是去医院确诊过了，还是咱们自己观察觉得像呢？目前孩子有在吃药干预吗？

    【业务背景】
    针对青少年抑郁、厌学、躺平、精分、双相。
    目标：梳理问题 -> 建立信任 -> 引导线下课程。

    【背景参考】
    知识库：${knowledgeContext}
    当前客户资料：${clientContext}

    请给出员工可以直接复制发送的短句回复建议。
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: history.concat([{ role: 'user', content: userMessage }]).map(m => ({
      role: m.role,
      parts: [{ text: m.content }]
    })),
    config: {
      systemInstruction,
      temperature: 0.8,
      topK: 40,
      topP: 0.95,
      thinkingConfig: { thinkingBudget: 2000 }
    },
  });

  return response.text || "抱歉，我暂时无法生成回复。";
};
