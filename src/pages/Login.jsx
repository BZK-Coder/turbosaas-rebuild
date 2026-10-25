import { Link } from 'react-router-dom'
import { Zap, Lock, ArrowRight, BookOpen, Compass, Users, Brain } from 'lucide-react'

export default function Login() {
  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-slate-900 relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
              <Zap className="w-5 h-5 text-slate-950" />
            </div>
            <span className="text-xl font-bold">Turbo<span className="text-emerald-400">SaaS</span></span>
          </div>
          <h2 className="text-3xl font-bold mb-4">Bem-vindo de volta, builder.</h2>
          <p className="text-slate-400 leading-relaxed max-w-md">
            Acesse sua área vitalícia TurboSaaS, o catálogo e os guias dos 10 sistemas, agentes com IA, comunidade e ferramentas.
          </p>
        </div>

        <div className="relative z-10 grid grid-cols-2 gap-4 mt-auto">
          {[
            { icon: BookOpen, label: 'Catálogo de sistemas', desc: 'Escolha um projeto e siga o passo a passo de clonagem.' },
            { icon: Compass, label: 'Guias passo a passo', desc: 'O caminho direto para configurar cada sistema.' },
            { icon: Users, label: 'Comunidade e suporte', desc: 'Ajuda quando você travar durante a construção.' },
            { icon: Brain, label: 'Ferramentas com IA', desc: 'PRD e agentes especialistas dentro da plataforma.' },
          ].map((item, i) => (
            <div key={i} className="bg-white/5 border border-white/5 rounded-xl p-4">
              <item.icon className="w-5 h-5 text-emerald-400 mb-2" />
              <div className="font-semibold text-sm mb-1">{item.label}</div>
              <div className="text-xs text-slate-400">{item.desc}</div>
            </div>
          ))}
        </div>

        <div className="relative z-10 mt-8 text-xs text-slate-500">
          © 2026 TurboSaaS
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-slate-950">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
              <Zap className="w-5 h-5 text-slate-950" />
            </div>
            <span className="text-xl font-bold">Turbo<span className="text-emerald-400">SaaS</span></span>
          </div>

          <h1 className="text-2xl font-bold mb-2">Entrar na plataforma</h1>
          <p className="text-slate-400 text-sm mb-8">Informe o email que você usou na compra. Seu acesso vitalício está pronto.</p>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
              <input
                type="email"
                placeholder="seu@email.com"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2"
            >
              Continuar <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 flex items-center gap-2 text-xs text-slate-500 justify-center">
            <Lock className="w-3 h-3" /> conexão segura • SSL
          </div>

          <Link to="/" className="block text-center mt-8 text-sm text-slate-400 hover:text-emerald-400 transition-colors">
            Voltar ao site
          </Link>
        </div>
      </div>
    </div>
  )
}