import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Zap, Brain, FileText, Send, Bot, Sparkles, ArrowRight } from 'lucide-react'

const agents = [
  { name: 'BarbeiroPro Agent', niche: 'Especialista em barbearias', status: 'Online' },
  { name: 'GymBoss Agent', niche: 'Especialista em academias', status: 'Online' },
  { name: 'BeautyFlow Agent', niche: 'Especialista em beleza', status: 'Online' },
  { name: 'FoodControl Agent', niche: 'Especialista em restaurantes', status: 'Online' },
  { name: 'OdontoControl Agent', niche: 'Especialista em odontologia', status: 'Online' },
  { name: 'AtendeZap Agent', niche: 'Especialista em WhatsApp', status: 'Online' },
]

const prdExample = {
  sections: [
    'Visão geral do produto',
    'Público-alvo e personas',
    'Funcionalidades principais',
    'Fluxo de agendamento',
    'Módulo financeiro',
    'Integrações previstas',
  ],
}

export default function AITools() {
  const [activeTab, setActiveTab] = useState('agents')
  const [selectedAgent, setSelectedAgent] = useState(0)
  const [messages, setMessages] = useState([
    { role: 'agent', text: 'Olá! Sou o especialista do BarbeiroPro AI. Como posso ajudar você a personalizar o sistema?' },
  ])
  const [inputValue, setInputValue] = useState('')

  const handleSend = () => {
    if (!inputValue.trim()) return
    setMessages(prev => [...prev, { role: 'user', text: inputValue }])
    setInputValue('')
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'agent', text: 'Ótima pergunta! Para uma barbearia premium, recomendo ajustar o módulo de agendamento para incluir serviços diferenciados e preços por profissional.' }])
    }, 800)
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <header className="border-b border-white/5 bg-slate-900/50 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
              <Zap className="w-5 h-5 text-slate-950" />
            </div>
            <span className="text-lg font-bold">Turbo<span className="text-emerald-400">SaaS</span></span>
          </Link>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('agents')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'agents' ? 'bg-emerald-500/10 text-emerald-400' : 'text-slate-400 hover:text-white'}`}
            >
              Agentes
            </button>
            <button
              onClick={() => setActiveTab('prd')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'prd' ? 'bg-emerald-500/10 text-emerald-400' : 'text-slate-400 hover:text-white'}`}
            >
              PRD com IA
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        {activeTab === 'agents' ? (
          <div className="grid lg:grid-cols-3 gap-6 h-[calc(100vh-140px)]">
            {/* Agent List */}
            <div className="space-y-2 overflow-auto">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Bot className="w-5 h-5 text-emerald-400" /> Agentes Especialistas
              </h2>
              {agents.map((agent, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedAgent(i)}
                  className={`w-full text-left p-4 rounded-xl border transition-all ${
                    selectedAgent === i
                      ? 'bg-emerald-500/10 border-emerald-500/30'
                      : 'bg-slate-900/50 border-white/5 hover:border-emerald-500/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-sm">{agent.name}</span>
                    <span className="text-xs text-emerald-400 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> {agent.status}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400">{agent.niche}</span>
                </button>
              ))}
            </div>

            {/* Chat Area */}
            <div className="lg:col-span-2 bg-slate-900/50 border border-white/5 rounded-2xl flex flex-col overflow-hidden">
              <div className="p-4 border-b border-white/5 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                  <Brain className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <div className="font-medium text-sm">{agents[selectedAgent].name}</div>
                  <div className="text-xs text-slate-400">{agents[selectedAgent].niche}</div>
                </div>
              </div>
              <div className="flex-1 p-4 space-y-3 overflow-auto">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-slate-800 text-slate-200'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-white/5">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Pergunte ao agente especialista..."
                    className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    onClick={handleSend}
                    className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-4 rounded-lg transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-4">
                <Sparkles className="w-4 h-4" /> Ferramenta gratuita
              </div>
              <h1 className="text-3xl font-bold mb-3">PRD com IA</h1>
              <p className="text-slate-400">Transforme qualquer ideia em um documento técnico completo em minutos.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-emerald-400" /> Sua ideia
                </h3>
                <textarea
                  placeholder="Descreva sua ideia de sistema. Ex: Um app para barbearias que faz agendamento, fila de espera e fidelização..."
                  className="w-full h-48 bg-slate-800 border border-slate-700 rounded-xl p-4 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 resize-none"
                />
                <button className="mt-4 w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2">
                  Gerar PRD <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-emerald-400" /> PRD Gerado
                </h3>
                <div className="space-y-3">
                  {prdExample.sections.map((section, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg">
                      <div className="w-6 h-6 rounded bg-emerald-500/10 flex items-center justify-center text-emerald-400 text-xs font-bold">
                        {i + 1}
                      </div>
                      <span className="text-sm text-slate-300">{section}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-500 mt-4">Exemplo baseado em BarbeiroPro AI. Seu PRD será personalizado.</p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}