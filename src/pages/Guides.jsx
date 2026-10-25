import { Link } from 'react-router-dom'
import { Zap, BookOpen, Clock, PlayCircle, CheckCircle2, ChevronRight, Search } from 'lucide-react'

const guides = [
  { category: 'Fundamentos', items: [
    { title: 'O que é MicroSaaS e por que começar agora', duration: '12 min', completed: true },
    { title: 'Como escolher um nicho lucrativo', duration: '18 min', completed: true },
    { title: 'Precificação e modelo recorrente', duration: '15 min', completed: true },
    { title: 'Estrutura mínima de um SaaS vendável', duration: '20 min', completed: false },
  ]},
  { category: 'Configuração Técnica', items: [
    { title: 'Configurando o Claude Code do zero', duration: '25 min', completed: false },
    { title: 'Usando Cursor AI para personalizar sistemas', duration: '22 min', completed: false },
    { title: 'Deploy no Vercel e domínio próprio', duration: '18 min', completed: false },
    { title: 'Integração com gateway de pagamento', duration: '30 min', completed: false },
  ]},
  { category: 'Vendas e Prospecção', items: [
    { title: 'Script de prospecção no Instagram', duration: '14 min', completed: false },
    { title: 'Demo interativa: como apresentar ao cliente', duration: '20 min', completed: false },
    { title: 'Proposta e contrato prontos', duration: '16 min', completed: false },
    { title: 'Fechamento e onboarding do cliente', duration: '22 min', completed: false },
  ]},
]

export default function Guides() {
  return (
    <div className="min-h-screen bg-slate-950">
      <header className="border-b border-white/5 bg-slate-900/50 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
              <Zap className="w-5 h-5 text-slate-950" />
            </div>
            <span className="text-lg font-bold">Turbo<span className="text-emerald-400">SaaS</span></span>
          </Link>
          <div className="relative hidden md:block">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input type="text" placeholder="Buscar guia..." className="bg-slate-800 border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 w-64" />
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">
        <div className="mb-10">
          <h1 className="text-3xl font-bold mb-2">Guias Passo a Passo</h1>
          <p className="text-slate-400">O caminho direto para configurar cada sistema e fechar seus primeiros clientes.</p>
        </div>

        <div className="space-y-10">
          {guides.map((section) => (
            <div key={section.category}>
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-400" />
                {section.category}
              </h2>
              <div className="space-y-2">
                {section.items.map((item) => (
                  <div key={item.title} className="bg-slate-900/50 border border-white/5 rounded-xl p-4 flex items-center justify-between group hover:border-emerald-500/30 transition-colors cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${item.completed ? 'bg-emerald-500/10' : 'bg-white/5'}`}>
                        {item.completed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <PlayCircle className="w-4 h-4 text-slate-400" />
                        )}
                      </div>
                      <div>
                        <div className={`font-medium text-sm ${item.completed ? 'text-slate-400 line-through' : 'text-white'}`}>{item.title}</div>
                        <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3" /> {item.duration}
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 transition-colors" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}