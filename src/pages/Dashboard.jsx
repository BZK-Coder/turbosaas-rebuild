import { Link } from 'react-router-dom'
import { Zap, LayoutDashboard, BookOpen, Compass, Users, Brain, Settings, LogOut, ChevronRight, PlayCircle, CheckCircle2 } from 'lucide-react'

const modules = [
  { title: 'Fundamentos do MicroSaaS', lessons: 8, completed: 5 },
  { title: 'Sistemas Prontos — Biblioteca', lessons: 12, completed: 3 },
  { title: 'Personalização com IA', lessons: 10, completed: 0 },
  { title: 'Vendas e Prospecção', lessons: 9, completed: 0 },
]

const recentSystems = [
  { name: 'BarbeiroPro AI', niche: 'Barbearias', status: 'Em progresso', progress: 65 },
  { name: 'AtendeZap AI', niche: 'WhatsApp', status: 'Não iniciado', progress: 0 },
  { name: 'GymBoss AI', niche: 'Academias', status: 'Concluído', progress: 100 },
]

export default function Dashboard() {
  return (
    <div className="min-h-screen flex bg-slate-950">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-white/5 hidden md:flex flex-col">
        <div className="p-6 flex items-center gap-2 border-b border-white/5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
            <Zap className="w-5 h-5 text-slate-950" />
          </div>
          <span className="text-lg font-bold">Turbo<span className="text-emerald-400">SaaS</span></span>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {[
            { icon: LayoutDashboard, label: 'Painel', active: true },
            { icon: BookOpen, label: 'Catálogo', href: '/catalog' },
            { icon: Compass, label: 'Guias', href: '/guides' },
            { icon: Users, label: 'Comunidade', href: '/community' },
            { icon: Brain, label: 'Ferramentas IA', href: '/ai-tools' },
            { icon: Settings, label: 'Configurações' },
          ].map((item) => (
            <Link
              key={item.label}
              to={item.href || '#'}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                item.active ? 'bg-emerald-500/10 text-emerald-400' : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-white/5">
          <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-red-500/5 transition-colors w-full">
            <LogOut className="w-4 h-4" /> Sair
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        <header className="mb-8">
          <h1 className="text-2xl font-bold mb-1">Painel principal</h1>
          <p className="text-slate-400 text-sm">Bem-vindo de volta. Continue de onde parou.</p>
        </header>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Sistemas acessados', value: '3', color: 'text-emerald-400' },
            { label: 'Aulas concluídas', value: '8', color: 'text-emerald-400' },
            { label: 'Agentes usados', value: '12', color: 'text-emerald-400' },
            { label: 'Dias ativo', value: '14', color: 'text-emerald-400' },
          ].map((stat) => (
            <div key={stat.label} className="bg-slate-900/50 border border-white/5 rounded-xl p-4">
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-xs text-slate-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Modules Progress */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Módulos do Programa</h2>
          <div className="space-y-3">
            {modules.map((mod) => (
              <div key={mod.title} className="bg-slate-900/50 border border-white/5 rounded-xl p-4 flex items-center justify-between group hover:border-emerald-500/30 transition-colors cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${mod.completed > 0 ? 'bg-emerald-500/10' : 'bg-white/5'}`}>
                    {mod.completed === mod.lessons ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <PlayCircle className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                  <div>
                    <div className="font-medium text-sm">{mod.title}</div>
                    <div className="text-xs text-slate-400">{mod.completed}/{mod.lessons} aulas concluídas</div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 transition-colors" />
              </div>
            ))}
          </div>
        </div>

        {/* Recent Systems */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Sistemas recentes</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {recentSystems.map((sys) => (
              <div key={sys.name} className="bg-slate-900/50 border border-white/5 rounded-xl p-5 hover:border-emerald-500/30 transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded">{sys.niche}</span>
                  <span className={`text-xs ${sys.progress === 100 ? 'text-emerald-400' : sys.progress > 0 ? 'text-yellow-400' : 'text-slate-500'}`}>
                    {sys.status}
                  </span>
                </div>
                <h3 className="font-semibold mb-2">{sys.name}</h3>
                <div className="w-full bg-slate-800 rounded-full h-1.5">
                  <div className="bg-emerald-500 h-1.5 rounded-full transition-all" style={{ width: `${sys.progress}%` }} />
                </div>
                <div className="text-xs text-slate-500 mt-2">{sys.progress}% concluído</div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}