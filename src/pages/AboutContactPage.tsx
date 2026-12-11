import {ArrowUpRight, Check, Clock, Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import {FormEvent, useEffect, useState} from 'react';
import {DEALERSHIP_INFO, VEHICLES} from '../data/vehicles';
import {trackEvent} from '../utils/analytics';
import {buildWhatsAppUrl} from '../utils/format';

interface AboutContactPageProps {
  initialSection?: 'sobre' | 'contato';
}

export function AboutContactPage({initialSection = 'sobre'}: AboutContactPageProps) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [assunto, setAssunto] = useState('Solicitar agendamento de visita privada');
  const [mensagem, setMensagem] = useState('');
  const [submittedProtocol, setSubmittedProtocol] = useState<string | null>(null);

  useEffect(() => {
    if (initialSection === 'contato') {
      const el = document.getElementById('contato');
      if (el) {
        setTimeout(() => el.scrollIntoView({behavior: 'smooth'}), 80);
      }
    }
  }, [initialSection]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(10000 + Math.random() * 89999);
    setSubmittedProtocol(`VM-${randomCode}`);
    trackEvent('submit_contact', {assunto});
  };

  const resetForm = () => {
    setNome('');
    setEmail('');
    setTelefone('');
    setMensagem('');
    setSubmittedProtocol(null);
  };

  return (
    <div>
      {/* About Hero Section */}
      <section className="bg-zinc-950 text-white">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.22em] text-zinc-400 uppercase">
                Sobre Nós · Vértice Motors
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-5xl">
                Rigor técnico, exclusividade e discrição em cada entrega.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-zinc-300">
                Concessionária multimarcas dedicada à curadoria de automóveis esportivos, luxo e edição limitada à pronta entrega e sob encomenda, unindo atendimento consultivo e transparência técnica.
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-px border border-zinc-800 bg-zinc-800 md:grid-cols-3">
            <div className="bg-zinc-950 p-7">
              <p className="font-mono text-2xl font-medium text-zinc-200 tabular-nums">180+</p>
              <p className="mt-2 text-sm font-medium text-white">Itens de inspeção mecânica</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Verificação completa de pintura por micrômetro, histórico eletrônico de módulo e geometria de chassi.
              </p>
            </div>
            <div className="bg-zinc-950 p-7">
              <p className="font-mono text-2xl font-medium text-zinc-200 tabular-nums">
                Pronta Entrega & Sob Medida
              </p>
              <p className="mt-2 text-sm font-medium text-white">Duas frentes de atendimento</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Showroom privativo nos Jardins e serviço dedicado para localizar qualquer marca ou configuração fora do acervo.
              </p>
            </div>
            <div className="bg-zinc-950 p-7">
              <p className="font-mono text-2xl font-medium text-zinc-200 tabular-nums">27 Estados</p>
              <p className="mt-2 text-sm font-medium text-white">Logística segurada nacional</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Entrega em caminhão-baú fechado diretamente na residência ou hangar do cliente em todo o território nacional.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Exclusive Service Section */}
      <section id="contato" className="mx-auto max-w-[1440px] scroll-mt-20 px-4 py-16 sm:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Contact Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.2em] text-zinc-500 uppercase">
              Atendimento Exclusivo
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
              Solicite agendamento ou atendimento personalizado
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-600">
              Agende uma visita privativa ao nosso showroom, solicite a busca de um veículo específico via Google Forms ou converse diretamente com nossa equipe pelo WhatsApp.
            </p>

            <div className="mt-8 space-y-5 border-t border-zinc-200 pt-8 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-zinc-700" />
                <div>
                  <p className="font-medium text-zinc-950">Endereço do Showroom</p>
                  <p className="mt-0.5 text-zinc-600">{DEALERSHIP_INFO.endereco}</p>
                  <p className="text-xs text-zinc-500">CEP {DEALERSHIP_INFO.cep}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-zinc-700" />
                <div>
                  <p className="font-medium text-zinc-950">Horário de Atendimento</p>
                  <p className="mt-0.5 text-zinc-600">{DEALERSHIP_INFO.horario}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-zinc-700" />
                <div>
                  <p className="font-medium text-zinc-950">Telefones</p>
                  <p className="mt-0.5 text-zinc-600">
                    Fixo: {DEALERSHIP_INFO.telefoneExibicao}
                    <br />
                    WhatsApp: {DEALERSHIP_INFO.whatsappExibicao}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-zinc-700" />
                <div>
                  <p className="font-medium text-zinc-950">E-mail</p>
                  <p className="mt-0.5 text-zinc-600">{DEALERSHIP_INFO.email}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={DEALERSHIP_INFO.googleFormsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_interest_form', {origin: 'pagina_contato'})}
                className="inline-flex items-center gap-2 bg-zinc-950 px-5 py-3.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 whitespace-nowrap"
              >
                Solicitar busca personalizada
                <ArrowUpRight className="h-4 w-4 text-zinc-300" />
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Olá! Gostaria de falar com a equipe da Vértice Motors nos Jardins.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_whatsapp', {origin: 'pagina_contato'})}
                className="inline-flex items-center gap-2 border border-zinc-950 bg-white px-5 py-3.5 text-xs font-medium text-zinc-950 transition-colors hover:bg-zinc-100 whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" />
                Conversar no WhatsApp
              </a>
            </div>
          </div>

          {/* Contact / Visit Request Form */}
          <div className="border border-zinc-200 bg-white p-6 sm:p-10 lg:col-span-7">
            <h3 className="font-display text-2xl font-semibold text-zinc-950">
              Agendamento de Visita e Contato
            </h3>
            <p className="mt-1 text-sm text-zinc-600">
              Envie sua solicitação de visita ou atendimento exclusivo.
            </p>

            {submittedProtocol ? (
              <div className="mt-8 border border-zinc-200 bg-zinc-50 p-6">
                <div className="flex items-center gap-2.5 text-zinc-950">
                  <Check className="h-5 w-5 text-zinc-950" />
                  <h4 className="font-display text-xl font-semibold">
                    Registro demonstrativo concluído
                  </h4>
                </div>
                <p className="mt-2 text-sm text-zinc-600">
                  Obrigado, <span className="font-medium text-zinc-950">{nome}</span>. Sua solicitação foi registrada nesta demonstração sob o código{' '}
                  <span className="font-mono font-medium text-zinc-950">{submittedProtocol}</span>. Para registrar uma demanda real, utilize o nosso Google Forms oficial.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-6 border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-950 transition-colors hover:border-zinc-950 cursor-pointer"
                >
                  Enviar nova solicitação
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-nome"
                      className="block text-xs font-medium tracking-wider text-zinc-600 uppercase"
                    >
                      Nome completo
                    </label>
                    <input
                      id="contact-nome"
                      type="text"
                      required
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      placeholder="Ex.: Ricardo Almeida"
                      className="mt-1.5 w-full border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-telefone"
                      className="block text-xs font-medium tracking-wider text-zinc-600 uppercase"
                    >
                      Telefone / WhatsApp
                    </label>
                    <input
                      id="contact-telefone"
                      type="tel"
                      required
                      value={telefone}
                      onChange={(e) => setTelefone(e.target.value)}
                      placeholder="(11) 99999-0000"
                      className="mt-1.5 w-full border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium tracking-wider text-zinc-600 uppercase"
                    >
                      E-mail
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nome@empresa.com.br"
                      className="mt-1.5 w-full border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-assunto"
                      className="block text-xs font-medium tracking-wider text-zinc-600 uppercase"
                    >
                      Finalidade
                    </label>
                    <select
                      id="contact-assunto"
                      value={assunto}
                      onChange={(e) => setAssunto(e.target.value)}
                      className="mt-1.5 w-full border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
                    >
                      <option value="Solicitar agendamento de visita privada">
                        Solicitar agendamento de visita privada
                      </option>
                      {VEHICLES.map((v) => (
                        <option key={v.id} value={`${v.marca} ${v.modelo} (${v.ano})`}>
                          Visita para {v.marca} {v.modelo} ({v.ano})
                        </option>
                      ))}
                      <option value="Curadoria de veículo fora do catálogo">
                        Curadoria de veículo fora do catálogo
                      </option>
                      <option value="Avaliação de veículo na troca">
                        Avaliação de veículo na troca
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-mensagem"
                    className="block text-xs font-medium tracking-wider text-zinc-600 uppercase"
                  >
                    Mensagem e data de preferência
                  </label>
                  <textarea
                    id="contact-mensagem"
                    rows={4}
                    required
                    value={mensagem}
                    onChange={(e) => setMensagem(e.target.value)}
                    placeholder="Informe data/horário desejados para visita, veículo de interesse ou detalhes do seu pedido..."
                    className="mt-1.5 w-full border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-zinc-500">
                    Projeto demonstrativo — formulário local ilustrativo. Para atendimento oficial, utilize o Google Forms.
                  </p>
                  <button
                    type="submit"
                    className="bg-zinc-950 px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-800 whitespace-nowrap cursor-pointer"
                  >
                    Enviar Solicitação
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
