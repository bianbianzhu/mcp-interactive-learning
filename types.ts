export enum LessonStage {
  INTRO = 'INTRO',
  REACT = 'REACT',
  PROBLEM = 'PROBLEM',
  ARCHITECTURE = 'ARCHITECTURE',
  SEQUENCE = 'SEQUENCE',
  USAGE = 'USAGE',
  QUIZ = 'QUIZ'
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface MCPComponentProps {
  onComplete: () => void;
  isActive: boolean;
}