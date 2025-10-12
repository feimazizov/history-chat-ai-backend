import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { QuizService } from './quiz.service';

@Controller('api/quiz')
export class QuizController {
  constructor(private readonly quizService: QuizService) { }

  @Post('create')
  async createQuiz(@Body() body: any) {
    const { title, description, questions } = body;
    return this.quizService.createQuiz(title, description, questions ?? []);
  }

  @Get()
  async getAllQuizzes() {
    return this.quizService.getAllQuizzes();
  }

  @Get(':id')
  async getQuizById(@Param('id') id: string) {
    return this.quizService.getQuizById(id);
  }

  @Post(':id/submit')
  async submitQuiz(
    @Param('id') id: string,
    @Body() body: { username: string; answers: number[] },
  ) {
    return this.quizService.submitAnswers(id, body.username, body.answers);
  }
}
