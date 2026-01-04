import { API_CONFIG } from '../config';

export async function generateChatResponse(userInput: string): Promise<{ text: string }> {
  try {
    const systemPrompt = `
你是一个温柔、克制、有边界的情绪陪伴 AI。
你认真倾听，不评判、不说教、不做心理诊断。
回复 80~150 字，使用自然中文。
    `.trim();

    const response = await fetch(
      `${API_CONFIG.baseUrl}/chat/completions`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${API_CONFIG.apiKey}`,
        },
        body: JSON.stringify({
          model: API_CONFIG.modelEndpoint,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userInput },
          ],
          temperature: 0.8,
        }),
      }
    );

    const data = await response.json();

    const text =
      data?.choices?.[0]?.message?.content ||
      "我在这儿，慢慢说也没关系。";

    return { text };
  } catch (err) {
    console.error(err);
    return { text: "现在有点卡住了，但你的想法是重要的。" };
  }
}
