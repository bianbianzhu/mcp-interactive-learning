import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  Search,
  Terminal,
  MessageSquare,
  ArrowRight,
} from "lucide-react";
import { MCPComponentProps } from "../../types";

export const ReActLesson: React.FC<MCPComponentProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  const steps = [
    {
      text: "用户: '如果你把我的两个苹果吃掉一个，还剩几个？'",
      action: "Input",
    },
    {
      text: "思考 (Thought): 这是一个简单的数学问题。 2 - 1 = 1。",
      action: "Reasoning",
    },
    {
      text: "回答 (Act): '还剩 1 个。' (这是普通 LLM 的能力)",
      action: "Response",
    },
    { text: "用户: '现在旧金山天气怎么样？'", action: "Input" },
    {
      text: "思考 (Thought): 我不知道实时数据。我需要使用工具。",
      action: "Reasoning (ReAct)",
    },
    {
      text: "行动 (Act): 调用 getWeather('San Francisco')",
      action: "Tool Call",
    },
    {
      text: "观察 (Observation): { temp: '18°C', condition: 'Sunny' }",
      action: "Result",
    },
    {
      text: "回答 (Final Answer): '旧金山现在 18度，阳光明媚。'",
      action: "Response",
    },
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="flex flex-col items-center h-full p-6 space-y-6">
      <h2 className="text-3xl font-bold text-slate-800">ReAct Agent 模式</h2>
      <p className="text-slate-600 text-center max-w-lg">
        在了解 MCP 之前，我们需要知道 AI 是如何使用工具的。ReAct 代表
        <span className="font-bold text-brand-600"> Re</span>asoning (推理) +
        <span className="font-bold text-brand-600"> Act</span>ing (行动)。
      </p>

      <div className="w-full max-w-2xl bg-white rounded-xl shadow-xl p-6 min-h-[400px] flex flex-col relative border border-slate-200 overflow-hidden">
        {/* Animated Brain */}
        <div className="absolute top-4 right-4">
          <motion.div
            animate={{ scale: step > 3 && step < 7 ? 1.2 : 1 }}
            className={`p-3 rounded-full ${
              step > 3
                ? "bg-purple-100 text-purple-600"
                : "bg-slate-100 text-slate-400"
            }`}
          >
            <Brain size={32} />
          </motion.div>
        </div>

        {/* Chat History */}
        <div className="flex-1 space-y-4 overflow-y-auto mb-4">
          <AnimatePresence>
            {steps.slice(0, step + 1).map((s, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`p-3 rounded-lg border-l-4 ${
                  s.action === "Input"
                    ? "bg-blue-50 border-blue-500"
                    : s.action.includes("Reasoning")
                    ? "bg-yellow-50 border-yellow-500"
                    : s.action.includes("Act") || s.action.includes("Tool")
                    ? "bg-red-50 border-red-500"
                    : s.action === "Result"
                    ? "bg-green-50 border-green-500"
                    : "bg-gray-50 border-gray-500"
                }`}
              >
                <div className="text-xs font-bold uppercase tracking-wider opacity-70 mb-1">
                  {s.action}
                </div>
                <div className="text-slate-800 font-medium">{s.text}</div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="border-t pt-4 flex justify-between items-center">
          <div className="text-sm text-slate-500">
            步骤 {step + 1} / {steps.length}
          </div>
          <button
            onClick={handleNext}
            className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors flex items-center gap-2"
          >
            {step === steps.length - 1 ? "完成学习" : "下一步"}{" "}
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full max-w-2xl">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-100 flex items-center gap-3">
          <div className="bg-yellow-100 p-2 rounded-full text-yellow-600">
            <Brain size={20} />
          </div>
          <div className="text-sm">LLM 思考需要什么工具</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-100 flex items-center gap-3">
          <div className="bg-red-100 p-2 rounded-full text-red-600">
            <Terminal size={20} />
          </div>
          <div className="text-sm">Agent 执行外部工具</div>
        </div>
      </div>
    </div>
  );
};
