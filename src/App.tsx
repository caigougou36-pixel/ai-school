import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, 
  Search, 
  MessageSquare, 
  Settings, 
  Users, 
  ShieldCheck, 
  TrendingUp, 
  Zap, 
  AlertCircle,
  ChevronRight,
  Play,
  RefreshCw,
  UserCheck,
  Cpu,
  Mic,
  Send
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer 
} from 'recharts';
import { cn } from './lib/utils';
import { getDigitalHumanResponse } from './services/geminiService';

// --- Types ---
type Scene = 'LEAD_CLEANING' | 'QUALITY_INSPECTION' | 'SMART_MARKETING' | 'AVATAR_FORGE';

// --- Mock Data ---
const MOCK_SOCIAL_POSTS = [
  "最近想换个大点的车，二胎家庭太挤了...",
  "智能驾驶到底靠不靠谱？想买个智驾强的车。",
  "今天去看了某品牌的车，空间确实大，但内饰一般。",
  "有没有推荐的20万左右的SUV？家用为主。",
  "现在的电车续航真的能跑500公里吗？",
  "想买个车送老婆，要好看还要好开。",
  "二胎奶爸太累了，每天接送孩子，车里得舒服点。",
  "智能驾驶在高速上真的能解放双手吗？",
  "大空间、智能座舱、长续航，我的理想型。",
  "某品牌的新车发布了，外观挺硬朗的。"
];

const RADAR_DATA = [
  { subject: '破冰能力', A: 40, fullMark: 100 },
  { subject: '痛点挖掘', A: 30, fullMark: 100 },
  { subject: '竞品应对', A: 50, fullMark: 100 },
  { subject: '逼单时机', A: 20, fullMark: 100 },
  { subject: '情绪稳定性', A: 85, fullMark: 100 },
];

const VIP_CUSTOMERS = [
  { id: 1, name: '越野老炮', tag: '越野', risk: 'low', value: 'high' },
  { id: 2, name: '二胎妈妈', tag: '家庭', risk: 'high', value: 'high' },
  { id: 3, name: '科技极客', tag: '智驾', risk: 'medium', value: 'medium' },
];

// --- Components ---

const HUDCorners = () => (
  <>
    <div className="hud-corner hud-corner-tl" />
    <div className="hud-corner hud-corner-tr" />
    <div className="hud-corner hud-corner-bl" />
    <div className="hud-corner hud-corner-br" />
  </>
);

const SystemStatusSidebar = () => {
  const [metrics, setMetrics] = useState({
    cpu: 45,
    mem: 62,
    ai: 88,
    temp: 42
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        cpu: Math.min(100, Math.max(0, prev.cpu + (Math.random() * 10 - 5))),
        mem: Math.min(100, Math.max(0, prev.mem + (Math.random() * 4 - 2))),
        ai: Math.min(100, Math.max(0, prev.ai + (Math.random() * 6 - 3))),
        temp: Math.min(100, Math.max(0, prev.temp + (Math.random() * 2 - 1))),
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <aside className="w-64 border-r border-dashboard-border bg-dashboard-card/30 backdrop-blur-md p-4 flex flex-col gap-6 z-20">
      <div className="space-y-4">
        <h3 className="text-[10px] font-mono text-dashboard-accent uppercase tracking-[0.2em] flex items-center gap-2">
          <Cpu className="w-3 h-3" /> System_Resources
        </h3>
        <div className="space-y-3">
          {[
            { label: 'AI_CORE_LOAD', val: metrics.ai, color: 'bg-dashboard-accent' },
            { label: 'NEURAL_PROCESS', val: metrics.cpu, color: 'bg-dashboard-success' },
            { label: 'DATA_BUFFER', val: metrics.mem, color: 'bg-dashboard-warning' },
            { label: 'THERMAL_LVL', val: metrics.temp, color: 'bg-dashboard-danger' },
          ].map((m) => (
            <div key={m.label} className="space-y-1">
              <div className="flex justify-between text-[9px] font-mono text-gray-500">
                <span>{m.label}</span>
                <span>{Math.round(m.val)}%</span>
              </div>
              <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  animate={{ width: `${m.val}%` }}
                  className={cn("h-full shadow-[0_0_8px_currentColor]", m.color)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[10px] font-mono text-dashboard-accent uppercase tracking-[0.2em] flex items-center gap-2">
          <Users className="w-3 h-3" /> Active_Agents
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {['CLEANER_01', 'INSPECT_04', 'MARKET_02', 'FORGE_09'].map((agent) => (
            <div key={agent} className="bg-white/5 border border-white/10 p-2 rounded flex flex-col gap-1">
              <span className="text-[8px] font-mono text-gray-500">{agent}</span>
              <span className="text-[10px] font-bold text-dashboard-success flex items-center gap-1">
                <div className="w-1 h-1 bg-dashboard-success rounded-full animate-pulse" />
                ACTIVE
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto pt-4 border-t border-dashboard-border/30">
        <div className="glass-panel p-3 rounded-lg flex flex-col gap-2">
          <div className="text-[9px] font-mono text-gray-500">GLOBAL_SECURITY_STATUS</div>
          <div className="flex items-center gap-2 text-dashboard-success">
            <ShieldCheck className="w-4 h-4" />
            <span className="text-xs font-bold tracking-widest">ENCRYPTED</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

const IntelligenceFeedSidebar = () => {
  const [logs, setLogs] = useState([
    { id: 1, type: 'INFO', msg: 'Neural network initialized.', time: '07:26:12' },
    { id: 2, type: 'WARN', msg: 'Lead quality variance detected.', time: '07:26:15' },
    { id: 3, type: 'SUCCESS', msg: 'Persona injection complete.', time: '07:26:18' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const types = ['INFO', 'WARN', 'SUCCESS', 'CRIT'];
      const msgs = [
        'Incoming social lead detected.',
        'Analyzing sentiment patterns...',
        'Marketing strategy dispatched.',
        'Quality report generated.',
        'Database sync successful.',
        'High-potential lead identified.'
      ];
      const newLog = {
        id: Date.now(),
        type: types[Math.floor(Math.random() * types.length)],
        msg: msgs[Math.floor(Math.random() * msgs.length)],
        time: new Date().toLocaleTimeString([], { hour12: false })
      };
      setLogs(prev => [newLog, ...prev].slice(0, 10));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <aside className="w-72 border-l border-dashboard-border bg-dashboard-card/30 backdrop-blur-md p-4 flex flex-col gap-6 z-20">
      <div className="space-y-4 flex-1 overflow-hidden flex flex-col">
        <h3 className="text-[10px] font-mono text-dashboard-accent uppercase tracking-[0.2em] flex items-center gap-2">
          <TrendingUp className="w-3 h-3" /> Live_Intelligence
        </h3>
        <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-hide">
          <AnimatePresence initial={false}>
            {logs.map((log) => (
              <motion.div 
                key={log.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white/5 border-l-2 border-white/10 p-2 rounded-r flex flex-col gap-1"
                style={{ borderLeftColor: log.type === 'CRIT' ? '#ff3366' : log.type === 'WARN' ? '#f59e0b' : log.type === 'SUCCESS' ? '#10b981' : '#00f2ff' }}
              >
                <div className="flex justify-between text-[8px] font-mono">
                  <span className={cn(
                    log.type === 'CRIT' ? 'text-dashboard-danger' : 
                    log.type === 'WARN' ? 'text-dashboard-warning' : 
                    log.type === 'SUCCESS' ? 'text-dashboard-success' : 
                    'text-dashboard-accent'
                  )}>[{log.type}]</span>
                  <span className="text-gray-600">{log.time}</span>
                </div>
                <p className="text-[10px] text-gray-400 leading-tight">{log.msg}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[10px] font-mono text-dashboard-accent uppercase tracking-[0.2em] flex items-center gap-2">
          <LayoutDashboard className="w-3 h-3" /> Global_KPIs
        </h3>
        <div className="space-y-2">
          {[
            { label: 'CONV_RATE', val: '12.4%', trend: '+2.1%' },
            { label: 'LEAD_QUAL', val: '88.2', trend: '+0.5' },
            { label: 'ROI_EST', val: '4.2x', trend: '+0.1x' },
          ].map((kpi) => (
            <div key={kpi.label} className="flex justify-between items-center bg-white/5 p-2 rounded border border-white/10">
              <span className="text-[9px] font-mono text-gray-500">{kpi.label}</span>
              <div className="text-right">
                <div className="text-xs font-bold text-white">{kpi.val}</div>
                <div className="text-[8px] text-dashboard-success">{kpi.trend}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

const TacticalNavbar = ({ currentScene, setScene }: { currentScene: Scene, setScene: (s: Scene) => void }) => {
  const navItems = [
    { id: 'LEAD_CLEANING', label: '找客户', icon: Search, code: 'LEAD_CLN' },
    { id: 'QUALITY_INSPECTION', label: '聊客户', icon: ShieldCheck, code: 'QUAL_INS' },
    { id: 'SMART_MARKETING', label: '管门店', icon: TrendingUp, code: 'SMART_MKT' },
    { id: 'AVATAR_FORGE', label: '留客户', icon: Cpu, code: 'AVTR_FRG' },
  ];

  return (
    <div className="h-16 border-t border-dashboard-border bg-dashboard-card/80 backdrop-blur-xl flex items-center px-6 gap-8 z-50">
      <div className="flex items-center gap-4 mr-8">
        <div className="w-8 h-8 bg-dashboard-accent rounded flex items-center justify-center shadow-[0_0_15px_rgba(0,242,255,0.4)]">
          <Zap className="text-black w-5 h-5" />
        </div>
        <div className="hidden lg:block">
          <div className="text-xs font-bold tracking-tighter text-glow">AISHOW_TACTICAL</div>
          <div className="text-[8px] font-mono text-gray-500 uppercase">Strategic_Command_v1.0</div>
        </div>
      </div>

      <div className="flex-1 flex gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentScene === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setScene(item.id as Scene)}
              className={cn(
                "flex-1 max-w-[180px] h-10 rounded-lg flex items-center px-4 gap-3 transition-all relative group overflow-hidden border",
                isActive 
                  ? "bg-dashboard-accent/20 border-dashboard-accent text-dashboard-accent shadow-[inset_0_0_10px_rgba(0,242,255,0.1)]" 
                  : "bg-white/5 border-white/10 text-gray-500 hover:bg-white/10 hover:text-gray-300"
              )}
            >
              <Icon className={cn("w-4 h-4", isActive && "animate-pulse")} />
              <div className="flex flex-col items-start">
                <span className="text-[10px] font-bold leading-none">{item.label}</span>
                <span className="text-[8px] font-mono opacity-50 leading-none mt-1">{item.code}</span>
              </div>
              {isActive && (
                <motion.div 
                  layoutId="active-nav-indicator"
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-dashboard-accent"
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-6 ml-8">
        <div className="text-right">
          <div className="text-[10px] font-mono text-dashboard-accent">BEIJING_HQ</div>
          <div className="text-[10px] font-mono text-gray-500">{new Date().toLocaleTimeString()}</div>
        </div>
        <button className="p-2 bg-white/5 rounded-lg border border-white/10 text-gray-500 hover:text-white transition-colors">
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

// --- Scene 1: Lead Cleaning ---
const LeadCleaning = () => {
  const [isCleaning, setIsCleaning] = useState(false);
  const [cleaned, setCleaned] = useState(false);
  const [posts, setPosts] = useState(MOCK_SOCIAL_POSTS);
  const [showPersona, setShowPersona] = useState(false);

  const handleClean = () => {
    setIsCleaning(true);
    setTimeout(() => {
      setIsCleaning(false);
      setCleaned(true);
    }, 3000);
  };

  return (
    <div className="flex h-full gap-6 p-8">
      {/* Page A: The Data Washer */}
      <div className="flex-1 glass-panel rounded-2xl overflow-hidden flex flex-col relative group">
        <HUDCorners />
        <div className="p-4 border-b border-dashboard-border flex justify-between items-center bg-white/5">
          <h2 className="text-sm font-mono text-dashboard-accent uppercase tracking-widest flex items-center gap-2 text-glow">
            <RefreshCw className="w-4 h-4" /> The Data Washer / 舆情清洗大屏
          </h2>
          <button 
            onClick={handleClean}
            disabled={isCleaning || cleaned}
            className="px-4 py-2 bg-dashboard-accent hover:bg-dashboard-accent/80 disabled:opacity-50 text-black rounded-lg text-xs font-bold flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(0,242,255,0.3)]"
          >
            {isCleaning ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
            {isCleaning ? 'AI 清洗中...' : cleaned ? '清洗完成' : 'AI 清洗'}
          </button>
        </div>

        <div className="flex-1 overflow-hidden relative p-4 font-mono text-xs">
          <div className="absolute inset-0 tech-grid pointer-events-none" />
          
          {isCleaning && <div className="scanline animate-scan" />}

          <div className="space-y-2">
            {posts.map((post, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  "p-3 rounded border transition-colors",
                  !cleaned ? "bg-white/5 border-white/10 text-gray-400" : 
                  i % 3 === 0 ? "bg-dashboard-danger/10 border-dashboard-danger/30 text-dashboard-danger/80" :
                  i % 3 === 1 ? "bg-dashboard-warning/10 border-dashboard-warning/30 text-dashboard-warning/80" :
                  "bg-dashboard-success/10 border-dashboard-success/30 text-dashboard-success font-bold shadow-[0_0_10px_rgba(16,185,129,0.2)]"
                )}
              >
                <div className="flex justify-between mb-1">
                  <span className="opacity-50">#SOURCE_00{i}</span>
                  {cleaned && (
                    <span className="text-[10px] uppercase">
                      {i % 3 === 0 ? '无效信息' : i % 3 === 1 ? '常态线索' : '高潜金矿'}
                    </span>
                  )}
                </div>
                {post}
              </motion.div>
            ))}
          </div>

          {cleaned && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute bottom-8 right-8"
            >
              <button 
                onClick={() => setShowPersona(true)}
                className="px-6 py-3 bg-dashboard-success text-black font-bold rounded-full shadow-lg flex items-center gap-2 hover:scale-105 transition-transform"
              >
                查看高潜画像 <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}
        </div>
      </div>

      {/* Page B: AI Persona Card */}
      <AnimatePresence>
        {showPersona && (
          <motion.div 
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.95 }}
            className="w-96 glass-panel-accent rounded-2xl p-6 flex flex-col gap-6 relative overflow-hidden animate-float"
          >
            <HUDCorners />
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <UserCheck className="w-24 h-24" />
            </div>

            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-dashboard-accent text-glow">AI 客户画像卡</h3>
              <button onClick={() => setShowPersona(false)} className="text-gray-500 hover:text-white transition-colors">✕</button>
            </div>

            <div className="space-y-4">
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <div className="text-[10px] text-gray-500 uppercase mb-1">拟人化代号</div>
                <div className="text-lg font-bold">疲惫的二胎奶爸</div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <div className="text-[10px] text-gray-500 uppercase mb-1">置信度</div>
                  <div className="text-lg font-bold text-dashboard-success">95%</div>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <div className="text-[10px] text-gray-500 uppercase mb-1">情绪状态</div>
                  <div className="text-lg font-bold">焦虑 / 期待</div>
                </div>
              </div>

              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <div className="text-[10px] text-gray-500 uppercase mb-1">核心痛点</div>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="px-2 py-1 bg-dashboard-accent/20 text-dashboard-accent text-[10px] rounded border border-dashboard-accent/30">智能驾驶</span>
                  <span className="px-2 py-1 bg-dashboard-accent/20 text-dashboard-accent text-[10px] rounded border border-dashboard-accent/30">大空间</span>
                  <span className="px-2 py-1 bg-dashboard-accent/20 text-dashboard-accent text-[10px] rounded border border-dashboard-accent/30">静谧性</span>
                </div>
              </div>

              <div className="bg-dashboard-accent/10 p-4 rounded-xl border border-dashboard-accent/30">
                <div className="text-[10px] text-dashboard-accent uppercase mb-1">推荐车型匹配度</div>
                <div className="flex items-end gap-2">
                  <div className="text-2xl font-bold">旗舰 SUV - L9</div>
                  <div className="text-sm text-dashboard-accent mb-1">98%</div>
                </div>
              </div>
            </div>

            <div className="mt-auto text-[10px] font-mono text-gray-600">
              AI_ANALYSIS_COMPLETED: SUCCESS
              <br />
              TIMESTAMP: {new Date().toISOString()}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Scene 3: Quality Inspection ---
const QualityInspection = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [report, setReport] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setReport(true);
    }, 2000);
  };

  return (
    <div className="h-full p-8 flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold flex items-center gap-3 text-glow">
          <ShieldCheck className="text-dashboard-accent w-8 h-8" />
          AI 语音质检战报大屏 / The Inquisitor
        </h2>
        <button 
          onClick={handleGenerate}
          disabled={isGenerating}
          className="px-6 py-3 bg-dashboard-accent hover:bg-dashboard-accent/80 text-black rounded-xl font-bold flex items-center gap-2 shadow-[0_0_20px_rgba(0,242,255,0.3)] transition-all"
        >
          {isGenerating ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5" />}
          生成报告
        </button>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-6 min-h-0">
        {/* Radar Chart Section */}
        <div className="col-span-7 glass-panel rounded-2xl p-8 flex flex-col items-center justify-center relative">
          <HUDCorners />
          <div className="absolute top-4 left-4 text-[10px] font-mono text-gray-500">MULTI_DIMENSIONAL_ANALYSIS_V2.0</div>
          
          <div className="w-full h-full max-h-[500px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={report ? [
                { subject: '破冰能力', A: 85, fullMark: 100 },
                { subject: '痛点挖掘', A: 90, fullMark: 100 },
                { subject: '竞品应对', A: 75, fullMark: 100 },
                { subject: '逼单时机', A: 40, fullMark: 100 },
                { subject: '情绪稳定性', A: 95, fullMark: 100 },
              ] : RADAR_DATA}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Sales Performance"
                  dataKey="A"
                  stroke="#00f2ff"
                  fill="#00f2ff"
                  fillOpacity={0.3}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Report Details Section */}
        <div className="col-span-5 flex flex-col gap-6">
          <AnimatePresence mode="wait">
            {!report ? (
              <motion.div 
                key="waiting"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 glass-panel border-dashed rounded-2xl flex flex-col items-center justify-center text-gray-500 gap-4"
              >
                <HUDCorners />
                <div className="w-16 h-16 rounded-full border-4 border-white/5 border-t-dashboard-accent animate-spin" />
                <p className="font-mono text-sm uppercase tracking-widest">等待实战推销数据输入...</p>
              </motion.div>
            ) : (
              <motion.div 
                key="report"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex-1 flex flex-col gap-6"
              >
                {/* Score Card */}
                <div className="glass-panel border-dashboard-danger/30 rounded-2xl p-6 relative overflow-hidden">
                  <HUDCorners />
                  <div className="absolute top-0 right-0 w-32 h-32 bg-dashboard-danger/5 rounded-full -mr-16 -mt-16" />
                  <div className="text-sm text-gray-400 uppercase font-mono mb-2">综合得分</div>
                  <div className="flex items-baseline gap-4">
                    <span className="text-7xl font-bold text-dashboard-danger text-glow-danger">55</span>
                    <span className="text-dashboard-danger font-bold bg-dashboard-danger/10 px-3 py-1 rounded-full text-xs">流失风险极高</span>
                  </div>
                </div>

                {/* Deductions */}
                <div className="glass-panel rounded-2xl p-6 flex-1">
                  <HUDCorners />
                  <h4 className="text-sm font-bold text-gray-400 uppercase mb-4 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-dashboard-danger" /> AI 扣分项列表
                  </h4>
                  <ul className="space-y-3">
                    {[
                      "未触发【女王副驾】卖点 - 关键决策人关注点缺失",
                      "逼单动作缺失 - 客户购买欲望高点未进行转化",
                      "竞品对比过于生硬 - 缺乏情感共鸣"
                    ].map((item, i) => (
                      <li key={i} className="text-sm bg-white/5 p-3 rounded-lg border-l-2 border-dashboard-danger">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Suggestions */}
                <div className="glass-panel-accent rounded-2xl p-6">
                  <HUDCorners />
                  <h4 className="text-sm font-bold text-dashboard-accent uppercase mb-4 flex items-center gap-2">
                    <Zap className="w-4 h-4" /> AI 赋能建议 (SOP)
                  </h4>
                  <div className="p-4 bg-black/40 rounded-xl border border-dashboard-accent/20 italic text-sm text-gray-300">
                    “哥，车是您开，但舒不舒服得嫂子说了算... 咱这女王副驾带按摩和加热，嫂子坐着舒服，您买着也顺心不是？”
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

// --- Scene 4: Smart Marketing ---
const SmartMarketing = () => {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [isDispatched, setIsDispatched] = useState(false);

  const handleDispatch = () => {
    setIsDispatched(true);
    setTimeout(() => setIsDispatched(false), 3000);
  };

  return (
    <div className="h-full p-8 flex flex-col gap-8">
      {/* Header Alert */}
      <div className="bg-dashboard-danger/20 border border-dashboard-danger/50 rounded-2xl p-4 flex items-center gap-4 animate-pulse shadow-[0_0_20px_rgba(255,51,102,0.1)]">
        <div className="w-12 h-12 bg-dashboard-danger rounded-full flex items-center justify-center shadow-lg shadow-dashboard-danger/40">
          <AlertCircle className="text-white w-6 h-6" />
        </div>
        <div>
          <h3 className="text-dashboard-danger font-bold uppercase tracking-widest text-glow-danger">流失预警 / Churn Alert</h3>
          <p className="text-sm text-dashboard-danger/80">检测到 12 名高价值客户已超过 30 天未到店，预计流失概率 85%</p>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-8">
        {/* VIP Cards */}
        <div className="col-span-4 space-y-4">
          <h4 className="text-sm font-mono text-gray-500 uppercase tracking-widest">高价值 VIP 客户</h4>
          {VIP_CUSTOMERS.map((customer) => (
            <div key={customer.id} className="glass-panel p-4 rounded-2xl flex items-center gap-4 hover:border-dashboard-accent/50 transition-all cursor-pointer group hover:translate-x-2">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-dashboard-accent/20 transition-colors">
                <Users className="w-6 h-6 text-gray-400 group-hover:text-dashboard-accent" />
              </div>
              <div className="flex-1">
                <div className="font-bold group-hover:text-dashboard-accent transition-colors">{customer.name}</div>
                <div className="text-xs text-gray-500">标签: {customer.tag}</div>
              </div>
              <div className={cn(
                "px-2 py-1 rounded text-[10px] font-bold uppercase",
                customer.risk === 'high' ? "bg-dashboard-danger/20 text-dashboard-danger" : "bg-dashboard-warning/20 text-dashboard-warning"
              )}>
                {customer.risk} RISK
              </div>
            </div>
          ))}
        </div>

        {/* Control Panel */}
        <div className="col-span-8 glass-panel rounded-2xl p-8 flex flex-col gap-8 relative overflow-hidden">
          <HUDCorners />
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <TrendingUp className="w-64 h-64" />
          </div>

          <h4 className="text-xl font-bold flex items-center gap-3 text-glow">
            <Zap className="text-dashboard-accent" /> CDP 智能营销调度台
          </h4>

          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <label className="text-xs font-mono text-gray-500 uppercase tracking-widest">选择目标客群标签</label>
              <select 
                onChange={(e) => setSelectedTag(e.target.value)}
                className="w-full bg-white/5 border border-dashboard-border rounded-xl p-4 text-sm focus:outline-none focus:border-dashboard-accent transition-colors"
              >
                <option value="">请选择标签...</option>
                <option value="offroad">越野老炮</option>
                <option value="family">二胎妈妈</option>
                <option value="tech">科技极客</option>
              </select>
            </div>

            <div className="space-y-4">
              <label className="text-xs font-mono text-gray-500 uppercase tracking-widest">配置营销策略</label>
              <select className="w-full bg-white/5 border border-dashboard-border rounded-xl p-4 text-sm focus:outline-none focus:border-dashboard-accent transition-colors">
                <option value="">请选择策略...</option>
                <option value="service">0元检测 + 8折保养券</option>
                <option value="clean">免费全车除甲醛服务</option>
                <option value="gift">进店即送定制越野户外包</option>
              </select>
            </div>
          </div>

          <div className="mt-auto flex justify-between items-end">
            <div className="space-y-2">
              <div className="text-[10px] font-mono text-gray-500">MARKETING_BUDGET_ESTIMATION</div>
              <div className="text-2xl font-bold text-dashboard-accent text-glow">¥ 4,500 <span className="text-xs font-normal text-gray-500">/ 预计唤醒 8 人</span></div>
            </div>
            <button 
              onClick={handleDispatch}
              className="px-8 py-4 bg-dashboard-accent hover:bg-dashboard-accent/80 text-black rounded-2xl font-bold flex items-center gap-2 shadow-[0_0_20px_rgba(0,242,255,0.3)] transition-all"
            >
              <Send className="w-5 h-5" /> 一键下发策略
            </button>
          </div>

          {isDispatched && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 bg-dashboard-accent/90 backdrop-blur-md flex flex-col items-center justify-center z-10"
            >
              <Zap className="w-16 h-16 text-black mb-4 animate-bounce" />
              <h3 className="text-2xl font-bold text-black">策略已成功下发！</h3>
              <p className="text-black/80 mt-2">精准营销已启动，正在唤醒沉睡客户...</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Scene 5: Avatar Forge ---
const AvatarForge = () => {
  const [config, setConfig] = useState({
    persona: '专业、亲和、懂车的金牌顾问',
    sellingPoints: '智能驾驶、大空间、女王副驾',
    interception: '强调自研芯片与竞品的代差',
    bottomLine: '降价绝不超过5000元，可额外赠送2次保养'
  });
  const [isInjecting, setIsInjecting] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [chat, setChat] = useState<{ role: 'user' | 'ai', text: string }[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat]);

  const handleInject = () => {
    setIsInjecting(true);
    setTimeout(() => {
      setIsInjecting(false);
      setIsReady(true);
      setChat([{ role: 'ai', text: '灵魂注入成功！我是您的数字销冠。老板，有什么刁钻客户尽管放马过来。' }]);
    }, 3000);
  };

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    
    const userMsg = input;
    setInput('');
    setChat(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    const response = await getDigitalHumanResponse(userMsg, config);
    
    setChat(prev => [...prev, { role: 'ai', text: response }]);
    setIsTyping(false);
  };

  return (
    <div className="h-full p-8 flex gap-8">
      {/* Left: Blueprint Card */}
      <div className="w-1/2 glass-panel rounded-2xl p-8 flex flex-col gap-6 relative">
        <HUDCorners />
        <h4 className="text-xl font-bold flex items-center gap-3 text-glow">
          <Settings className="text-dashboard-accent" /> AI 销冠 Prompt 配置蓝图
        </h4>

        <div className="space-y-4 flex-1">
          <div className="space-y-2">
            <label className="text-xs font-mono text-gray-500 uppercase tracking-widest">人设配置 (Persona)</label>
            <textarea 
              value={config.persona}
              onChange={(e) => setConfig({...config, persona: e.target.value})}
              className="w-full bg-white/5 border border-dashboard-border rounded-xl p-3 text-sm h-20 focus:outline-none focus:border-dashboard-accent resize-none transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-mono text-gray-500 uppercase tracking-widest">核心卖点 (Selling Points)</label>
            <textarea 
              value={config.sellingPoints}
              onChange={(e) => setConfig({...config, sellingPoints: e.target.value})}
              className="w-full bg-white/5 border border-dashboard-border rounded-xl p-3 text-sm h-20 focus:outline-none focus:border-dashboard-accent resize-none transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-mono text-gray-500 uppercase tracking-widest">竞品拦截 (Interception)</label>
            <textarea 
              value={config.interception}
              onChange={(e) => setConfig({...config, interception: e.target.value})}
              className="w-full bg-white/5 border border-dashboard-border rounded-xl p-3 text-sm h-20 focus:outline-none focus:border-dashboard-accent resize-none transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-mono text-gray-500 uppercase tracking-widest">老板底线 (Bottom Line)</label>
            <textarea 
              value={config.bottomLine}
              onChange={(e) => setConfig({...config, bottomLine: e.target.value})}
              className="w-full bg-white/5 border border-dashboard-border rounded-xl p-3 text-sm h-20 focus:outline-none focus:border-dashboard-accent resize-none transition-colors"
            />
          </div>
        </div>

        <button 
          onClick={handleInject}
          disabled={isInjecting}
          className="w-full py-4 bg-dashboard-accent hover:bg-dashboard-accent/80 text-black rounded-2xl font-bold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,242,255,0.3)] transition-all"
        >
          {isInjecting ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5" />}
          注入灵魂
        </button>
      </div>

      {/* Right: Avatar & Chat */}
      <div className="w-1/2 glass-panel rounded-2xl flex flex-col relative overflow-hidden">
        <HUDCorners />
        <div className="absolute inset-0 tech-grid opacity-20 pointer-events-none" />
        
        {/* Avatar Area */}
        <div className="h-64 border-b border-dashboard-border flex items-center justify-center relative bg-gradient-to-b from-dashboard-accent/10 to-transparent">
          <div className="relative">
            <div className="w-32 h-32 rounded-full border-4 border-dashboard-accent/30 overflow-hidden relative z-10 shadow-[0_0_30px_rgba(0,242,255,0.2)]">
              <img 
                src="https://picsum.photos/seed/avatar/200/200" 
                alt="Digital Sales" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Sound Wave Animation */}
            {isTyping && (
              <div className="absolute -inset-4 flex items-center justify-center">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.5 }}
                    className="absolute inset-0 border-2 border-dashboard-accent rounded-full"
                  />
                ))}
              </div>
            )}
          </div>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
            <div className={cn("w-2 h-2 rounded-full shadow-[0_0_8px_currentColor]", isReady ? "bg-dashboard-success animate-pulse" : "bg-gray-600")} />
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
              {isReady ? 'System_Online' : 'System_Standby'}
            </span>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 font-sans relative">
          {chat.map((msg, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "max-w-[80%] p-4 rounded-2xl text-sm shadow-sm",
                msg.role === 'ai' 
                  ? "bg-white/5 border border-white/10 self-start rounded-tl-none backdrop-blur-sm" 
                  : "bg-dashboard-accent text-black font-medium self-end rounded-tr-none ml-auto shadow-[0_0_15px_rgba(0,242,255,0.2)]"
              )}
            >
              {msg.text}
            </motion.div>
          ))}
          {isTyping && (
            <div className="flex gap-1 p-2">
              <div className="w-1.5 h-1.5 bg-dashboard-accent rounded-full animate-bounce shadow-[0_0_5px_currentColor]" />
              <div className="w-1.5 h-1.5 bg-dashboard-accent rounded-full animate-bounce [animation-delay:0.2s] shadow-[0_0_5px_currentColor]" />
              <div className="w-1.5 h-1.5 bg-dashboard-accent rounded-full animate-bounce [animation-delay:0.4s] shadow-[0_0_5px_currentColor]" />
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-dashboard-border bg-white/5 backdrop-blur-md">
          <div className="relative">
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              disabled={!isReady || isTyping}
              placeholder={isReady ? "扮演刁钻客户向数字人发难..." : "请先注入灵魂..."}
              className="w-full bg-white/5 border border-dashboard-border rounded-xl py-4 pl-4 pr-12 text-sm focus:outline-none focus:border-dashboard-accent disabled:opacity-50 transition-colors"
            />
            <button 
              onClick={handleSend}
              disabled={!isReady || isTyping || !input.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-dashboard-accent hover:text-white transition-colors disabled:opacity-50"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---
export default function App() {
  const [scene, setScene] = useState<Scene>('LEAD_CLEANING');

  return (
    <div className="h-screen flex flex-col relative overflow-hidden bg-black text-white font-sans">
      <div className="noise" />
      <div className="scanline-overlay" />
      
      {/* Top Header / Status Bar */}
      <header className="h-10 border-b border-dashboard-border bg-dashboard-card/50 backdrop-blur-md flex items-center justify-between px-6 z-50">
        <div className="flex items-center gap-6">
          <div className="text-[10px] font-mono text-dashboard-accent flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-dashboard-accent rounded-full animate-pulse" />
            STRATEGIC_INTEL_STATION_04
          </div>
          <div className="text-[9px] font-mono text-gray-600 uppercase tracking-widest">
            Lat: 39.9042° N | Long: 116.4074° E
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-[10px] font-mono text-gray-500">
            SEC_LEVEL: <span className="text-dashboard-danger">ALPHA</span>
          </div>
          <div className="w-px h-3 bg-dashboard-border" />
          <div className="text-[10px] font-mono text-gray-500">
            UPTIME: 142:12:04
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: System Status */}
        <SystemStatusSidebar />

        {/* Center Display: Tactical Operation Center */}
        <main className="flex-1 overflow-hidden relative flex flex-col">
          {/* Background Elements */}
          <div className="absolute inset-0 tech-grid pointer-events-none opacity-40" />
          
          <div className="flex-1 relative min-h-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={scene}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="h-full"
              >
                {scene === 'LEAD_CLEANING' && <LeadCleaning />}
                {scene === 'QUALITY_INSPECTION' && <QualityInspection />}
                {scene === 'SMART_MARKETING' && <SmartMarketing />}
                {scene === 'AVATAR_FORGE' && <AvatarForge />}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

        {/* Right Sidebar: Intelligence Feed */}
        <IntelligenceFeedSidebar />
      </div>

      {/* Bottom Tactical Navbar */}
      <TacticalNavbar currentScene={scene} setScene={setScene} />
    </div>
  );
}
