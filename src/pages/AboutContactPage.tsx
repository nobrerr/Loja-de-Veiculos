import {ArrowUpRight, Check, Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck} from 'lucide-react';
import {FormEvent, useState} from 'react';
import {EDITORIAL_ASSETS} from '../data/editorialAssets';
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

  const isContactFirst = initialSection === 'contato';

  const contactSection = (
    <section
      id="contato"
      className="bg-[#F5F5F5] text-[#101114] scroll-mt-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Contact Info */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#20232A] uppercase">
              Atendimento Exclusivo · Jardins
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#101114] sm:text-4xl">
              Agende uma visita privativa ou atendimento sob medida
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#20232A]/80">
              Recebemos clientes em horário agendado em nosso showroom dos Jardins. Você também pode iniciar uma busca personalizada via Google Forms ou conversar agora mesmo pelo WhatsApp.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#B4BAC4]/45 pt-8 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#101114]" />
                <div>
                  <p className="font-semibold text-[#101114]">Endereço do Showroom</p>
                  <p className="mt-0.5 text-[#20232A]/85">{DEALERSHIP_INFO.endereco}</p>
                  <p className="font-condensed text-xs tracking-wider text-[#20232A]/60 uppercase">
                    CEP {DEALERSHIP_INFO.cep}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#101114]" />
                <div>
                  <p className="font-semibold text-[#101114]">Horário de Atendimento</p>
                  <p className="mt-0.5 text-[#20232A]/85">{DEALERSHIP_INFO.horario}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#101114]" />
                <div>
                  <p className="font-semibold text-[#101114]">Telefones Diretos</p>
                  <p className="mt-0.5 font-condensed text-base font-medium text-[#20232A] tabular-nums">
                    Fixo: {DEALERSHIP_INFO.telefoneExibicao}
                    <br />
                    WhatsApp: {DEALERSHIP_INFO.whatsappExibicao}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#101114]" />
                <div>
                  <p className="font-semibold text-[#101114]">E-mail Concierge</p>
                  <p className="mt-0.5 text-[#20232A]/85">{DEALERSHIP_INFO.email}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={DEALERSHIP_INFO.googleFormsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_interest_form', {origin: 'pagina_contato'})}
                className="inline-flex h-12 items-center gap-2 bg-[#101114] px-5 text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase transition-colors hover:bg-[#20232A] whitespace-nowrap"
              >
                Solicitar busca personalizada
                <ArrowUpRight className="h-4 w-4 text-[#C5F542]" />
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Olá! Gostaria de falar com a equipe da Vértice Motors nos Jardins.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_whatsapp', {origin: 'pagina_contato'})}
                className="inline-flex h-12 items-center gap-2 border border-[#101114] bg-white px-5 text-xs font-semibold tracking-wider text-[#101114] uppercase transition-colors hover:bg-[#101114] hover:text-[#F5F5F5] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" />
                Conversar no WhatsApp
              </a>
            </div>
          </div>

          {/* Contact / Visit Request Form */}
          <div className="border border-[#B4BAC4]/45 bg-white p-6 sm:p-10 lg:col-span-7">
            <h3 className="font-display text-2xl font-semibold text-[#101114]">
              Agendamento de Visita e Contato
            </h3>
            <p className="mt-1 text-sm text-[#20232A]/75">
              Envie sua solicitação de visita ou atendimento exclusivo.
            </p>

            {submittedProtocol ? (
              <div className="mt-8 border border-[#20232A] bg-[#101114] p-7 text-[#F5F5F5]">
                <div className="flex items-center gap-2.5">
                  <Check className="h-5 w-5 text-[#C5F542]" />
                  <h4 className="font-display text-xl font-semibold">
                    Registro demonstrativo concluído
                  </h4>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#B4BAC4]">
                  Obrigado, <span className="font-medium text-[#F5F5F5]">{nome}</span>. Sua solicitação foi registrada nesta demonstração sob o código{' '}
                  <span className="font-condensed text-base font-semibold text-[#C5F542]">
                    {submittedProtocol}
                  </span>
                  . Para registrar uma demanda real, utilize o nosso Google Forms oficial.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-6 border border-[#B4BAC4]/40 px-4 py-2.5 text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase transition-colors hover:border-[#C5F542] hover:text-[#C5F542] cursor-pointer"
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
                      className="block text-[11px] font-semibold tracking-[0.16em] text-[#20232A] uppercase"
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
                      className="mt-1.5 w-full border border-[#B4BAC4]/60 bg-[#F5F5F5]/40 px-3.5 py-2.5 text-sm text-[#101114] placeholder:text-[#20232A]/40 focus:border-[#101114] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-telefone"
                      className="block text-[11px] font-semibold tracking-[0.16em] text-[#20232A] uppercase"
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
                      className="mt-1.5 w-full border border-[#B4BAC4]/60 bg-[#F5F5F5]/40 px-3.5 py-2.5 text-sm text-[#101114] placeholder:text-[#20232A]/40 focus:border-[#101114] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-semibold tracking-[0.16em] text-[#20232A] uppercase"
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
                      className="mt-1.5 w-full border border-[#B4BAC4]/60 bg-[#F5F5F5]/40 px-3.5 py-2.5 text-sm text-[#101114] placeholder:text-[#20232A]/40 focus:border-[#101114] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-assunto"
                      className="block text-[11px] font-semibold tracking-[0.16em] text-[#20232A] uppercase"
                    >
                      Finalidade
                    </label>
                    <select
                      id="contact-assunto"
                      value={assunto}
                      onChange={(e) => setAssunto(e.target.value)}
                      className="mt-1.5 w-full border border-[#B4BAC4]/60 bg-[#F5F5F5]/40 px-3.5 py-2.5 text-sm text-[#101114] focus:border-[#101114] focus:bg-white focus:outline-none"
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
                    className="block text-[11px] font-semibold tracking-[0.16em] text-[#20232A] uppercase"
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
                    className="mt-1.5 w-full border border-[#B4BAC4]/60 bg-[#F5F5F5]/40 px-3.5 py-2.5 text-sm text-[#101114] placeholder:text-[#20232A]/40 focus:border-[#101114] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F5F5] pt-4">
                  <p className="text-xs text-[#20232A]/70">
                    Projeto demonstrativo — formulário local ilustrativo. Para demanda oficial, utilize o Google Forms.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex h-12 items-center bg-[#C5F542] px-7 text-xs font-bold tracking-wider text-[#101114] uppercase transition-colors hover:bg-[#d4fa6b] whitespace-nowrap cursor-pointer"
                  >
                    Enviar Solicitação
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );

  if (isContactFirst) {
    return (
      <div>
        {/* Distinct Contact-First Hero */}
        <section className="bg-[#101114] text-[#F5F5F5]">
          <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:py-16">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.24em] text-[#C5F542] uppercase">
                  Contato & Agendamento · Jardins
                </p>
                <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight [text-wrap:balance] sm:text-5xl lg:text-6xl">
                  Concierge Vértice Motors
                </h1>
              </div>
              <p className="max-w-lg text-sm leading-relaxed text-[#B4BAC4] sm:text-base">
                Atendimento reservado em São Paulo e entrega nacional em caminhão-baú fechado para exemplares em estoque ou pedidos de curadoria.
              </p>
            </div>
          </div>
        </section>

        {contactSection}

        {/* Compact Institutional Credentials Footer Strip */}
        <section className="bg-[#20232A] text-[#F5F5F5]">
          <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="border-l-2 border-[#C5F542] pl-5">
                <p className="font-condensed text-3xl font-semibold text-[#F5F5F5] tabular-nums">
                  180+ PONTOS
                </p>
                <p className="mt-1 text-sm font-medium">Inspeção Técnica & Micrômetro</p>
              </div>
              <div className="border-l-2 border-[#B4BAC4]/40 pl-5">
                <p className="font-condensed text-3xl font-semibold text-[#F5F5F5] tabular-nums">
                  {VEHICLES.length} MODELOS
                </p>
                <p className="mt-1 text-sm font-medium">Acervo Selecionado & Sob Encomenda</p>
              </div>
              <div className="border-l-2 border-[#B4BAC4]/40 pl-5">
                <p className="font-condensed text-3xl font-semibold text-[#F5F5F5] tabular-nums">
                  27 ESTADOS
                </p>
                <p className="mt-1 text-sm font-medium">Logística Fechada e Segurada</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      {/* About Hero Section */}
      <section className="bg-[#101114] text-[#F5F5F5]">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#C5F542] uppercase">
                Sobre Nós · Vértice Motors
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight [text-wrap:balance] sm:text-5xl lg:text-6xl">
                Rigor técnico, exclusividade e discrição em cada entrega.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#B4BAC4]">
                Concessionária multimarcas dedicada à curadoria de automóveis esportivos, luxo e edição limitada à pronta entrega e sob encomenda, unindo atendimento consultivo e transparência absoluta.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-[16/10] overflow-hidden border border-[#20232A] bg-[#20232A]">
                <img
                  src={EDITORIAL_ASSETS.showroom}
                  alt="Showroom arquitetônico Vértice Motors"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-px border border-[#20232A] bg-[#20232A] md:grid-cols-3">
            <div className="bg-[#101114] p-7">
              <p className="font-condensed text-4xl font-semibold text-[#C5F542] tabular-nums">
                180+
              </p>
              <p className="mt-2 font-display text-lg font-medium text-[#F5F5F5]">
                Itens de inspeção mecânica
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#B4BAC4]">
                Verificação completa de pintura por micrômetro, histórico eletrônico de módulo e geometria de chassi.
              </p>
            </div>
            <div className="bg-[#101114] p-7">
              <p className="font-condensed text-4xl font-semibold text-[#F5F5F5] tabular-nums">
                2 FRENTES
              </p>
              <p className="mt-2 font-display text-lg font-medium text-[#F5F5F5]">
                Pronta entrega & Sob medida
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#B4BAC4]">
                Showroom privativo nos Jardins e serviço dedicado para localizar qualquer marca ou configuração fora do acervo.
              </p>
            </div>
            <div className="bg-[#101114] p-7">
              <p className="font-condensed text-4xl font-semibold text-[#F5F5F5] tabular-nums">
                27 ESTADOS
              </p>
              <p className="mt-2 font-display text-lg font-medium text-[#F5F5F5]">
                Logística segurada nacional
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#B4BAC4]">
                Entrega em caminhão-baú fechado diretamente na residência ou hangar do cliente em todo o território nacional.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Showroom & Provenance Editorial Band */}
      <section className="bg-[#20232A] text-[#F5F5F5]">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden border border-[#101114] bg-[#101114]">
                <img
                  src={EDITORIAL_ASSETS.luxuryLeather}
                  alt="Acabamento artesanal inspecionado"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#C5F542] uppercase">
                <ShieldCheck className="h-4 w-4" />
                Procedência Documentada
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Cada automóvel passa por auditoria de histórico e estado antes de integrar o acervo
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#B4BAC4] sm:text-base">
                Da conservação do couro artesanal aos registros de revisão em concessionária oficial, nossa equipe atua com foco em preservação de valor patrimonial — seja para exemplares de uso executivo diário ou peças de coleção.
              </p>
            </div>
          </div>
        </div>
      </section>

      {contactSection}
    </div>
  );
}
