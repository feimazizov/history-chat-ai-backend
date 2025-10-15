import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';
import { heroes } from './ai.constants';

@Injectable()
export class AiService {
    private openai = new OpenAI({
        baseURL: "https://api.deepseek.com",
        apiKey: process.env.AI_SECRET_KEY
    })

    async getAIResponse(message: string, herokey: string) {
        const hero = heroes.find(h => h.key === herokey)
        if (hero) {
            const res = await this.openai.chat.completions.create({
                model: "deepseek-chat",
                messages: [
                    { role: "system", content: hero.prompt },
                    { role: "user", content: message },
                ]
            });

            return res.choices[0]?.message?.content ?? "Нямам отговор"
        }
        return ("Този герой не се поддържа")

    }
    async generateQuiz(herokey: string) {
        const hero = heroes.find((h) => h.key === herokey);
        const prompt = hero
            ? `Създай един въпрос с 4 отговора за викторина по темата за ${hero.name}.
        Форматирай го в JSON като:
        {
          "question": "текст на въпроса",
          "answers": ["отговор1", "отговор2", "отговор3", "отговор4"],
          "correct": "вярният отговор"
        }`
            : `Създай общ въпрос за българска история във формат JSON (с въпрос, 4 отговора и вярен отговор).`;

        const res = await this.openai.chat.completions.create({
            model: 'deepseek-chat',
            messages: [{ role: 'system', content: prompt }],
            temperature: 0.8,
        });

        const text = res.choices[0]?.message?.content ?? '{}';

        try {
            return JSON.parse(text);
        } catch {
            return {
                question: 'Кой е основателят на българската държава?',
                answers: ['Хан Кубрат', 'Хан Аспарух', 'Хан Тервел', 'Кан Омуртаг'],
                correct: 'Хан Аспарух',
            };
        }
    }

}
