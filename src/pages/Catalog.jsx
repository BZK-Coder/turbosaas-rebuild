import { Link } from 'react-router-dom'
import { Zap, Search, Filter, Star, ArrowRight, Check } from 'lucide-react'

const systems = [
  { name: 'AtendeZap AI', niche: 'WhatsApp', price: 'R$ 197–597/mês', hot: true, isNew: false, desc: 'Centraliza todas as conversas do WhatsApp num só painel, com múltiplos atendentes, respostas prontas, etiquetas, funil e IA.', features: ['Multi-atendente', 'IA + automações', 'CRM integrado', 'Funil de vendas'] },
  { name: 'BarbeiroPro AI', niche: 'Barbearias', price: 'R$ 197–397/mês', hot: false, isNew: false, desc: 'Agendamento, fila e fidelização em um só lugar. Resolve a dor da barbearia que perde cliente por falta de organização.', features: ['Agendamento', 'Fila e fidelização', 'Gestão completa'] },
  { name: 'BeautyFlow AI', niche: 'Beleza & Estética', price: 'R$ 197–397/mês', hot: false, isNew: false, desc: 'Agendamento online, anamnese e retorno automático. Substitui WhatsApp e caderno.', features: ['Agendamento online', 'Anamnese', 'Retorno automático'] },
  { name: 'GymBoss AI', niche: 'Academias', price: 'R$ 297–497/mês', hot: false, isNew: false, desc: 'Alunos, treinos, mensalidade e retenção integrados. Resolve a perda de aluno por falta de acompanhamento.', features: ['Alunos e treinos', 'Mensalidade', 'Retenção integrada'] },
  { name: 'OdontoControl AI', niche: 'Clínicas Odonto', price: 'R$ 397–797/mês', hot: false, isNew: true, desc: 'Prontuário, agenda, orçamentos e LGPD resolvidos. Substitui papel ou sistemas caríssimos.', features: ['Prontuário', 'Agenda', 'Orçamentos LGPD'] },
  { name: 'FoodControl AI', niche: 'Restaurantes', price: 'R$ 297–597/mês', hot: false, isNew: false, desc: 'Pedidos, estoque e financeiro integrados para restaurantes e delivery.', features: ['Pedidos', 'Estoque', 'Financeiro'] },
  { name: 'AutoFlow AI', niche: 'Oficinas / Auto', price: 'R$ 197–397/mês', hot: false, isNew: false, desc: 'Ordem de serviço, clientes e peças em um sistema simples.', features: ['Ordem de serviço', 'Clientes', 'Peças'] },
  { name: 'ImobFlow AI', niche: 'Imobiliárias', price: 'R$ 497–997/mês', hot: false, isNew: true, desc: 'Imóveis, leads e contratos gerenciados com IA.', features: ['Imóveis', 'Leads', 'Contratos'] },
  { name: 'ClínicaPro AI', niche: 'Clínicas Médicas', price: 'R$ 597–1.297/mês', hot: false, isNew: false, desc: 'Prontuário, agenda e telemedicina em uma plataforma completa.', features: ['Prontuário', 'Agenda', 'Telemedicina'] },
  { name: 'PetFlow AI', niche: 'Pet Shops / Vets', price: 'R$ 197–347/mês', hot: false, isNew: false, desc: 'Banho e tosa, consultas e produtos em um só lugar.', features: ['Banho e tosa', 'Consultas', 'Produtos'] },
  { name: 'StayControl AI', niche: 'Pousadas / Hosp.', price: 'R$ 297–597/mês', hot: false, isNew: true, desc: 'Reservas, check-in e gestão de hóspedes simplificada.', features: ['Reservas', 'Check-in', 'Gestão de hóspedes'] },
]

export default function Catalog() {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="border-b border-white/5 bg-slate-900/50 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
              <Zap className="w-5 h-5 text-slate-950" />
            </div>
            <span className="text-lg font-bold">Turbo<span className="text-emerald-400">SaaS</span></span>
          </Link>
          <div className="flex items-center gap-3">
            <div className="relative hidden md:block">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input type="text" placeholder="Buscar sistema..." className="bg-slate-800 border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 w-64" />
            </div>
            <button className="flex items-center gap-2 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-300 hover:text-white transition-colors">
              <Filter className="w-4 h-4" /> Filtrar
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="mb-10">
          <h1 className="text-3xl font-bold mb-2">Biblioteca de Sistemas</h1>
          <p className="text-slate-400">10+ nichos. 10+ sistemas. Escolha um projeto e siga o passo a passo de clonagem.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {systems.map((sys) => (
            <div key={sys.name} className="bg-slate-900/50 border border-white/5 rounded-2xl p-6 hover:border-emerald-500/30 transition-all group cursor-pointer flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded">{sys.niche}</span>
                {sys.hot && <span className="text-xs font-medium text-orange-400 bg-orange-500/10 px-2 py-1 rounded flex items-center gap-1"><Star className="w-3 h-3" /> Mais clonado</span>}
                {sys.isNew && <span className="text-xs font-medium text-blue-400 bg-blue-500/10 px-2 py-1 rounded">Novo</span>}
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-400 transition-colors">{sys.name}</h3>
              <p className="text-sm text-slate-400 mb-4 leading-relaxed flex-1">{sys.desc}</p>
              <div className="space-y-1.5 mb-4">
                {sys.features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-xs text-slate-300">
                    <Check className="w-3 h-3 text-emerald-400" /> {f}
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto">
                <span className="text-sm font-semibold text-emerald-400">{sys.price}</span>
                <span className="text-xs text-slate-500 flex items-center gap-1 group-hover:text-emerald-400 transition-colors">
                  Acessar <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center p-8 bg-slate-900/30 border border-white/5 rounded-2xl">
          <p className="text-slate-400 mb-2">Novos sistemas entram todo mês</p>
          <p className="text-sm text-slate-500">Quem está dentro recebe tudo sem pagar a mais — inclusive os próximos 10+.</p>
        </div>
      </main>
    </div>
  )
}