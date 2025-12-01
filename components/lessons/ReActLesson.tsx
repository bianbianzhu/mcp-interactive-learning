import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Terminal, ArrowRight } from "lucide-react";
import { MCPComponentProps } from "../../types";

export const ReActLesson: React.FC<MCPComponentProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  const steps = [
    {
      text: "用户: '如果你把我的两个苹果吃掉一个，还剩几个？'",
      action: "Input",
      flowState: "query",
    },
    {
      text: "思考 (Thought): 这是一个简单的数学问题。 2 - 1 = 1。",
      action: "Reasoning",
      flowState: "thought",
    },
    {
      text: "回答 (Act): '还剩 1 个。' (这是普通 LLM 的能力)",
      action: "Response",
      flowState: "answer-direct",
    },
    {
      text: "用户: '现在旧金山天气怎么样？'",
      action: "Input",
      flowState: "query",
    },
    {
      text: "思考 (Thought): 我不知道实时数据。我需要使用工具。",
      action: "Reasoning (ReAct)",
      flowState: "thought-tool",
    },
    {
      text: "行动 (Act): 调用 getWeather('San Francisco')",
      action: "Tool Call",
      flowState: "action",
    },
    {
      text: "观察 (Observation): { temp: '18°C', condition: 'Sunny' }",
      action: "Result",
      flowState: "observation",
    },
    {
      text: "回答 (Final Answer): '旧金山现在 18度，阳光明媚。'",
      action: "Response",
      flowState: "answer-tool",
    },
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const currentFlowState = steps[step].flowState;
  const isToolPath = step >= 3;

  // Helper to determine node highlight state
  const getNodeStyle = (node: string) => {
    const baseStyle = "transition-all duration-300";
    const activeMap: Record<string, string[]> = {
      query: ["query"],
      thought: ["query", "thought"],
      "answer-direct": ["query", "thought", "answer"],
      "thought-tool": ["query", "thought"],
      action: ["query", "thought", "tool"],
      observation: ["query", "thought", "tool"],
      "answer-tool": ["query", "thought", "tool", "answer"],
    };
    const activeNodes = activeMap[currentFlowState] || [];
    const isActive = activeNodes.includes(node);
    const isCurrent =
      (currentFlowState === "query" && node === "query") ||
      (currentFlowState === "thought" && node === "thought") ||
      (currentFlowState === "thought-tool" && node === "thought") ||
      (currentFlowState === "answer-direct" && node === "answer") ||
      (currentFlowState === "answer-tool" && node === "answer") ||
      (currentFlowState === "action" && node === "tool") ||
      (currentFlowState === "observation" && node === "tool");

    return { baseStyle, isActive, isCurrent };
  };

  // Arrow visibility
  const showQueryToThought =
    currentFlowState !== "query" || step > 0;
  const showThoughtToAnswer =
    currentFlowState === "answer-direct" || currentFlowState === "answer-tool";
  const showThoughtToTool = isToolPath && step >= 4;
  const showToolLoop = isToolPath && step >= 5;

  return (
    <div className="flex flex-col items-center h-full p-4 space-y-4">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
        ReAct Agent 模式
      </h2>
      <p className="text-slate-600 text-center max-w-lg text-sm md:text-base">
        ReAct 代表
        <span className="font-bold text-brand-600"> Re</span>asoning (推理) +
        <span className="font-bold text-brand-600"> Act</span>ing (行动)。
      </p>

      <div className="w-full max-w-5xl flex flex-col lg:flex-row gap-4 flex-1">
        {/* Flowchart */}
        <div className="lg:w-1/3 bg-white rounded-xl shadow-lg border border-slate-200 p-4 flex items-center justify-center">
          <svg
            viewBox="0 0 200 260"
            className="w-full max-w-[200px] h-auto"
            style={{ fontFamily: "system-ui, sans-serif" }}
          >
            {/* Query Node */}
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <motion.rect
                x="60"
                y="10"
                width="80"
                height="32"
                rx="4"
                fill={getNodeStyle("query").isCurrent ? "#0ea5e9" : getNodeStyle("query").isActive ? "#e0f2fe" : "#f1f5f9"}
                stroke={getNodeStyle("query").isActive ? "#0ea5e9" : "#cbd5e1"}
                strokeWidth="2"
                animate={{
                  scale: getNodeStyle("query").isCurrent ? 1.05 : 1,
                }}
              />
              <text
                x="100"
                y="30"
                textAnchor="middle"
                fontSize="12"
                fontWeight="600"
                fill={getNodeStyle("query").isCurrent ? "white" : "#334155"}
              >
                Query
              </text>
            </motion.g>

            {/* Arrow: Query → Thought */}
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: showQueryToThought ? 1 : 0.2 }}
              transition={{ duration: 0.3 }}
            >
              <line
                x1="100"
                y1="42"
                x2="100"
                y2="68"
                stroke={showQueryToThought ? "#64748b" : "#cbd5e1"}
                strokeWidth="2"
              />
              <polygon
                points="100,75 95,65 105,65"
                fill={showQueryToThought ? "#64748b" : "#cbd5e1"}
              />
            </motion.g>

            {/* Thought Node (Diamond) */}
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <motion.polygon
                points="100,75 145,110 100,145 55,110"
                fill={getNodeStyle("thought").isCurrent ? "#eab308" : getNodeStyle("thought").isActive ? "#fef9c3" : "#f1f5f9"}
                stroke={getNodeStyle("thought").isActive ? "#eab308" : "#cbd5e1"}
                strokeWidth="2"
                animate={{
                  scale: getNodeStyle("thought").isCurrent ? 1.05 : 1,
                }}
                style={{ transformOrigin: "100px 110px" }}
              />
              <text
                x="100"
                y="114"
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fill={getNodeStyle("thought").isCurrent ? "#713f12" : "#334155"}
              >
                Thought
              </text>
            </motion.g>

            {/* Arrow: Thought → Answer (dashed, direct path) - only show when NOT on tool path */}
            {!isToolPath && (
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: showThoughtToAnswer ? 1 : 0.15 }}
                transition={{ duration: 0.3 }}
              >
                <line
                  x1="145"
                  y1="110"
                  x2="170"
                  y2="110"
                  stroke={showThoughtToAnswer ? "#22c55e" : "#cbd5e1"}
                  strokeWidth="2"
                  strokeDasharray="4,3"
                />
                <line
                  x1="170"
                  y1="110"
                  x2="170"
                  y2="200"
                  stroke={showThoughtToAnswer ? "#22c55e" : "#cbd5e1"}
                  strokeWidth="2"
                  strokeDasharray="4,3"
                />
                <polygon
                  points="170,210 165,200 175,200"
                  fill={showThoughtToAnswer ? "#22c55e" : "#cbd5e1"}
                />
              </motion.g>
            )}

            {/* Arrow: Thought → Tool (Action) */}
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: showThoughtToTool ? 1 : 0.15 }}
              transition={{ duration: 0.3 }}
            >
              <path
                d="M 70 125 Q 40 150 40 175"
                fill="none"
                stroke={showThoughtToTool ? "#ef4444" : "#cbd5e1"}
                strokeWidth="2"
              />
              <polygon
                points="40,182 35,172 45,172"
                fill={showThoughtToTool ? "#ef4444" : "#cbd5e1"}
              />
              <text
                x="25"
                y="155"
                fontSize="9"
                fill={showThoughtToTool ? "#ef4444" : "#94a3b8"}
                fontWeight="500"
              >
                Action
              </text>
            </motion.g>

            {/* Tool Node */}
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <motion.rect
                x="15"
                y="185"
                width="50"
                height="28"
                rx="8"
                fill={getNodeStyle("tool").isCurrent ? "#ef4444" : getNodeStyle("tool").isActive ? "#fee2e2" : "#f1f5f9"}
                stroke={getNodeStyle("tool").isActive ? "#ef4444" : "#cbd5e1"}
                strokeWidth="2"
                animate={{
                  scale: getNodeStyle("tool").isCurrent ? 1.05 : 1,
                }}
                style={{ transformOrigin: "40px 199px" }}
              />
              <text
                x="40"
                y="203"
                textAnchor="middle"
                fontSize="10"
                fontWeight="600"
                fill={getNodeStyle("tool").isCurrent ? "white" : "#334155"}
              >
                Tool
              </text>
            </motion.g>

            {/* Arrow: Tool → Thought (Observation loop) */}
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: showToolLoop ? 1 : 0.15 }}
              transition={{ duration: 0.3 }}
            >
              <path
                d="M 55 175 Q 75 150 80 130"
                fill="none"
                stroke={showToolLoop ? "#22c55e" : "#cbd5e1"}
                strokeWidth="2"
              />
              <polygon
                points="82,125 87,135 77,133"
                fill={showToolLoop ? "#22c55e" : "#cbd5e1"}
              />
              <text
                x="85"
                y="158"
                fontSize="8"
                fill={showToolLoop ? "#22c55e" : "#94a3b8"}
                fontWeight="500"
              >
                Observation
              </text>
            </motion.g>

            {/* Arrow: Thought → Answer (after tool) */}
            {isToolPath && (
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: showThoughtToAnswer ? 1 : 0.15 }}
                transition={{ duration: 0.3 }}
              >
                <line
                  x1="100"
                  y1="145"
                  x2="100"
                  y2="205"
                  stroke={showThoughtToAnswer ? "#22c55e" : "#cbd5e1"}
                  strokeWidth="2"
                />
                <polygon
                  points="100,212 95,202 105,202"
                  fill={showThoughtToAnswer ? "#22c55e" : "#cbd5e1"}
                />
              </motion.g>
            )}

            {/* Answer Node */}
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <motion.rect
                x={isToolPath ? "60" : "130"}
                y="215"
                width="80"
                height="32"
                rx="4"
                fill={getNodeStyle("answer").isCurrent ? "#22c55e" : getNodeStyle("answer").isActive ? "#dcfce7" : "#f1f5f9"}
                stroke={getNodeStyle("answer").isActive ? "#22c55e" : "#cbd5e1"}
                strokeWidth="2"
                animate={{
                  scale: getNodeStyle("answer").isCurrent ? 1.05 : 1,
                }}
              />
              <text
                x={isToolPath ? "100" : "170"}
                y="235"
                textAnchor="middle"
                fontSize="12"
                fontWeight="600"
                fill={getNodeStyle("answer").isCurrent ? "white" : "#334155"}
              >
                Answer
              </text>
            </motion.g>
          </svg>
        </div>

        {/* Chat Panel */}
        <div className="lg:w-2/3 bg-white rounded-xl shadow-xl p-4 md:p-6 flex flex-col border border-slate-200 overflow-hidden min-h-[350px]">
          {/* Animated Brain */}
          <div className="absolute top-4 right-4 hidden md:block">
            <motion.div
              animate={{ scale: step > 3 && step < 7 ? 1.2 : 1 }}
              className={`p-3 rounded-full ${
                step > 3
                  ? "bg-purple-100 text-purple-600"
                  : "bg-slate-100 text-slate-400"
              }`}
            >
              <Brain size={28} />
            </motion.div>
          </div>

          {/* Chat History */}
          <div className="flex-1 space-y-3 overflow-y-auto mb-4 pr-2">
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
                  <div className="text-slate-800 font-medium text-sm md:text-base">
                    {s.text}
                  </div>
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
              className="bg-brand-600 hover:bg-brand-700 text-white px-5 py-2 rounded-lg font-semibold transition-colors flex items-center gap-2"
            >
              {step === steps.length - 1 ? "完成学习" : "下一步"}
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 justify-center">
        <div className="bg-white px-3 py-2 rounded-lg shadow-sm border border-slate-100 flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-yellow-400"></div>
          <span className="text-xs text-slate-600">Thought (思考)</span>
        </div>
        <div className="bg-white px-3 py-2 rounded-lg shadow-sm border border-slate-100 flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-red-400"></div>
          <span className="text-xs text-slate-600">Action (行动)</span>
        </div>
        <div className="bg-white px-3 py-2 rounded-lg shadow-sm border border-slate-100 flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-green-400"></div>
          <span className="text-xs text-slate-600">Observation (观察)</span>
        </div>
        <div className="bg-white px-3 py-2 rounded-lg shadow-sm border border-slate-100 flex items-center gap-2">
          <Terminal size={14} className="text-slate-500" />
          <span className="text-xs text-slate-600">Tool (工具)</span>
        </div>
      </div>
    </div>
  );
};
