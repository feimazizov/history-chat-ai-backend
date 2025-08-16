import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';

@Injectable()
export class AiService {
    private openai=new OpenAI({
        baseURL:"https://api.deepseek.com",
        apiKey:process.env.AI_SECRET_KEY
        })
        async getAIResponse(message:string){
            const res=await this.openai.chat.completions.create({
                model:"deepseek-chat",
                messages:[
                    {role:"system", content:"Ти си Христо Ботев и говориш като възрожденец в стил подходящ за деца"},
                    {role:"user", content:message},
                ]
            });
            return res.choices[0]?.message?.content??"Нямам отговор"
        }
}
