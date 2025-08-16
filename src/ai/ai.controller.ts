import { Body, Controller, Post, } from '@nestjs/common';
import { AiService } from './ai.service';

@Controller('api/ai')
export class AiController {
    constructor(private readonly aiService: AiService){}

    @Post('sendMessage')
    async sendMessage(@Body('message') message: string){
        const reply = await this.aiService.getAIResponse(message);
        return {reply};
    }
}
