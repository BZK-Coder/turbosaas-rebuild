import { Link } from 'react-router-dom'
import { Zap, Shield, Users, Code, Brain, Rocket, Check, ChevronDown, Star, ArrowRight, Lock, CreditCard, Clock } from 'lucide-react'

const systems = [
  { name: 'AtendeZap AI', niche: 'WhatsApp', price: 'R$ 197–597/mês', hot: true, features: ['Multi-atendente', 'IA + automações', 'CRM integrado', 'Funil de vendas'] },
  { name: 'BarbeiroPro AI', niche: 'Barbearias', price: 'R$ 197–397/mês', features: ['Agendamento', 'Fila e fidelização', 'Gestão completa'] },
  { name: 'BeautyFlow AI', niche: 'Beleza & Estética', price: 'R$ 197–397/mês', features: ['Agendamento online', 'Anamnese', 'Retorno automático'] },
  { name: 'GymBoss AI', niche: 'Academias', price: 'R$ 297–497/mês', features: ['Alunos e treinos', 'Mensalidade', 'Retenção integrada'] },
  { name: 'OdontoControl AI', niche: 'Clínicas Odonto', price: 'R$ 397–797/mês', features: ['Prontuário', 'Agenda', 'Orçamentos LGPD'] },
  { name: 'FoodControl AI', niche: 'Restaurantes', price: 'R$ 297–597/mês', features: ['Pedidos', 'Estoque', 'Financeiro'] },
  { name: 'AutoFlow AI', niche: 'Oficinas / Auto', price: 'R$ 197–397/mês', features: ['Ordem de serviço', 'Clientes', 'Peças'] },
  { name: 'ImobFlow AI', niche: 'Imobiliárias', price: 'R$ 497–997/mês', features: ['Imóveis', 'Leads', 'Contratos'] },
  { name: 'ClínicaPro AI', niche: 'Clínicas Médicas', price: 'R$ 597–1.297/mês', features: ['Prontuário', 'Agenda', 'Telemedicina'] },
  { name: 'PetFlow AI', niche: 'Pet Shops / Vets', price: 'R$ 197–347/mês', features: ['Banho e tosa', 'Consultas', 'Produtos'] },
]

const testimonials = [
  { name: 'Rodrigo Andrade', city: 'São Paulo – SP', system: 'BarbeiroPro AI', result: '4 clientes · R$ 1.188/mês', quote: 'Passei 3 meses tentando criar do zero. Com o TurboSaaS, fechei 4 clientes em semanas.' },
  { name: 'Patrícia Mendes', city: 'Belo Horizonte – MG', system: 'BeautyFlow AI', result: '1º cliente no 4º dia', quote: 'Não sabia nada de dev. O agente me ajudou a adaptar tudo em uma tarde.' },
  { name: 'Felipe Barbosa', city: 'Curitiba – PR', system: 'GymBoss AI', result: 'R$ 1.800/mês recorrente', quote: 'O TurboSaaS resolve exatamente o problema de tentar criar do zero.' },
  { name: 'Camila Rocha', city: 'Porto Alegre – RS', system: 'OdontoControl AI', result: 'Pediu demissão em 60 dias', quote: 'Fiz R$ 3.200 recorrente em menos de 2 meses. A comunidade foi essencial.' },
]

const faqs = [
  { q: 'O que recebo ao entrar na TurboSaaS Academy?', a: 'Acesso vitalício a 10+ sistemas prontos, agentes especialistas por nicho, PRD com IA, kit de marketing, treinamentos práticos e comunidade com +500 membros.' },
  { q: 'Preciso saber programar para começar?', a: 'Não. Os sistemas são prontos e os agentes de IA guiam cada passo da personalização. Os treinamentos cobrem tudo do zero.' },
  { q: 'Posso vender os sistemas para clientes?', a: 'Sim. Cada sistema foi criado para ser vendido como SaaS com mensalidade recorrente. O kit de marketing inclui scripts, proposta e contrato.' },
  { q: 'Como funciona a garantia?', a: 'Garantia incondicional de 15 dias. Se não valer o investimento, devolvemos 100% sem perguntas.' },
  { q: 'É pagamento único ou mensalidade?', a: 'Pagamento único com acesso vitalício. Sem mensalidades, sem custos extras. Novos sistemas entram todo mês sem cobrar a mais.' },
]

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
              <Zap className="w-5 h-5 text-slate-950" />
            </div>
            <span className="text-xl font-bold">Turbo<span className="text-emerald-400">SaaS</span></span>
            <span className="text-xs font-semibold tracking-widest text-slate-400 ml-1">ACADEMY</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            <a href="#sistemas" className="hover:text-emerald-400 transition-colors">Sistemas</a>
            <a href="#como-funciona" className="hover:text-emerald-400 transition-colors">Como funciona</a>
            <a href="#depoimentos" className="hover:text-emerald-400 transition-colors">Resultados</a>
            <a href="#faq" className="hover:text-emerald-400 transition-colors">FAQ</a>
          </nav>
          <Link to="/login" className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold px-5 py-2 rounded-lg text-sm transition-all">
            Entrar
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-5xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            10+ sistemas prontos para clonar e vender
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            Parou no meio do caminho tentando criar seu <span className="text-emerald-400">sistema com IA?</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed">
            O TurboSaaS entrega tudo que faltava: sistemas prontos por nicho, agentes especialistas, PRD com IA, comunidade ativa e kit de marketing. Do zero ao primeiro cliente em dias, não meses.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link to="/checkout" className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-8 py-4 rounded-xl text-lg transition-all flex items-center gap-2">
              Quero meu acesso agora <ArrowRight className="w-5 h-5" />
            </Link>
            <div className="flex items-center gap-4 text-sm text-slate-400">
              <span className="flex items-center gap-1"><Lock className="w-4 h-4" /> Pagamento seguro</span>
              <span className="flex items-center gap-1"><Check className="w-4 h-4" /> Garantia 15 dias</span>
              <span className="flex items-center gap-1"><Zap className="w-4 h-4" /> Acesso imediato</span>
            </div>
          </div>

          {/* Stats Panel */}
          <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-6 max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-400">10+</div>
                <div className="text-sm text-slate-400">Sistemas</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-400">500+</div>
                <div className="text-sm text-slate-400">Alunos</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-400">R$297</div>
                <div className="text-sm text-slate-400">Ticket médio</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-400">98%</div>
                <div className="text-sm text-slate-400">NPS médio</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="py-20 px-6 bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-emerald-400 font-medium mb-3">Se você já tentou criar com IA...</p>
            <h2 className="text-4xl font-bold mb-4">Reconhece algum <span className="text-emerald-400">desses cenários?</span></h2>
            <p className="text-slate-400 max-w-2xl mx-auto">A maioria das pessoas que tenta entrar nesse mercado sozinha passa pelo mesmo ciclo.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Começou vários projetos...', desc: 'mas não terminou nenhum porque travou na estrutura ou no código.' },
              { title: 'Gastou créditos de IA...', desc: 'gerando sistemas incompletos, com bugs ou sem nenhum cliente em vista.' },
              { title: 'Viu promessas no YouTube...', desc: 'mas na hora de executar percebeu que faltava um caminho claro para seguir.' },
              { title: 'Não sabia para quem vender...', desc: 'criou algo genérico demais — sem nicho, sem proposta, sem cliente claro.' },
              { title: 'Ficou preso na parte técnica...', desc: 'perdeu semanas configurando em vez de executar e ir para o mercado.' },
              { title: 'Continuou adiando...', desc: 'esperando o momento certo, o sistema perfeito, a condição ideal. Nunca veio.' },
            ].map((item, i) => (
              <div key={i} className="bg-slate-900/50 border border-white/5 rounded-xl p-6 hover:border-emerald-500/30 transition-colors">
                <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <p className="text-slate-400 mb-2">O problema real não é você</p>
            <h3 className="text-2xl font-bold">É que ninguém te deu a <span className="text-emerald-400">estrutura certa</span> para começar.</h3>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="como-funciona" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-emerald-400 font-medium mb-3">A nova forma de entrar nesse mercado</p>
            <h2 className="text-4xl font-bold mb-4">Você não precisa começar <span className="text-emerald-400">do zero. Nunca mais.</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '1', title: 'Escolha um sistema pronto', desc: 'Acesse a biblioteca com 10+ sistemas criados com IA, prontos por nicho. BarbeiroPro, GymBoss, BeautyFlow e mais.', icon: Code },
              { step: '2', title: 'Personalize com IA e suporte', desc: 'Use os agentes especialistas, o PRD com IA e a comunidade para adaptar o sistema ao seu cliente. Sem travar.', icon: Brain },
              { step: '3', title: 'Apresente e venda', desc: 'Use os kits de marketing, scripts prontos e a demo interativa para fechar o cliente. Receba mensalidade recorrente.', icon: Rocket },
            ].map((item) => (
              <div key={item.step} className="relative bg-slate-900/50 border border-white/5 rounded-2xl p-8 hover:border-emerald-500/30 transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-6 group-hover:bg-emerald-500/20 transition-colors">
                  <item.icon className="w-6 h-6 text-emerald-400" />
                </div>
                <div className="text-6xl font-black text-white/5 absolute top-4 right-6">{item.step}</div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/checkout" className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-8 py-4 rounded-xl transition-all">
              Quero entrar no TurboSaaS <ArrowRight className="w-5 h-5" />
            </Link>
            <p className="text-sm text-slate-500 mt-3">Acesso imediato · Garantia de 15 dias</p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="sistemas" className="py-20 px-6 bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-emerald-400 font-medium mb-3">O que você leva ao entrar</p>
            <h2 className="text-4xl font-bold mb-4">Você não está comprando <span className="text-emerald-400">só um curso.</span></h2>
            <p className="text-slate-400 max-w-2xl mx-auto">O TurboSaaS é um ecossistema completo. Tudo que você precisa para entrar, vender e crescer — já está dentro.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Code, title: 'Biblioteca de Sistemas', desc: '10+ sistemas prontos por nicho — criados com IA, testados e com materiais para venda.', label: '10+ sistemas' },
              { icon: Brain, title: 'Agentes Especialistas', desc: 'Cada sistema tem seu próprio agente de IA para guiar a personalização.', label: 'IA por sistema' },
              { icon: Zap, title: 'PRD com IA', desc: 'Gerador inteligente: transforma qualquer ideia em especificação técnica pronta.', label: 'Ideia para Sistema' },
              { icon: Rocket, title: 'Kit de Marketing', desc: 'Scripts, criativos, proposta e contrato prontos por nicho.', label: 'Pronto para vender' },
              { icon: Users, title: 'Treinamentos Práticos', desc: 'Do zero ao primeiro cliente: Claude Code, Cursor AI e como vender recorrente.', label: 'Do zero ao cliente' },
              { icon: Shield, title: 'Comunidade Ativa', desc: '+500 membros que vendem, trocam clientes e se ajudam a crescer.', label: '+500 membros' },
            ].map((item) => (
              <div key={item.title} className="bg-slate-900/50 border border-white/5 rounded-2xl p-6 hover:border-emerald-500/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-emerald-400" />
                </div>
                <div className="text-xs font-medium text-emerald-400 mb-2">{item.label}</div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="depoimentos" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-emerald-400 font-medium mb-3">Resultados reais</p>
            <h2 className="text-4xl font-bold mb-4">Quem entrou, <span className="text-emerald-400">já está vendendo.</span></h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-slate-900/50 border border-white/5 rounded-2xl p-6 hover:border-emerald-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold text-sm">
                    {t.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.city}</div>
                  </div>
                  <div className="ml-auto text-right">
                    <div className="text-xs font-medium text-emerald-400">{t.result}</div>
                    <div className="text-xs text-slate-500">{t.system}</div>
                  </div>
                </div>
                <p className="text-sm text-slate-300 italic leading-relaxed">"{t.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-6 bg-slate-900/30">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Perguntas frequentes</h2>
            <p className="text-slate-400">Tudo que você precisa saber antes de entrar.</p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.q} className="bg-slate-900/50 border border-white/5 rounded-xl group open:border-emerald-500/30 transition-colors">
                <summary className="px-6 py-4 cursor-pointer font-medium text-sm list-none flex items-center justify-between">
                  {faq.q}
                  <ChevronDown className="w-4 h-4 text-slate-500 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-6 pb-4 text-sm text-slate-400 leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>
          <div className="text-center mt-8">
            <p className="text-sm text-slate-500">Ainda tem dúvidas? A comunidade responde.</p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center bg-slate-900/50 border border-white/5 rounded-3xl p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent pointer-events-none" />
          <div className="relative z-10">
            <h2 className="text-4xl font-bold mb-4">A oportunidade está <span className="text-emerald-400">aqui. E é agora.</span></h2>
            <p className="text-slate-400 max-w-2xl mx-auto mb-8">Você passou tempo tentando criar do zero. Ficou sem direção, sem estrutura e sem resultado. O TurboSaaS resolve isso hoje.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <Link to="/checkout" className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-8 py-4 rounded-xl text-lg transition-all">
                QUERO MEU ACESSO AGORA
              </Link>
            </div>
            <div className="flex items-center justify-center gap-6 text-xs text-slate-500">
              <span className="flex items-center gap-1"><Lock className="w-3 h-3" /> Pagamento seguro</span>
              <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> Garantia 15 dias</span>
              <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> Acesso imediato</span>
              <span className="flex items-center gap-1"><CreditCard className="w-3 h-3" /> Cartão ou Pix</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10 px-6">
        <div className="max-w-7xl mx-auto text-center space-y-3">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-6 h-6 rounded bg-emerald-500/20 flex items-center justify-center">
              <Zap className="w-3 h-3 text-emerald-400" />
            </div>
            <span className="text-sm font-bold">Turbo<span className="text-emerald-400">SaaS</span></span>
            <span className="text-xs font-semibold tracking-widest text-slate-500">ACADEMY</span>
          </div>
          <p className="text-xs text-slate-500">© 2026 TurboSaaS Academy. Todos os direitos reservados.</p>
          <p className="text-xs text-slate-600">Os resultados apresentados são individuais e não garantem o mesmo para todos os alunos.</p>
          <p className="text-xs text-slate-600">As marcas mencionadas pertencem aos seus respectivos donos. Resultados podem variar.</p>
        </div>
      </footer>
    </div>
  )
}