import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Brain, Globe, Database } from 'lucide-react';
import { MCPComponentProps } from '../../types';

export const IntroLesson: React.FC<MCPComponentProps> = ({ onComplete }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-6 space-y-8">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="bg-gradient-to-br from-brand-500 to-purple-600 p-6 rounded-3xl shadow-2xl mb-6">
           <h1 className="text-4xl md:text-6xl font-bold text-white mb-2">MCP Explorer</h1>
           <p className="text-white/80 text-lg">Model Context Protocol</p>
        </div>
      </motion.div>

      <motion.div 
        className="max-w-xl text-slate-600 text-lg"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <p className="mb-4">
          想象一下，如果 AI 模型（如 Claude 或 Gemini）可以轻松连接到你的
          <span className="font-bold text-brand-600 mx-1">本地文件</span>、
          <span className="font-bold text-brand-600 mx-1">数据库</span> 或
          <span className="font-bold text-brand-600 mx-1">Slack</span>，
          而不需要复杂的定制代码。
        </p>
        <p>
          这就是 <strong>MCP</strong> 的魔力。它就像是 AI 时代的 <strong>USB 接口</strong>。
        </p>
      </motion.div>

      <motion.div 
        className="flex space-x-8 text-slate-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <Brain size={40} className="text-purple-500 animate-bounce" />
        <ArrowRight size={40} />
        <div className="flex space-x-2">
            <Globe size={40} className="text-blue-500" />
            <Database size={40} className="text-green-500" />
        </div>
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onComplete}
        className="bg-brand-600 text-white px-8 py-3 rounded-full font-bold text-lg shadow-lg hover:bg-brand-700 transition-colors flex items-center gap-2"
      >
        开始探索 <ArrowRight size={20} />
      </motion.button>
    </div>
  );
};