import { Link } from 'react-router-dom'
import { Zap, Lock, Check, Shield, CreditCard, Clock, Star } from 'lucide-react'

const included = [
  'Biblioteca com 10+ sistemas prontos',
  'Treinamento completo do zero ao cliente',
  'Treinamentos Claude Code + Cursor AI',
  'Kit de marketing completo por nicho',
  'AI Growth Engine em cada sistema',
  'PRD com IA + agentes especialistas',
  'Demo interativa pronta para o cliente',
  'Proposta + contrato prontos por nicho',
  'Masterclass R$ 5k no 1º mês',
]

const bonuses = [
  'Comunidade exclusiva +500 membros',
  'Suporte direto com quem já vende',
  'Novos sistemas todo mês sem custo extra',
]

export default function Checkout() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
      <div className="max-w-5xl w-full grid lg:grid-cols-2 gap-8 items-start">
        {/* Left - Value Stack */}
        <div className="space-y-6">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-emerald-400 transition-colors mb-4">
            ← Voltar ao site
          </Link>

          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
                <Zap className="w-5 h-5 text-slate-950" />
              </div>
              <span className="text-xl font-bold">Turbo<span className="text-emerald-400">SaaS</span></span>
              <span className="text-xs font-semibold tracking-widest text-slate-400 ml-1">ACADEMY</span>
            </div>
            <h1 className="text-3xl font-bold mb-2">Garanta seu acesso vitalício</h1>
            <p className="text-slate-400">Tudo que você precisa para entrar, vender e crescer — já está dentro.</p>
          </div>

          <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-6 space-y-3">
            <h3 className="font-semibold mb-4">O que está incluído:</h3>
            {included.map((item) => (
              <div key={item} className="flex items-start gap-3 text-sm">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-slate-300">{item}</span>
              </div>
            ))}
          </div>

          <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-2xl p-6 space-y-3">
            <h3 className="font-semibold mb-2 text-emerald-400 flex items-center gap-2">
              <Star className="w-4 h-4" /> Bônus exclusivos
            </h3>
            {bonuses.map((item) => (
              <div key={item} className="flex items-start gap-3 text-sm">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-slate-300">{item}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-500">
            <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> Garantia 15 dias</span>
            <span className="flex items-center gap-1"><Lock className="w-3 h-3" /> Pagamento seguro</span>
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Acesso imediato</span>
          </div>
        </div>

        {/* Right - Payment Card */}
        <div className="bg-slate-900 border border-white/10 rounded-2xl p-8 sticky top-8">
          <div className="text-center mb-6">
            <p className="text-sm text-slate-400 mb-1">De <span className="line-through">R$ 4.073,00</span> por apenas</p>
            <div className="text-5xl font-black text-emerald-400">R$37</div>
            <p className="text-sm text-slate-400 mt-1">pagamento único · acesso vitalício</p>
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Nome completo</label>
              <input type="text" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 transition-all" placeholder="Seu nome" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
              <input type="email" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 transition-all" placeholder="seu@email.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">CPF</label>
              <input type="text" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 transition-all" placeholder="000.000.000-00" />
            </div>

            <div className="pt-2">
              <button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-4 rounded-xl text-lg transition-all flex items-center justify-center gap-2">
                <CreditCard className="w-5 h-5" /> Finalizar compra
              </button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <p className="text-xs text-slate-500 mb-2">Pagamento processado pela Kiwify</p>
            <div className="flex items-center justify-center gap-3 text-xs text-slate-500">
              <span>💳 Cartão</span>
              <span>📱 Pix</span>
            </div>
          </div>

          <div className="mt-6 p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-medium text-sm mb-1">Garantia incondicional de 15 dias</div>
                <p className="text-xs text-slate-400">Se não valer o investimento, devolvemos 100% sem perguntas. Sem burocracia.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}