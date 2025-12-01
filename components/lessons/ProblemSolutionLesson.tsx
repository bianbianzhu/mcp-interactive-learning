import React, { useState } from "react";
import { motion } from "framer-motion";
import { Share2, Cable, CheckCircle2, XCircle } from "lucide-react";
import { MCPComponentProps } from "../../types";

export const ProblemSolutionLesson: React.FC<MCPComponentProps> = ({
  onComplete,
}) => {
  const [isMCP, setIsMCP] = useState(false);

  const apps = ["Claude", "IDE", "ChatBot"];
  const tools = ["Postgres", "GitHub", "Drive"];

  return (
    <div className="flex flex-col items-center h-full p-6 space-y-6">
      <h2 className="text-3xl font-bold text-slate-800">
        {isMCP ? "MCP 的解决方案: 通用标准" : "没有 MCP 的世界: 混乱"}
      </h2>
      <p className="text-slate-600 text-center max-w-xl">
        {isMCP
          ? "MCP 就像 AI 领域的 USB。只需一次开发，所有 AI 应用程序都可以连接。"
          : "每个 AI 应用都需要为每个数据源编写专门的连接器。这是一个 M x N 的复杂度灾难！"}
      </p>

      {/* Diagram Container */}
      <div className="relative w-full max-w-3xl h-[400px] bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
        {/* Left Side: Hosts (Apps) */}
        <div className="absolute left-[15%] top-0 h-full z-10">
          <div className="absolute top-4 left-0 -translate-x-1/2 text-xs font-bold text-center text-slate-400 whitespace-nowrap">
            HOSTS (AI APPS)
          </div>
          {apps.map((app, i) => (
            <div
              key={app}
              className="absolute left-0 -translate-x-1/2 -translate-y-1/2 w-24 h-12 bg-white border-2 border-blue-200 rounded-lg flex items-center justify-center font-bold text-slate-700 shadow-sm z-10"
              style={{ top: `${(i + 1) * 25}%` }}
            >
              {app}
            </div>
          ))}
        </div>

        {/* Center: The Connections */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {!isMCP ? (
            // Spaghetti Mess
            <svg className="w-full h-full opacity-50">
              <line
                x1="15%"
                y1="25%"
                x2="85%"
                y2="25%"
                stroke="#ef4444"
                strokeWidth="2"
                strokeDasharray="5,5"
                className="animate-pulse"
              />
              <line
                x1="15%"
                y1="25%"
                x2="85%"
                y2="50%"
                stroke="#ef4444"
                strokeWidth="2"
              />
              <line
                x1="15%"
                y1="50%"
                x2="85%"
                y2="25%"
                stroke="#ef4444"
                strokeWidth="2"
              />
              <line
                x1="15%"
                y1="50%"
                x2="85%"
                y2="75%"
                stroke="#ef4444"
                strokeWidth="2"
                strokeDasharray="5,5"
              />
              <line
                x1="15%"
                y1="75%"
                x2="85%"
                y2="50%"
                stroke="#ef4444"
                strokeWidth="2"
              />
              <line
                x1="15%"
                y1="75%"
                x2="85%"
                y2="75%"
                stroke="#ef4444"
                strokeWidth="2"
              />
              <line
                x1="15%"
                y1="25%"
                x2="85%"
                y2="75%"
                stroke="#ef4444"
                strokeWidth="2"
              />
            </svg>
          ) : (
            // Clean Hub
            <div className="w-full h-full flex items-center justify-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="bg-brand-600 text-white px-6 py-4 rounded-xl shadow-lg font-bold flex flex-col items-center z-20"
              >
                <Cable className="mb-2" />
                MCP Protocol
              </motion.div>
              <svg className="absolute w-full h-full -z-10">
                {/* Lines from Left to Hub */}
                <line
                  x1="15%"
                  y1="25%"
                  x2="50%"
                  y2="50%"
                  stroke="#0ea5e9"
                  strokeWidth="3"
                />
                <line
                  x1="15%"
                  y1="50%"
                  x2="50%"
                  y2="50%"
                  stroke="#0ea5e9"
                  strokeWidth="3"
                />
                <line
                  x1="15%"
                  y1="75%"
                  x2="50%"
                  y2="50%"
                  stroke="#0ea5e9"
                  strokeWidth="3"
                />
                {/* Lines from Hub to Right */}
                <line
                  x1="50%"
                  y1="50%"
                  x2="85%"
                  y2="25%"
                  stroke="#10b981"
                  strokeWidth="3"
                />
                <line
                  x1="50%"
                  y1="50%"
                  x2="85%"
                  y2="50%"
                  stroke="#10b981"
                  strokeWidth="3"
                />
                <line
                  x1="50%"
                  y1="50%"
                  x2="85%"
                  y2="75%"
                  stroke="#10b981"
                  strokeWidth="3"
                />
              </svg>
            </div>
          )}
        </div>

        {/* Right Side: Servers (Tools) */}
        <div className="absolute left-[85%] top-0 h-full z-10">
          <div className="absolute top-4 left-0 -translate-x-1/2 text-xs font-bold text-center text-slate-400 whitespace-nowrap">
            SERVERS (DATA)
          </div>
          {tools.map((tool, i) => (
            <div
              key={tool}
              className="absolute left-0 -translate-x-1/2 -translate-y-1/2 w-24 h-12 bg-white border-2 border-green-200 rounded-lg flex items-center justify-center font-bold text-slate-700 shadow-sm z-10"
              style={{ top: `${(i + 1) * 25}%` }}
            >
              {tool}
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => setIsMCP(false)}
          className={`px-6 py-2 rounded-full border-2 font-medium transition-all flex items-center gap-2 ${
            !isMCP
              ? "bg-red-50 border-red-500 text-red-600"
              : "bg-white border-slate-200 text-slate-400"
          }`}
        >
          <XCircle size={20} /> 旧模式
        </button>
        <button
          onClick={() => setIsMCP(true)}
          className={`px-6 py-2 rounded-full border-2 font-medium transition-all flex items-center gap-2 ${
            isMCP
              ? "bg-brand-50 border-brand-500 text-brand-600"
              : "bg-white border-slate-200 text-slate-400"
          }`}
        >
          <CheckCircle2 size={20} /> MCP 模式
        </button>
      </div>

      {isMCP && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={onComplete}
          className="mt-4 bg-slate-900 text-white px-8 py-3 rounded-lg font-bold hover:bg-slate-800 transition-colors"
        >
          明白了，继续学习架构！
        </motion.button>
      )}
    </div>
  );
};
