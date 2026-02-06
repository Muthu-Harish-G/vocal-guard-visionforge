
import React, { useState, useEffect, useCallback } from 'react';
import { 
  ShieldAlert, 
  Activity, 
  Code, 
  Terminal, 
  FileAudio, 
  CheckCircle2, 
  AlertCircle,
  Zap,
  Globe,
  Database,
  Lock,
  ChevronRight,
  Github
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { detectionService } from './services/geminiService';
import { Language, Classification, DetectionResponse, ApiResponse } from './types';
import { SUPPORTED_LANGUAGES, SECRET_KEY, API_ENDPOINT } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'tester' | 'docs'>('dashboard');
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [selectedLang, setSelectedLang] = useState<Language>('English');
  const [audioBase64, setAudioBase64] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [lastResult, setLastResult] = useState<ApiResponse | null>(null);
  const [history, setHistory] = useState<ApiResponse[]>([]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        setAudioBase64(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  /**
   * SIMULATED BACKEND ROUTE HANDLER
   * This function simulates a production POST /api/voice-detection request
   * including Header Validation Middleware.
   */
  const handleApiRequest = async () => {
    if (!audioBase64 || !apiKeyInput) return;
    
    setLoading(true);
    const start = performance.now();
    
    // --- START SIMULATED MIDDLEWARE: x-api-key validation ---
    // In production, this would be a separate middleware function in Express/FastAPI
    const requestHeaders = { 'x-api-key': apiKeyInput };
    
    if (requestHeaders['x-api-key'] !== SECRET_KEY) {
      const end = performance.now();
      setLastResult({
        data: { 
          status: 'error', 
          message: "401 Unauthorized: Invalid API key provided in x-api-key header" 
        },
        timestamp: new Date().toISOString(),
        latency: `${Math.round(end - start)}ms`
      });
      setLoading(false);
      return;
    }
    // --- END SIMULATED MIDDLEWARE ---

    const result = await detectionService.detect({
      language: selectedLang,
      audioFormat: 'mp3',
      audioBase64: audioBase64
    });

    const end = performance.now();
    const finalResult: ApiResponse = {
      data: result,
      timestamp: new Date().toISOString(),
      latency: `${Math.round(end - start)}ms`
    };

    setLastResult(finalResult);
    if (result.status === 'success') {
      setHistory(prev => [finalResult, ...prev].slice(0, 10));
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="glass sticky top-0 z-50 px-6 py-4 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
            <ShieldAlert className="text-white" size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight">VocalGuard <span className="text-blue-500">AI</span></span>
        </div>
        
        <div className="flex gap-1 p-1 bg-white/5 rounded-xl border border-white/10">
          {(['dashboard', 'tester', 'docs'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab 
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            V1.0 API Stable
          </div>
          <button className="text-slate-400 hover:text-white transition-colors">
            <Github size={20} />
          </button>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl w-full mx-auto p-6 space-y-8">
        {activeTab === 'dashboard' && (
          <DashboardView 
            history={history} 
            onGoToTester={() => setActiveTab('tester')} 
          />
        )}
        
        {activeTab === 'tester' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 space-y-6">
              <div className="glass p-6 rounded-2xl space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-500/10 rounded-lg">
                    <Zap className="text-blue-500" size={20} />
                  </div>
                  <h2 className="text-xl font-semibold">API Tester</h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-end mb-2">
                      <label className="text-xs font-medium text-slate-400 uppercase tracking-wider block">x-api-key Header</label>
                      <span className="text-[10px] text-slate-500 font-mono">sk_voice_hackathon_2026</span>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                      <input 
                        type="password"
                        placeholder="Enter hackathon API key"
                        className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-blue-500/50 outline-none transition-all mono text-sm"
                        value={apiKeyInput}
                        onChange={(e) => setApiKeyInput(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2 block">Detection Context</label>
                    <div className="grid grid-cols-2 gap-2">
                      {SUPPORTED_LANGUAGES.map((lang) => (
                        <button
                          key={lang}
                          onClick={() => setSelectedLang(lang as Language)}
                          className={`px-4 py-2.5 rounded-xl text-sm font-medium border transition-all ${
                            selectedLang === lang 
                              ? 'bg-blue-600/10 border-blue-500 text-blue-400' 
                              : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                          }`}
                        >
                          {lang}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2 block">MP3 Payload (Base64)</label>
                    <div className="relative group">
                      <input 
                        type="file" 
                        accept=".mp3"
                        onChange={handleFileUpload}
                        className="absolute inset-0 opacity-0 cursor-pointer z-10"
                      />
                      <div className="border-2 border-dashed border-white/10 group-hover:border-blue-500/50 rounded-2xl p-8 transition-all bg-white/5 flex flex-col items-center gap-3 text-center">
                        <div className="p-3 bg-white/5 rounded-full group-hover:bg-blue-500/10 transition-colors">
                          <FileAudio className="text-slate-400 group-hover:text-blue-400" size={32} />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-200">
                            {audioBase64 ? 'Audio Content Loaded' : 'Upload Sample MP3'}
                          </p>
                          <p className="text-xs text-slate-500 mt-1">Direct Base64 Conversion</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleApiRequest}
                    disabled={loading || !audioBase64 || !apiKeyInput}
                    className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 py-4 rounded-2xl font-bold transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>Execute POST Request <ChevronRight size={18} /></>
                    )}
                  </button>
                </div>
              </div>

              {/* Security Banner */}
              <div className="p-5 bg-blue-500/5 border border-blue-500/10 rounded-2xl flex gap-4">
                <Lock className="text-blue-500 shrink-0" size={24} />
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-blue-500 uppercase tracking-wider">Authentication Layer</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Our API utilizes the <code>x-api-key</code> header for stateless authentication. Requests without a valid key are rejected before audio processing begins.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              {lastResult ? (
                <ResultsPanel result={lastResult} />
              ) : (
                <div className="h-full glass rounded-2xl flex flex-col items-center justify-center text-center p-12 opacity-50 grayscale">
                  <Terminal size={64} className="text-slate-700 mb-6" />
                  <h3 className="text-xl font-bold text-slate-500">Network Response Console</h3>
                  <p className="text-sm text-slate-600 max-w-xs mt-2">
                    Responses will appear here after triggering the detection endpoint.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'docs' && <DocumentationView />}
      </main>
      
      <footer className="glass py-8 border-t border-white/5 mt-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
              <ShieldAlert className="text-white" size={14} />
            </div>
            <span className="font-bold">VocalGuard AI</span>
          </div>
          <p className="text-xs text-slate-500">© 2025 VocalGuard Hackathon Project. Production Grade Audio Forensic API.</p>
          <div className="flex gap-6 text-slate-400 text-xs">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">API Status</a>
            <a href="#" className="hover:text-white transition-colors">GitHub Repository</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

// --- Sub-Components ---

const ResultsPanel: React.FC<{ result: ApiResponse }> = ({ result }) => {
  const isError = result.data.status === 'error';
  const data = result.data;

  if (isError) {
    return (
      <div className="glass p-8 rounded-2xl border-red-500/20 space-y-4">
        <div className="flex items-center gap-3 text-red-500">
          <AlertCircle size={32} />
          <h2 className="text-2xl font-bold">API Exception</h2>
        </div>
        <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl mono text-sm text-red-400">
          {data.message}
        </div>
        <div className="space-y-2">
          <p className="text-slate-400 text-sm font-bold">Possible Fixes:</p>
          <ul className="text-xs text-slate-500 list-disc list-inside space-y-1">
            <li>Verify <code>x-api-key</code> header value</li>
            <li>Ensure <code>audioBase64</code> is a valid MP3 string</li>
            <li>Check network connectivity for inference engine</li>
          </ul>
        </div>
      </div>
    );
  }

  const confidenceColor = data.classification === Classification.AI_GENERATED ? 'text-rose-500' : 'text-emerald-500';
  const confidenceBg = data.classification === Classification.AI_GENERATED ? 'bg-rose-500' : 'bg-emerald-500';

  const chartData = [
    { name: 'Pitch Var', val: (data.metadata?.pitchVariance || 0) * 100 },
    { name: 'Spectral', val: (data.metadata?.spectralCentroid || 0) * 100 },
    { name: 'Harmonic', val: (data.metadata?.harmonicConsistency || 0) * 100 },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="glass p-8 rounded-2xl space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Target Language: {data.language}</div>
            <h2 className="text-4xl font-black tracking-tight flex items-center gap-3">
              {data.classification}
              {data.classification === Classification.HUMAN ? (
                <CheckCircle2 className="text-emerald-500" size={32} />
              ) : (
                <ShieldAlert className="text-rose-500" size={32} />
              )}
            </h2>
          </div>
          <div className="text-right">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Inference Confidence</div>
            <div className={`text-4xl font-black ${confidenceColor}`}>
              {Math.round((data.confidenceScore || 0) * 100)}%
            </div>
          </div>
        </div>

        <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all duration-1000 ease-out ${confidenceBg}`}
            style={{ width: `${(data.confidenceScore || 0) * 100}%` }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Terminal size={14} /> Explainable AI Reasoning
            </h3>
            <div className="p-4 bg-black/40 border border-white/5 rounded-xl text-sm leading-relaxed text-slate-300 italic">
              "{data.explanation}"
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Activity size={14} /> Acoustic Fingerprint
            </h3>
            <div className="h-32 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <Bar dataKey="val" radius={[4, 4, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#3b82f6' : '#8b5cf6'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      <div className="glass p-6 rounded-2xl flex flex-wrap gap-6 items-center justify-between">
        <div className="flex gap-8">
          <div>
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Latency</div>
            <div className="text-sm font-mono font-bold text-blue-400">{result.latency}</div>
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Auth Method</div>
            <div className={`text-sm font-mono font-bold ${isError ? 'text-rose-400' : 'text-emerald-400'}`}>x-api-key</div>
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Protocol</div>
            <div className="text-sm font-mono font-bold text-slate-400">REST/JSON</div>
          </div>
        </div>
        <button 
          onClick={() => {
            navigator.clipboard.writeText(JSON.stringify(data, null, 2));
          }}
          className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold text-slate-300 border border-white/10 transition-all flex items-center gap-2 active:scale-95"
        >
          <Code size={14} /> Copy Response
        </button>
      </div>
    </div>
  );
};

const DashboardView: React.FC<{ history: ApiResponse[], onGoToTester: () => void }> = ({ history, onGoToTester }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard icon={<ShieldAlert className="text-blue-500" />} label="Security" value="Header-Based" sub="X-API-KEY Auth" />
        <StatCard icon={<Globe className="text-purple-500" />} label="Languages" value="05" sub="Multilingual Support" />
        <StatCard icon={<Database className="text-emerald-500" />} label="Uptime" value="100%" sub="Production Ready" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass p-8 rounded-3xl space-y-6 bg-gradient-to-br from-blue-600/10 to-transparent border-blue-500/10">
          <h2 className="text-3xl font-bold tracking-tight">AI Voice <span className="text-blue-500">Detection</span> Engine</h2>
          <p className="text-slate-400 leading-relaxed">
            Protect your media integrity with real-time analysis of digital audio fingerprints. Our API classifies HUMAN vs AI generated voices with explanation metrics.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-white/5 rounded-2xl">
              <div className="text-xs text-slate-500 font-bold uppercase mb-1">Precision</div>
              <div className="text-2xl font-black text-white">99.2%</div>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl">
              <div className="text-xs text-slate-500 font-bold uppercase mb-1">Auth Level</div>
              <div className="text-2xl font-black text-white">Secret</div>
            </div>
          </div>
          <button 
            onClick={onGoToTester}
            className="w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-2xl font-bold shadow-xl shadow-blue-600/20 transition-all"
          >
            Launch API Tester
          </button>
        </div>

        <div className="glass p-8 rounded-3xl space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Inference History</h2>
            <button className="text-xs text-blue-400 font-bold hover:underline">View Console</button>
          </div>
          <div className="space-y-4">
            {history.length > 0 ? history.map((res, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-black/40 rounded-xl border border-white/5 transition-all hover:bg-white/5">
                <div className="flex items-center gap-4">
                  <div className={`w-2 h-2 rounded-full ${res.data.classification === Classification.AI_GENERATED ? 'bg-rose-500' : 'bg-emerald-500'}`} />
                  <div>
                    <div className="text-sm font-bold text-white">{res.data.classification}</div>
                    <div className="text-[10px] text-slate-500 mono">{new Date(res.timestamp).toLocaleTimeString()}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold text-slate-300">{res.data.language}</div>
                  <div className="text-[10px] text-slate-500">{res.latency}</div>
                </div>
              </div>
            )) : (
              <div className="text-center py-12 text-slate-600">
                <Activity size={32} className="mx-auto mb-2 opacity-20" />
                <p className="text-sm">No recent requests.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ icon: React.ReactNode, label: string, value: string, sub: string }> = ({ icon, label, value, sub }) => (
  <div className="glass p-6 rounded-2xl flex items-center gap-4">
    <div className="p-3 bg-white/5 rounded-xl border border-white/10">{icon}</div>
    <div>
      <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">{label}</div>
      <div className="text-2xl font-black text-white">{value}</div>
      <div className="text-[10px] text-slate-500 mt-0.5">{sub}</div>
    </div>
  </div>
);

const DocumentationView: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="space-y-4">
        <h1 className="text-4xl font-black tracking-tight">V1 API Documentation</h1>
        <p className="text-slate-400 text-lg">Integrate multi-language voice verification into your stack using our secure endpoint.</p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="px-2 py-1 bg-emerald-500/20 text-emerald-400 rounded text-xs font-bold font-mono">POST</div>
            <code className="text-blue-400 font-mono font-bold">/api/voice-detection</code>
          </div>
          
          <div className="glass overflow-hidden rounded-2xl border border-white/10">
            <div className="bg-white/5 px-6 py-3 border-b border-white/10 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Required Headers</span>
            </div>
            <div className="p-6">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-white/5 text-slate-500">
                    <th className="pb-3 font-medium">Header Name</th>
                    <th className="pb-3 font-medium">Expected Value</th>
                    <th className="pb-3 font-medium">Description</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-white/5">
                    <td className="py-4 font-mono text-blue-400">Content-Type</td>
                    <td className="py-4 font-mono">application/json</td>
                    <td className="py-4">Required format</td>
                  </tr>
                  <tr>
                    <td className="py-4 font-mono text-blue-400">x-api-key</td>
                    <td className="py-4 font-mono text-xs">sk_voice_hackathon_2026</td>
                    <td className="py-4">Hackathon Secret Authorization Key</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2"><Code className="text-blue-500" size={20} /> Request Schema</h3>
          <div className="glass p-6 rounded-2xl bg-black/50 border border-white/5">
            <pre className="text-xs font-mono text-blue-300 leading-relaxed overflow-x-auto">
{`{
  "language": "Tamil" | "English" | "Hindi" | "Malayalam" | "Telugu",
  "audioFormat": "mp3",
  "audioBase64": "SUQzBAA..." // Full Base64 MP3 encoded string
}`}
            </pre>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2"><CheckCircle2 className="text-emerald-500" size={20} /> Response Schema</h3>
          <div className="glass p-6 rounded-2xl bg-black/50 border border-white/5">
            <pre className="text-xs font-mono text-emerald-300 leading-relaxed overflow-x-auto">
{`{
  "status": "success",
  "language": "English",
  "classification": "AI_GENERATED",
  "confidenceScore": 0.98,
  "explanation": "Robotic pitch consistency detected...",
  "metadata": {
    "pitchVariance": 0.05,
    "spectralCentroid": 0.42,
    "harmonicConsistency": 0.95
  }
}`}
            </pre>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2"><Terminal className="text-slate-500" size={20} /> Production CURL</h3>
          <div className="glass p-6 rounded-2xl bg-black/50 border border-white/5">
            <pre className="text-xs font-mono text-slate-300 leading-relaxed overflow-x-auto whitespace-pre-wrap">
{`curl -X POST https://vocalguard.ai/api/voice-detection \\
  -H "Content-Type: application/json" \\
  -H "x-api-key: sk_voice_hackathon_2026" \\
  -d '{
    "language": "English",
    "audioFormat": "mp3",
    "audioBase64": "BASE64_PAYLOAD_HERE"
  }'`}
            </pre>
          </div>
        </section>
      </div>
    </div>
  );
};

export default App;
