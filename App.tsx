import React, { useState } from 'react';
import { LessonStage } from './types';
import { IntroLesson } from './components/lessons/IntroLesson';
import { ReActLesson } from './components/lessons/ReActLesson';
import { ProblemSolutionLesson } from './components/lessons/ProblemSolutionLesson';
import { ArchitectureLesson } from './components/lessons/ArchitectureLesson';
import { SequenceDiagramLesson } from './components/lessons/SequenceDiagramLesson';
import { UsageSimulation } from './components/lessons/UsageSimulation';
import { ChatTutor } from './components/ChatTutor';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [stage, setStage] = useState<LessonStage>(LessonStage.INTRO);
  const [completedStages, setCompletedStages] = useState<LessonStage[]>([]);

  // Order of lessons
  const sequence = [
    LessonStage.INTRO,
    LessonStage.REACT,
    LessonStage.PROBLEM,
    LessonStage.ARCHITECTURE,
    LessonStage.SEQUENCE,
    LessonStage.USAGE,
    LessonStage.QUIZ
  ];

  const handleComplete = () => {
    if (!completedStages.includes(stage)) {
      setCompletedStages([...completedStages, stage]);
    }
    const currentIndex = sequence.indexOf(stage);
    if (currentIndex < sequence.length - 1) {
      setStage(sequence[currentIndex + 1]);
    }
  };

  const getProgress = () => {
    const currentIndex = sequence.indexOf(stage);
    return ((currentIndex) / (sequence.length - 1)) * 100;
  };

  const renderStage = () => {
    switch (stage) {
      case LessonStage.INTRO:
        return <IntroLesson onComplete={handleComplete} isActive={true} />;
      case LessonStage.REACT:
        return <ReActLesson onComplete={handleComplete} isActive={true} />;
      case LessonStage.PROBLEM:
        return <ProblemSolutionLesson onComplete={handleComplete} isActive={true} />;
      case LessonStage.ARCHITECTURE:
        return <ArchitectureLesson onComplete={handleComplete} isActive={true} />;
      case LessonStage.SEQUENCE:
        return <SequenceDiagramLesson onComplete={handleComplete} isActive={true} />;
      case LessonStage.USAGE:
        return <UsageSimulation onComplete={handleComplete} isActive={true} />;
      case LessonStage.QUIZ:
        return (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-6 p-8">
                <h2 className="text-4xl font-bold text-brand-600">恭喜完成！</h2>
                <p className="text-xl text-slate-600 max-w-lg">
                    你已经掌握了 MCP 的基础知识。现在，你了解了为什么它是 AI 连接数据的未来标准。
                </p>
                <div className="p-6 bg-white shadow-lg rounded-xl border border-slate-200">
                    <p className="font-bold mb-2">学习回顾:</p>
                    <ul className="text-left space-y-2 text-slate-600">
                        <li>✅ ReAct: AI 先思考再行动</li>
                        <li>✅ 核心价值: 标准化连接 (The USB for AI)</li>
                        <li>✅ 架构: Host ↔ Client ↔ Server</li>
                        <li>✅ 使用: 通过 JSON 简单配置</li>
                    </ul>
                </div>
                <button 
                    onClick={() => setStage(LessonStage.INTRO)}
                    className="mt-8 text-brand-600 font-bold hover:underline"
                >
                    重新开始
                </button>
            </div>
        );
      default:
        return <div>Unknown Stage</div>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 overflow-hidden relative">
      
      {/* Top Bar / Progress */}
      <div className="fixed top-0 left-0 right-0 h-16 bg-white shadow-sm z-40 flex items-center px-6 justify-between">
        <div className="font-bold text-xl tracking-tight text-brand-700">MCP Explorer</div>
        <div className="w-1/3 bg-slate-100 rounded-full h-2 overflow-hidden">
             <motion.div 
                className="bg-brand-500 h-full"
                initial={{ width: 0 }}
                animate={{ width: `${getProgress()}%` }}
             />
        </div>
        <div className="text-sm text-slate-400 font-medium">
            {stage === LessonStage.INTRO ? 'Start' : stage}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 pt-20 pb-10 px-4 flex items-center justify-center">
        <AnimatePresence mode="wait">
            <motion.div 
                key={stage}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="w-full max-w-5xl h-full flex items-center justify-center"
            >
                {renderStage()}
            </motion.div>
        </AnimatePresence>
      </div>

      {/* API Key Warning (if missing) */}
      {!process.env.API_KEY && (
          <div className="fixed top-20 right-6 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded shadow-md max-w-sm z-30 text-sm">
            <p className="font-bold">注意</p>
            <p>未检测到 Gemini API Key。AI 助教功能将受限。</p>
          </div>
      )}

      {/* AI Tutor Floating Button */}
      <ChatTutor currentStage={stage} />
      
    </div>
  );
}