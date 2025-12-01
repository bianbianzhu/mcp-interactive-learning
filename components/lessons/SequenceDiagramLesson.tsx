import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Laptop,
  ArrowRightLeft,
  Radio,
  Server,
  ChevronRight,
  X,
  Check,
  ArrowRight,
  User,
  Code,
  Send,
  Download,
  Play,
  RotateCcw,
} from "lucide-react";
import { MCPComponentProps } from "../../types";

// Types
type Actor = "Host" | "Client" | "Transport" | "Server";

interface MessageStep {
  id: string;
  from: Actor;
  to: Actor;
  label: string;
  description: string;
  type: "request" | "response" | "notification" | "internal";
  jsonRpc: object | null;
}

interface Phase {
  id: string;
  name: string;
  description: string;
  messages: MessageStep[];
}

// Actor positions (percentage from left)
const actorPositions: Record<Actor, number> = {
  Host: 12.5,
  Client: 37.5,
  Transport: 62.5,
  Server: 87.5,
};

// Actor styling
const actorStyles: Record<Actor, { bg: string; text: string; border: string }> =
  {
    Host: {
      bg: "bg-slate-100",
      text: "text-slate-700",
      border: "border-slate-300",
    },
    Client: {
      bg: "bg-blue-100",
      text: "text-blue-700",
      border: "border-blue-300",
    },
    Transport: {
      bg: "bg-yellow-100",
      text: "text-yellow-700",
      border: "border-yellow-300",
    },
    Server: {
      bg: "bg-green-100",
      text: "text-green-700",
      border: "border-green-300",
    },
  };

// Phase data with JSON-RPC messages
const phases: Phase[] = [
  {
    id: "initialization",
    name: "初始化",
    description: "建立连接，完成协议握手",
    messages: [
      {
        id: "init-1",
        from: "Host",
        to: "Client",
        label: "创建 Client",
        description: "Host 应用创建 MCP Client 实例",
        type: "internal",
        jsonRpc: null,
      },
      {
        id: "init-2",
        from: "Client",
        to: "Transport",
        label: "建立传输",
        description: "Client 初始化传输层连接",
        type: "internal",
        jsonRpc: null,
      },
      {
        id: "init-3",
        from: "Transport",
        to: "Server",
        label: "连接 (stdio/HTTP)",
        description: "Transport 通过 stdio 或 HTTP 连接到 Server",
        type: "internal",
        jsonRpc: null,
      },
      {
        id: "init-4",
        from: "Client",
        to: "Server",
        label: "initialize",
        description: "Client 发送初始化请求，声明协议版本和能力",
        type: "request",
        jsonRpc: {
          jsonrpc: "2.0",
          id: 1,
          method: "initialize",
          params: {
            protocolVersion: "2024-11-05",
            capabilities: {
              roots: { listChanged: true },
              sampling: {},
            },
            clientInfo: {
              name: "Claude Desktop",
              version: "1.0.0",
            },
          },
        },
      },
      {
        id: "init-5",
        from: "Server",
        to: "Client",
        label: "initialize 响应",
        description: "Server 返回其协议版本、能力和信息",
        type: "response",
        jsonRpc: {
          jsonrpc: "2.0",
          id: 1,
          result: {
            protocolVersion: "2024-11-05",
            capabilities: {
              tools: {},
              resources: { subscribe: true },
            },
            serverInfo: {
              name: "sqlite-server",
              version: "1.0.0",
            },
          },
        },
      },
      {
        id: "init-6",
        from: "Client",
        to: "Server",
        label: "notifications/initialized",
        description: "Client 通知 Server 初始化完成，可以开始操作",
        type: "notification",
        jsonRpc: {
          jsonrpc: "2.0",
          method: "notifications/initialized",
        },
      },
    ],
  },
  {
    id: "operation",
    name: "操作",
    description: "发现工具并执行调用",
    messages: [
      {
        id: "op-1",
        from: "Client",
        to: "Server",
        label: "tools/list",
        description: "Client 请求获取 Server 提供的所有工具列表",
        type: "request",
        jsonRpc: {
          jsonrpc: "2.0",
          id: 2,
          method: "tools/list",
        },
      },
      {
        id: "op-2",
        from: "Server",
        to: "Client",
        label: "tools/list 响应",
        description: "Server 返回可用工具及其参数定义",
        type: "response",
        jsonRpc: {
          jsonrpc: "2.0",
          id: 2,
          result: {
            tools: [
              {
                name: "read_query",
                description: "Execute a SELECT query",
                inputSchema: {
                  type: "object",
                  properties: {
                    query: { type: "string" },
                  },
                  required: ["query"],
                },
              },
              {
                name: "list_tables",
                description: "List all tables in database",
              },
            ],
          },
        },
      },
      {
        id: "op-3",
        from: "Client",
        to: "Server",
        label: "tools/call",
        description: "Client 调用具体工具，传入参数",
        type: "request",
        jsonRpc: {
          jsonrpc: "2.0",
          id: 3,
          method: "tools/call",
          params: {
            name: "read_query",
            arguments: {
              query: "SELECT * FROM users LIMIT 5",
            },
          },
        },
      },
      {
        id: "op-4",
        from: "Server",
        to: "Client",
        label: "tools/call 响应",
        description: "Server 执行工具并返回结果",
        type: "response",
        jsonRpc: {
          jsonrpc: "2.0",
          id: 3,
          result: {
            content: [
              {
                type: "text",
                text: "Query returned 5 rows:\n| id | name | email |\n| 1 | Alice | alice@example.com |...",
              },
            ],
            isError: false,
          },
        },
      },
    ],
  },
  {
    id: "closing",
    name: "关闭",
    description: "优雅断开连接",
    messages: [
      {
        id: "close-1",
        from: "Client",
        to: "Server",
        label: "close",
        description: "Client 请求关闭连接",
        type: "request",
        jsonRpc: null,
      },
      {
        id: "close-2",
        from: "Server",
        to: "Client",
        label: "确认关闭",
        description: "Server 确认关闭，释放资源",
        type: "response",
        jsonRpc: null,
      },
    ],
  },
];

// Lifecycle steps for flowchart view
const lifecycleSteps = [
  { id: 1, label: "用户/模型触发", actor: "Host" as Actor, icon: User },
  { id: 2, label: "Host 路由请求", actor: "Host" as Actor, icon: Laptop },
  {
    id: 3,
    label: "Client 编码 JSON-RPC",
    actor: "Client" as Actor,
    icon: Code,
  },
  { id: 4, label: "Transport 发送", actor: "Transport" as Actor, icon: Send },
  { id: 5, label: "Server 接收解析", actor: "Server" as Actor, icon: Download },
  { id: 6, label: "执行业务逻辑", actor: "Server" as Actor, icon: Play },
  { id: 7, label: "Server 编码响应", actor: "Server" as Actor, icon: Code },
  { id: 8, label: "Transport 返回", actor: "Transport" as Actor, icon: Send },
  { id: 9, label: "Client 解析结果", actor: "Client" as Actor, icon: Download },
  { id: 10, label: "Host 更新 UI", actor: "Host" as Actor, icon: Laptop },
];

export const SequenceDiagramLesson: React.FC<MCPComponentProps> = ({
  onComplete,
}) => {
  const [viewMode, setViewMode] = useState<"sequence" | "flowchart">(
    "sequence"
  );
  const [currentPhase, setCurrentPhase] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedMessage, setSelectedMessage] = useState<MessageStep | null>(
    null
  );
  const [completedPhases, setCompletedPhases] = useState<number[]>([]);
  const [flowchartStep, setFlowchartStep] = useState(0);
  const [flowchartComplete, setFlowchartComplete] = useState(false);

  const currentPhaseData = phases[currentPhase];
  const visibleMessages = currentPhaseData.messages.slice(0, currentStep + 1);

  const handleNextStep = () => {
    if (currentStep < currentPhaseData.messages.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Phase complete
      if (currentPhase === phases.length - 1) {
        // Last phase - mark all phases as complete
        setCompletedPhases([0, 1, 2]);
      } else {
        // Mark current phase and move to next
        const newCompletedPhases = completedPhases.includes(currentPhase)
          ? completedPhases
          : [...completedPhases, currentPhase];
        setCompletedPhases(newCompletedPhases);
        setCurrentPhase(currentPhase + 1);
        setCurrentStep(0);
        setSelectedMessage(null);
      }
    }
  };

  const handlePhaseClick = (idx: number) => {
    setCurrentPhase(idx);
    setCurrentStep(0);
    setSelectedMessage(null);
  };

  const handleFlowchartNext = () => {
    if (flowchartStep < lifecycleSteps.length - 1) {
      setFlowchartStep(flowchartStep + 1);
    } else {
      // Flowchart complete
      setFlowchartComplete(true);
    }
  };

  const handleFlowchartReset = () => {
    setFlowchartStep(0);
    setFlowchartComplete(false);
  };

  const allPhasesComplete = completedPhases.length === phases.length;
  const isSequenceLastStep =
    currentPhase === phases.length - 1 &&
    currentStep === currentPhaseData.messages.length - 1;
  const isFlowchartLastStep = flowchartStep >= lifecycleSteps.length - 1;
  const canComplete = allPhasesComplete || flowchartComplete;

  const getTypeColor = (type: string) => {
    switch (type) {
      case "request":
        return "bg-blue-500 text-white";
      case "response":
        return "bg-green-500 text-white";
      case "notification":
        return "bg-yellow-500 text-black";
      default:
        return "bg-slate-500 text-white";
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto p-4 space-y-4">
      {/* Title */}
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
          MCP 协议生命周期
        </h2>
        <p className="text-red-600 mt-2 text-xl">
          你可以点击箭头查看 JSON-RPC 消息，理解组件间通信喔！
        </p>
      </div>

      {/* View Mode Toggle */}
      <div className="flex gap-2 bg-slate-100 p-1 rounded-lg">
        <button
          onClick={() => setViewMode("sequence")}
          className={`px-4 py-2 rounded-md font-medium transition-all ${
            viewMode === "sequence"
              ? "bg-white shadow text-brand-600"
              : "text-slate-600 hover:text-slate-800"
          }`}
        >
          时序图
        </button>
        <button
          onClick={() => setViewMode("flowchart")}
          className={`px-4 py-2 rounded-md font-medium transition-all ${
            viewMode === "flowchart"
              ? "bg-white shadow text-brand-600"
              : "text-slate-600 hover:text-slate-800"
          }`}
        >
          生命周期
        </button>
      </div>

      <AnimatePresence mode="wait">
        {viewMode === "sequence" ? (
          <motion.div
            key="sequence"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="w-full"
          >
            {/* Phase Tabs */}
            <div className="flex gap-2 mb-4 justify-center">
              {phases.map((phase, idx) => (
                <button
                  key={phase.id}
                  onClick={() => handlePhaseClick(idx)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-1 ${
                    currentPhase === idx
                      ? "bg-brand-600 text-white"
                      : completedPhases.includes(idx)
                      ? "bg-green-100 text-green-700 border border-green-300"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {completedPhases.includes(idx) && <Check size={14} />}
                  {phase.name}
                </button>
              ))}
            </div>

            {/* Phase Description */}
            <p className="text-center text-slate-500 text-sm mb-4">
              {currentPhaseData.description}
            </p>

            {/* Sequence Diagram Container */}
            <div className="relative bg-white rounded-xl border shadow-lg p-4 md:p-6 min-h-[350px]">
              {/* Actor Headers */}
              <div className="flex justify-between mb-4">
                {(["Host", "Client", "Transport", "Server"] as Actor[]).map(
                  (actor) => (
                    <div
                      key={actor}
                      className={`flex flex-col items-center p-2 md:p-3 rounded-lg border ${actorStyles[actor].bg} ${actorStyles[actor].border}`}
                      style={{ width: "22%" }}
                    >
                      {actor === "Host" && (
                        <Laptop size={20} className={actorStyles[actor].text} />
                      )}
                      {actor === "Client" && (
                        <ArrowRightLeft
                          size={20}
                          className={actorStyles[actor].text}
                        />
                      )}
                      {actor === "Transport" && (
                        <Radio size={20} className={actorStyles[actor].text} />
                      )}
                      {actor === "Server" && (
                        <Server size={20} className={actorStyles[actor].text} />
                      )}
                      <span
                        className={`text-xs md:text-sm font-bold mt-1 ${actorStyles[actor].text}`}
                      >
                        {actor}
                      </span>
                    </div>
                  )
                )}
              </div>

              {/* SVG Diagram Area */}
              <div
                className="relative"
                style={{
                  minHeight: `${currentPhaseData.messages.length * 50 + 20}px`,
                }}
              >
                {/* Lifelines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  {(["Host", "Client", "Transport", "Server"] as Actor[]).map(
                    (actor) => (
                      <line
                        key={actor}
                        x1={`${actorPositions[actor]}%`}
                        y1="0"
                        x2={`${actorPositions[actor]}%`}
                        y2="100%"
                        stroke="#cbd5e1"
                        strokeWidth="2"
                        strokeDasharray="6,4"
                      />
                    )
                  )}
                </svg>

                {/* Message Arrows */}
                <AnimatePresence>
                  {visibleMessages.map((msg, idx) => {
                    const fromX = actorPositions[msg.from];
                    const toX = actorPositions[msg.to];
                    const yPos = idx * 50 + 25;
                    const isSelected = selectedMessage?.id === msg.id;
                    const isRightDirection = fromX < toX;

                    return (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, x: isRightDirection ? -20 : 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute w-full"
                        style={{ top: yPos }}
                      >
                        {/* Clickable Arrow Area */}
                        <div
                          className="absolute cursor-pointer group"
                          style={{
                            left: `${Math.min(fromX, toX)}%`,
                            width: `${Math.abs(toX - fromX)}%`,
                            height: "40px",
                            top: "-20px",
                          }}
                          onClick={() =>
                            setSelectedMessage(isSelected ? null : msg)
                          }
                        >
                          {/* Arrow Line */}
                          <svg className="absolute inset-0 w-full h-full overflow-visible">
                            <defs>
                              <marker
                                id={`arrowhead-${msg.id}`}
                                markerWidth="10"
                                markerHeight="7"
                                refX="9"
                                refY="3.5"
                                orient="auto"
                              >
                                <polygon
                                  points="0 0, 10 3.5, 0 7"
                                  fill={isSelected ? "#0284c7" : "#64748b"}
                                />
                              </marker>
                            </defs>
                            <line
                              x1={isRightDirection ? "5%" : "95%"}
                              y1="50%"
                              x2={isRightDirection ? "95%" : "5%"}
                              y2="50%"
                              stroke={isSelected ? "#0284c7" : "#64748b"}
                              strokeWidth={isSelected ? 3 : 2}
                              markerEnd={`url(#arrowhead-${msg.id})`}
                              className="transition-all"
                            />
                          </svg>

                          {/* Label */}
                          <div
                            className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full px-2 py-0.5 rounded text-xs font-medium whitespace-nowrap transition-all ${
                              isSelected
                                ? "bg-brand-600 text-white"
                                : "bg-slate-100 text-slate-600 group-hover:bg-slate-200"
                            }`}
                          >
                            {msg.label}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

              {/* Step Progress & Controls */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t">
                <span className="text-sm text-slate-500">
                  步骤 {currentStep + 1} / {currentPhaseData.messages.length}
                </span>
                <button
                  onClick={handleNextStep}
                  disabled={allPhasesComplete}
                  className="bg-brand-600 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  {isSequenceLastStep
                    ? "完成"
                    : currentStep === currentPhaseData.messages.length - 1
                    ? "下一阶段"
                    : "下一步"}
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            {/* JSON-RPC Detail Panel */}
            <AnimatePresence>
              {selectedMessage && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 bg-slate-900 rounded-xl shadow-xl overflow-hidden"
                >
                  <div className="px-4 py-3 bg-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span
                        className={`px-2 py-0.5 rounded text-xs font-bold uppercase ${getTypeColor(
                          selectedMessage.type
                        )}`}
                      >
                        {selectedMessage.type}
                      </span>
                      <span className="text-slate-300 font-mono text-sm">
                        {selectedMessage.label}
                      </span>
                    </div>
                    <button
                      onClick={() => setSelectedMessage(null)}
                      className="text-slate-400 hover:text-white p-1"
                    >
                      <X size={18} />
                    </button>
                  </div>
                  <div className="p-4">
                    <p className="text-slate-400 text-sm mb-3">
                      {selectedMessage.description}
                    </p>
                    {selectedMessage.jsonRpc ? (
                      <pre className="text-green-400 text-sm font-mono overflow-x-auto bg-slate-950 p-3 rounded-lg">
                        {JSON.stringify(selectedMessage.jsonRpc, null, 2)}
                      </pre>
                    ) : (
                      <p className="text-slate-500 text-sm italic">
                        （内部操作，无 JSON-RPC 消息）
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            key="flowchart"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full"
          >
            {/* Flowchart Title */}
            <p className="text-center text-slate-500 text-sm mb-4">
              一次请求的完整生命周期
            </p>

            {/* Flowchart Container */}
            <div className="bg-white rounded-xl border shadow-lg p-6">
              <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
                {lifecycleSteps.map((step, idx) => {
                  const Icon = step.icon;
                  const isVisible = idx <= flowchartStep;
                  const isCurrent = idx === flowchartStep;
                  const isPast = idx < flowchartStep;

                  return (
                    <React.Fragment key={step.id}>
                      <motion.div
                        initial={false}
                        animate={{
                          opacity: isVisible ? 1 : 0.3,
                          scale: isCurrent ? 1.05 : isVisible ? 1 : 0.95,
                        }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className={`flex flex-col items-center p-3 rounded-lg border-2 ${
                          isCurrent
                            ? `${actorStyles[step.actor].bg} ${
                                actorStyles[step.actor].border
                              } ring-2 ring-brand-500`
                            : isVisible
                            ? `${actorStyles[step.actor].bg} ${
                                actorStyles[step.actor].border
                              }`
                            : "bg-slate-50 border-slate-200"
                        }`}
                        style={{ minWidth: "100px" }}
                      >
                        <div
                          className={`p-2 rounded-full mb-1 ${
                            isVisible
                              ? actorStyles[step.actor].bg
                              : "bg-slate-100"
                          }`}
                        >
                          <Icon
                            size={18}
                            className={
                              isVisible
                                ? actorStyles[step.actor].text
                                : "text-slate-400"
                            }
                          />
                        </div>
                        <span
                          className={`text-xs font-medium text-center ${
                            isVisible
                              ? actorStyles[step.actor].text
                              : "text-slate-400"
                          }`}
                        >
                          {step.label}
                        </span>
                        <span
                          className={`text-xs mt-0.5 ${
                            isVisible ? "text-slate-500" : "text-slate-300"
                          }`}
                        >
                          {step.actor}
                        </span>
                      </motion.div>
                      {idx < lifecycleSteps.length - 1 && (
                        <motion.div
                          initial={false}
                          animate={{ opacity: isPast ? 1 : 0.2 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ArrowRight size={20} className="text-slate-400" />
                        </motion.div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              {/* Flowchart Controls */}
              <div className="flex items-center justify-center gap-3 mt-6 pt-4 border-t">
                <button
                  onClick={handleFlowchartReset}
                  className="text-slate-600 px-3 py-2 rounded-lg font-medium flex items-center gap-1 hover:bg-slate-100 transition-all"
                >
                  <RotateCcw size={16} />
                  重置
                </button>
                <span className="text-sm text-slate-500">
                  {flowchartStep + 1} / {lifecycleSteps.length}
                </span>
                <button
                  onClick={handleFlowchartNext}
                  disabled={flowchartComplete}
                  className="bg-brand-600 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  {isFlowchartLastStep ? "完成" : "下一步"}
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Complete Button */}
      {canComplete && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={onComplete}
          className="bg-brand-600 text-white px-8 py-3 rounded-lg font-bold text-lg shadow-lg hover:bg-brand-700 transition-all flex items-center gap-2"
        >
          去实践：配置 MCP <ArrowRight size={20} />
        </motion.button>
      )}
    </div>
  );
};
