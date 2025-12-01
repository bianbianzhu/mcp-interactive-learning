import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Laptop,
  Server,
  Database,
  ArrowRightLeft,
  MessageSquare,
} from "lucide-react";
import { MCPComponentProps } from "../../types";

export const ArchitectureLesson: React.FC<MCPComponentProps> = ({
  onComplete,
}) => {
  const [activePart, setActivePart] = useState<
    "Host" | "Client" | "Server" | null
  >(null);

  const parts = {
    Host: {
      title: "MCP Host (主机)",
      desc: "这是你与之交互的应用程序，比如 Claude Desktop、Cursor 或 Zed 编辑器。它是整个流程的发起者。",
      icon: <Laptop size={40} className="text-slate-700" />,
    },
    Client: {
      title: "MCP Client (客户端)",
      desc: "Host 内部的一个组件。它维持与服务器的连接，负责发送请求和接收结果。它是 '翻译官'。它和Server是1对1的关系",
      icon: <ArrowRightLeft size={40} className="text-blue-600" />,
    },
    Server: {
      title: "MCP Server (服务器)",
      desc: "一个轻量级程序，它知道如何访问具体的数据（如读取本地文件、查询 SQL）。它通过标准协议暴露工具 (Tools)、资源 (Resources) 和提示 (Prompts)。",
      icon: <Server size={40} className="text-green-600" />,
    },
  };

  return (
    <div className="flex flex-col items-center h-full p-6 space-y-6">
      <h2 className="text-3xl font-bold text-slate-800">MCP 核心架构</h2>
      <p className="text-slate-600 text-center">
        点击下方的组件，了解它们在数据流中的作用。
      </p>

      {/* Interactive Diagram */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 w-full max-w-4xl my-8">
        {/* Host/Client Block */}
        <motion.div
          className={`p-6 border-2 rounded-2xl cursor-pointer transition-colors relative group ${
            activePart === "Host"
              ? "border-brand-500 bg-brand-50"
              : "border-slate-200 bg-white hover:border-brand-300"
          }`}
          onClick={() => setActivePart("Host")}
          whileHover={{ scale: 1.02 }}
        >
          <div className="absolute -top-3 left-4 bg-white px-2 text-xs font-bold text-slate-400">
            Application
          </div>
          <div className="flex flex-col items-center gap-2">
            <Laptop size={48} className="text-slate-700" />
            <span className="font-bold">MCP Host</span>
          </div>

          {/* Nested Client */}
          <motion.div
            className={`mt-4 p-3 border-2 border-dashed rounded-xl cursor-pointer ${
              activePart === "Client"
                ? "border-blue-500 bg-blue-100"
                : "border-slate-300 bg-slate-50 hover:bg-blue-50"
            }`}
            onClick={(e) => {
              e.stopPropagation();
              setActivePart("Client");
            }}
          >
            <div className="flex items-center gap-2 text-sm font-semibold text-blue-800">
              <ArrowRightLeft size={20} />
              MCP Client
            </div>
          </motion.div>
        </motion.div>

        {/* Connection Animation */}
        <div className="flex flex-col items-center justify-center w-24">
          <motion.div
            animate={{ x: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="h-2 w-full bg-slate-200 rounded-full overflow-hidden"
          >
            <div className="h-full w-1/2 bg-green-400 rounded-full animate-slide"></div>
          </motion.div>
          <span className="text-xs text-slate-400 mt-2">JSON-RPC</span>
        </div>

        {/* Server Block */}
        <motion.div
          className={`p-6 border-2 rounded-2xl cursor-pointer transition-colors ${
            activePart === "Server"
              ? "border-green-500 bg-green-50"
              : "border-slate-200 bg-white hover:border-green-300"
          }`}
          onClick={() => setActivePart("Server")}
          whileHover={{ scale: 1.02 }}
        >
          <div className="absolute -top-3 left-4 bg-white px-2 text-xs font-bold text-slate-400">
            Local or Remote
          </div>
          <div className="flex flex-col items-center gap-4">
            <Server size={48} className="text-slate-700" />
            <span className="font-bold">MCP Server</span>
            <div className="flex gap-2">
              <div
                className="w-8 h-8 bg-slate-100 rounded flex items-center justify-center border"
                title="Resources"
              >
                <Database size={16} />
              </div>
              <div
                className="w-8 h-8 bg-slate-100 rounded flex items-center justify-center border"
                title="Tools"
              >
                <Laptop size={16} />
              </div>
              <div
                className="w-8 h-8 bg-slate-100 rounded flex items-center justify-center border"
                title="Prompts"
              >
                <MessageSquare size={16} />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Info Panel */}
      <div className="w-full max-w-2xl min-h-[160px] bg-white rounded-xl shadow-lg border-l-8 border-brand-500 p-6">
        {activePart ? (
          <motion.div
            key={activePart}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="flex items-center gap-3 mb-2">
              {parts[activePart].icon}
              <h3 className="text-xl font-bold">{parts[activePart].title}</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">
              {parts[activePart].desc}
            </p>
          </motion.div>
        ) : (
          <div className="flex items-center justify-center h-full text-slate-400 italic">
            点击上方图表中的组件查看详情...
          </div>
        )}
      </div>

      <button
        onClick={onComplete}
        className="bg-brand-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-brand-700 transition-all mt-4"
      >
        具体的生命周期是什么？
      </button>
    </div>
  );
};
