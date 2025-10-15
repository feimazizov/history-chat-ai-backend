import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Quiz } from './quiz.schema';
import { QuizEntry } from './quizEntry.schema';

@Injectable()
export class QuizService {
  constructor(
    @InjectModel(Quiz.name) private quizModel: Model<Quiz>,
    @InjectModel(QuizEntry.name) private entryModel: Model<QuizEntry>,
  ) { }

  async createQuiz(title: string, description: string, questions: any[]) {
    const newQuiz = new this.quizModel({ title, description, questions });
    return newQuiz.save();
  }

  async getAllQuizzes() {
    return this.quizModel.find().select('title description').exec();
  }

  async getQuizById(id: string) {
    return this.quizModel.findById(id).exec();
  }

  async submitAnswers(quizId: string, username: string, answers: number[]) {
    const quiz = await this.quizModel.findById(quizId);
    if (!quiz) throw new Error('Quiz not found');

    let score = 0;
    quiz.questions.forEach((q, i) => {
      if (q.correctAnswer === q.options[answers[i]]) score++;
    });

    const entry = new this.entryModel({ quiz: quizId, username, answers, score });
    return entry.save();
  }
}
