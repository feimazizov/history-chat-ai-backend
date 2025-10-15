import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Quiz } from './quiz.schema';

@Schema({ timestamps: true })
export class QuizEntry extends Document {
    @Prop({ type: Types.ObjectId, ref: 'Quiz', required: true })
    quiz: Quiz;

    @Prop({ required: true })
    username: string;

    @Prop({ type: [Number] })
    answers: number[];

    @Prop()
    score: number;
}

export const QuizEntrySchema = SchemaFactory.createForClass(QuizEntry);
