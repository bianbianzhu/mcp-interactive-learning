import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Play, Save, Check, FileJson } from 'lucide-react';
import { MCPComponentProps } from '../../types';

export const UsageSimulation: React.FC<MCPComponentProps> = ({ onComplete }) => {
  const [configText, setConfigText] = useState(`{
  "mcpServers": {
    
  }
}`);
  const [isConfigured, setIsConfigured] = useState(false);
  const [consoleOutput, setConsoleOutput] = useState<string[]>([]);

  const correctConfig = `{
  "mcpServers": {
    "sqlite": {
      "command": "uvx",
      "args": ["mcp-server-sqlite", "--db", "data.db"]
    }
  }
}`;

  const handleAutoFill = () => {
    setConfigText(correctConfig);
  };

  const handleRun = () => {
    if (configText.includes("sqlite")) {
        setConsoleOutput([
            "> Initializing MCP Client...",
            "> Connecting to 'sqlite' server via stdio...",
            "> Connection established!",
            "> Discovering tools...",
            "> Found tool: 'read_query'",
            "> Found tool: 'list_tables'",
            "> Ready."
        ]);
        setIsConfigured(true);
    } else {
        setConsoleOutput([
            "> Error: No server definition found.",
            "> Please configure a server in the JSON."
        ]);
    }
  };

  return (
    <div className="flex flex-col items-center h-full p-6 space-y-6 w-full max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-slate-800">实践：配置 MCP</h2>
      <p className="text-slate-600 text-center">
        在大多数应用中（如 Claude Desktop），你只需要修改一个简单的 JSON 配置文件即可添加新能力。
        让我们尝试添加一个 <span className="font-mono bg-slate-200 px-1 rounded">SQLite</span> 数据库读取能力。
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full h-[400px]">
        {/* Editor */}
        <div className="flex flex-col bg-slate-900 rounded-lg overflow-hidden shadow-xl">
            <div className="bg-slate-800 px-4 py-2 flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-300 text-sm">
                    <FileJson size={16} /> config.json
                </div>
                {!isConfigured && (
                    <button onClick={handleAutoFill} className="text-xs bg-brand-600 text-white px-2 py-1 rounded hover:bg-brand-500">
                        自动填充代码
                    </button>
                )}
            </div>
            <textarea 
                value={configText}
                onChange={(e) => setConfigText(e.target.value)}
                className="flex-1 bg-slate-900 text-green-400 p-4 font-mono text-sm resize-none focus:outline-none"
                spellCheck={false}
            />
        </div>

        {/* Terminal/Output */}
        <div className="flex flex-col bg-black rounded-lg overflow-hidden shadow-xl border border-slate-800">
             <div className="bg-slate-900 px-4 py-2 flex items-center gap-2 text-slate-300 text-sm border-b border-slate-800">
                <Terminal size={16} /> Console Output
            </div>
            <div className="flex-1 p-4 font-mono text-sm text-slate-300 space-y-2 overflow-y-auto">
                {consoleOutput.length === 0 && <span className="opacity-50">Waiting for configuration...</span>}
                {consoleOutput.map((line, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className={line.includes("Error") ? "text-red-400" : line.includes("Ready") ? "text-green-400 font-bold" : ""}
                    >
                        {line}
                    </motion.div>
                ))}
            </div>
            <div className="p-4 border-t border-slate-800">
                <button 
                    onClick={handleRun}
                    disabled={isConfigured}
                    className={`w-full py-3 rounded font-bold flex items-center justify-center gap-2 transition-colors ${isConfigured ? 'bg-green-600 text-white cursor-default' : 'bg-slate-700 hover:bg-slate-600 text-white'}`}
                >
                    {isConfigured ? <><Check size={20}/> Server Connected</> : <><Play size={20}/> Restart MCP Host</>}
                </button>
            </div>
        </div>
      </div>

      {isConfigured && (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
        >
            <p className="text-green-700 font-medium mb-4">🎉 成功！你的 AI 现在可以直接查询数据库了。</p>
            <button
                onClick={onComplete}
                className="bg-brand-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-brand-700"
            >
                进入最终测验
            </button>
        </motion.div>
      )}
    </div>
  );
};