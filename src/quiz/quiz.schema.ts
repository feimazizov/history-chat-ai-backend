import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Quiz extends Document {
    @Prop({ required: true })
    title: string;

    @Prop()
    description: string;

    @Prop({ type: [{ question: String, options: [String], correctAnswer: String }] })
    questions: {
        question: string;
        options: string[];
        correctAnswer: string;
    }[];
}

export const QuizSchema = SchemaFactory.createForClass(Quiz);