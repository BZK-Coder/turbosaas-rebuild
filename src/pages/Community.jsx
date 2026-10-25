import { Link } from 'react-router-dom'
import { Zap, MessageSquare, Heart, Users, Search, Plus, TrendingUp, Award } from 'lucide-react'

const posts = [
  { author: 'Marcos V.', avatar: 'MV', time: '2h atrás', title: 'Fechei meu 3º cliente com BarbeiroPro via Instagram!', content: 'Usei o script de prospecção do kit de marketing. Mandei para 10 barbearias, 3 responderam e fecharam. R$ 891/mês recorrente.', likes: 47, comments: 12, tag: 'Resultado' },
  { author: 'Ana Clara', avatar: 'AC', time: '4h atrás', title: 'Como personalizei o BeautyFlow em uma tarde', content: 'O agente do BeautyFlow me guiou passo a passo. Mudei cores, logo e adicionei campos de anamnese customizados.', likes: 32, comments: 8, tag: 'Tutorial' },
  { author: 'Pedro H.', avatar: 'PH', time: '6h atrás', title: 'Dúvida: qual gateway usar para cobrança recorrente?', content: 'Estou entre Asaas e Stripe. Alguém já usou os dois e pode comparar taxas e facilidade de integração?', likes: 18, comments: 23, tag: 'Dúvida' },
  { author: 'Juliana C.', avatar: 'JC', time: '8h atrás', title: 'FoodControl: 6 clientes em 3 meses', content: 'Comecei pelo OdontoControl por indicação. Depois expandi para FoodControl em restaurantes da minha região.', likes: 56, comments: 15, tag: 'Resultado' },
  { author: 'Lucas M.', avatar: 'LM', time: '12h atrás', title: 'Template de proposta que converteu 40%', content: 'Adaptei o template do kit de marketing e testei com 5 prospects. 2 fecharam na hora.', likes: 41, comments: 9, tag: 'Material' },
]

export default function Community() {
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
          <div className="flex items-center gap-3">
            <div className="relative hidden md:block">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input type="text" placeholder="Buscar na comunidade..." className="bg-slate-800 border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 w-64" />
            </div>
            <button className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold px-4 py-2 rounded-lg text-sm transition-all">
              <Plus className="w-4 h-4" /> Novo post
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Feed */}
          <div className="lg:col-span-2 space-y-4">
            <h1 className="text-2xl font-bold mb-6">Comunidade</h1>
            {posts.map((post, i) => (
              <div key={i} className="bg-slate-900/50 border border-white/5 rounded-xl p-5 hover:border-emerald-500/20 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 text-xs font-bold">
                    {post.avatar}
                  </div>
                  <div>
                    <div className="font-medium text-sm">{post.author}</div>
                    <div className="text-xs text-slate-500">{post.time}</div>
                  </div>
                  <span className="ml-auto text-xs font-medium bg-white/5 px-2 py-1 rounded text-slate-400">{post.tag}</span>
                </div>
                <h3 className="font-semibold mb-2">{post.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">{post.content}</p>
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <button className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors">
                    <Heart className="w-3.5 h-3.5" /> {post.likes}
                  </button>
                  <button className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors">
                    <MessageSquare className="w-3.5 h-3.5" /> {post.comments} comentários
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-slate-900/50 border border-white/5 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-emerald-400" />
                <h3 className="font-semibold">Membros ativos</h3>
              </div>
              <div className="text-3xl font-bold text-emerald-400 mb-1">500+</div>
              <p className="text-xs text-slate-400">Builders vendendo sistemas agora</p>
            </div>

            <div className="bg-slate-900/50 border border-white/5 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                <h3 className="font-semibold">Em alta</h3>
              </div>
              <div className="space-y-3">
                {['Script de prospecção Instagram', 'Gateway Asaas vs Stripe', 'Personalização BeautyFlow', 'Demo interativa no celular'].map((topic) => (
                  <div key={topic} className="text-sm text-slate-400 hover:text-emerald-400 cursor-pointer transition-colors">{topic}</div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/50 border border-white/5 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-emerald-400" />
                <h3 className="font-semibold">Top contribuidores</h3>
              </div>
              <div className="space-y-3">
                {[
                  { name: 'Marcos V.', points: '1.240 pts' },
                  { name: 'Juliana C.', points: '980 pts' },
                  { name: 'Ana Clara', points: '870 pts' },
                ].map((user) => (
                  <div key={user.name} className="flex items-center justify-between text-sm">
                    <span className="text-slate-300">{user.name}</span>
                    <span className="text-emerald-400 font-medium">{user.points}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}