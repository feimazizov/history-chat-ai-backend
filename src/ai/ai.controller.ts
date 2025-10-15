import { Body, Controller, Post, } from '@nestjs/common';
import { AiService } from './ai.service';

@Controller('api/ai')
export class AiController {
    constructor(private readonly aiService: AiService) { }

    @Post('sendMessage')
    async sendMessage(@Body('message') message: string, @Body('hero') hero: string) {
        const reply = await this.aiService.getAIResponse(message, hero);
        return { reply };
    }

    @Post('generateQuiz')
    async generateQuiz(@Body('hero') hero: string) {
        const quiz = await this.aiService.generateQuiz(hero);
        return { quiz };
    }

}
