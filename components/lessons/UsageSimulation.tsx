import React, { useState } from "react";
import { motion } from "framer-motion";
import { Terminal, Play, Check, FileJson, Monitor, Globe } from "lucide-react";
import { MCPComponentProps } from "../../types";

type TransportType = "stdio" | "http";

export const UsageSimulation: React.FC<MCPComponentProps> = ({
  onComplete,
}) => {
  const [transportType, setTransportType] = useState<TransportType>("stdio");
  const [stdioConfigText, setStdioConfigText] = useState(`{
  "mcpServers": {

  }
}`);
  const [httpConfigText, setHttpConfigText] = useState(`{
  "mcpServers": {

  }
}`);
  const [isConfigured, setIsConfigured] = useState(false);
  const [consoleOutput, setConsoleOutput] = useState<string[]>([]);

  const stdioCorrectConfig = `{
  "mcpServers": {
    "sqlite": {
      "command": "uvx",
      "args": ["mcp-server-sqlite", "--db", "data.db"]
    }
  }
}`;

  const httpCorrectConfig = `{
  "mcpServers": {
    "remote-api": {
      "url": "https://api.example.com/mcp",
      "headers": {
        "Authorization": "Bearer <your_token>"
      }
    }
  }
}`;

  const currentConfig =
    transportType === "stdio" ? stdioConfigText : httpConfigText;
  const setCurrentConfig =
    transportType === "stdio" ? setStdioConfigText : setHttpConfigText;

  const handleAutoFill = () => {
    if (transportType === "stdio") {
      setStdioConfigText(stdioCorrectConfig);
    } else {
      setHttpConfigText(httpCorrectConfig);
    }
  };

  const handleRun = () => {
    if (transportType === "stdio") {
      if (currentConfig.includes("sqlite")) {
        setConsoleOutput([
          "> Initializing MCP Client...",
          "> Spawning local process: uvx mcp-server-sqlite",
          "> Connecting via stdio transport...",
          "> Connection established!",
          "> Discovering capabilities...",
          "> Found tool: 'read_query'",
          "> Found tool: 'list_tables'",
          "> Found tool: 'write_query'",
          "> Ready.",
        ]);
        setIsConfigured(true);
      } else {
        setConsoleOutput([
          "> Error: No server definition found.",
          "> Please configure a server in the JSON.",
        ]);
      }
    } else {
      if (currentConfig.includes("url") && currentConfig.includes("http")) {
        setConsoleOutput([
          "> Initializing MCP Client...",
          "> Connecting via Streamable HTTP transport...",
          "> POST https://api.example.com/mcp",
          "> Received Mcp-Session-Id: a1b2c3d4-e5f6-...",
          "> Session established!",
          "> Discovering capabilities...",
          "> Found tool: 'search_documents'",
          "> Found tool: 'get_user_info'",
          "> Found resource: 'user://profile'",
          "> Ready.",
        ]);
        setIsConfigured(true);
      } else {
        setConsoleOutput([
          "> Error: Invalid HTTP configuration.",
          "> Please specify 'type: http' and 'url'.",
        ]);
      }
    }
  };

  const handleTransportChange = (type: TransportType) => {
    setTransportType(type);
    setIsConfigured(false);
    setConsoleOutput([]);
  };

  return (
    <div className="flex flex-col items-center h-full p-6 space-y-4 w-full max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-slate-800">实践：配置 MCP</h2>
      <p className="text-slate-600 text-center">
        MCP 支持两种传输方式：<strong>stdio</strong>（本地进程）和{" "}
        <strong>Streamable HTTP</strong>（远程服务）。
      </p>

      {/* Transport Type Tabs */}
      <div className="flex gap-2 bg-slate-100 p-1 rounded-lg">
        <button
          onClick={() => handleTransportChange("stdio")}
          className={`px-4 py-2 rounded-md font-medium transition-all flex items-center gap-2 ${
            transportType === "stdio"
              ? "bg-white shadow text-brand-600"
              : "text-slate-600 hover:text-slate-800"
          }`}
        >
          <Monitor size={16} />
          stdio (本地)
        </button>
        <button
          onClick={() => handleTransportChange("http")}
          className={`px-4 py-2 rounded-md font-medium transition-all flex items-center gap-2 ${
            transportType === "http"
              ? "bg-white shadow text-brand-600"
              : "text-slate-600 hover:text-slate-800"
          }`}
        >
          <Globe size={16} />
          HTTP (远程)
        </button>
      </div>

      {/* Transport Description */}
      <div className="text-sm text-slate-500 text-center max-w-lg">
        {transportType === "stdio" ? (
          <p>
            <strong>stdio 传输</strong>：Host 启动一个本地子进程（如 Python/Node
            脚本），通过标准输入输出通信。 适合本地工具，如文件系统、数据库。
          </p>
        ) : (
          <p>
            <strong>Streamable HTTP 传输</strong>：Client 通过 HTTP POST
            连接远程服务器，支持 Streamable HTTP 协议。 适合云端 API、SaaS
            服务集成。
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full flex-1 min-h-[350px]">
        {/* Editor */}
        <div className="flex flex-col bg-slate-900 rounded-lg overflow-hidden shadow-xl">
          <div className="bg-slate-800 px-4 py-2 flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-300 text-sm">
              <FileJson size={16} />
              {transportType === "stdio"
                ? "claude_desktop_config.json"
                : "mcp_config.json"}
            </div>
            {!isConfigured && (
              <button
                onClick={handleAutoFill}
                className="text-xs bg-brand-600 text-white px-2 py-1 rounded hover:bg-brand-500"
              >
                自动填充
              </button>
            )}
          </div>
          <textarea
            value={currentConfig}
            onChange={(e) => setCurrentConfig(e.target.value)}
            className="flex-1 bg-slate-900 text-green-400 p-4 font-mono text-sm resize-none focus:outline-none"
            spellCheck={false}
          />
        </div>

        {/* Terminal/Output */}
        <div className="flex flex-col bg-black rounded-lg overflow-hidden shadow-xl border border-slate-800">
          <div className="bg-slate-900 px-4 py-2 flex items-center gap-2 text-slate-300 text-sm border-b border-slate-800">
            <Terminal size={16} /> Console Output
          </div>
          <div className="flex-1 p-4 font-mono text-sm text-slate-300 space-y-1 overflow-y-auto">
            {consoleOutput.length === 0 && (
              <span className="opacity-50">Waiting for configuration...</span>
            )}
            {consoleOutput.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className={
                  line.includes("Error")
                    ? "text-red-400"
                    : line.includes("Ready")
                    ? "text-green-400 font-bold"
                    : line.includes("Found")
                    ? "text-cyan-400"
                    : line.includes("POST") || line.includes("Spawning")
                    ? "text-yellow-400"
                    : ""
                }
              >
                {line}
              </motion.div>
            ))}
          </div>
          <div className="p-3 border-t border-slate-800">
            <button
              onClick={handleRun}
              disabled={isConfigured}
              className={`w-full py-2.5 rounded font-bold flex items-center justify-center gap-2 transition-colors ${
                isConfigured
                  ? "bg-green-600 text-white cursor-default"
                  : "bg-slate-700 hover:bg-slate-600 text-white"
              }`}
            >
              {isConfigured ? (
                <>
                  <Check size={20} /> Server Connected
                </>
              ) : (
                <>
                  <Play size={20} /> Restart MCP Host
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Config Format Reference */}
      <div className="w-full bg-slate-50 rounded-lg p-4 border">
        <h4 className="font-bold text-slate-700 mb-2 text-sm">配置说明</h4>
        {transportType === "stdio" ? (
          <div className="text-xs text-slate-600 space-y-1">
            <p>
              <code className="bg-slate-200 px-1 rounded">command</code> -
              启动服务器的命令（如 uvx, npx, python）
            </p>
            <p>
              <code className="bg-slate-200 px-1 rounded">args</code> -
              命令行参数数组
            </p>
            <p>
              <code className="bg-slate-200 px-1 rounded">env</code> -
              可选的环境变量
            </p>
          </div>
        ) : (
          <div className="text-xs text-slate-600 space-y-1">
            <p>
              <code className="bg-slate-200 px-1 rounded">type</code> -
              传输类型，设为 "http"
            </p>
            <p>
              <code className="bg-slate-200 px-1 rounded">url</code> - MCP
              服务器端点 URL（通常以 /mcp 结尾）
            </p>
            <p>
              <code className="bg-slate-200 px-1 rounded">headers</code> -
              可选的 HTTP 头，如 Authorization
            </p>
          </div>
        )}
      </div>

      {isConfigured && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <p className="text-green-700 font-medium mb-4">
            🎉 成功！你的 AI 现在可以
            {transportType === "stdio" ? "访问本地数据库" : "调用远程 API"}了。
          </p>
          <button
            onClick={onComplete}
            className="bg-brand-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-brand-700"
          >
            完成学习
          </button>
        </motion.div>
      )}
    </div>
  );
};
