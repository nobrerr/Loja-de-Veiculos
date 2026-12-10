import {Check, Clock, Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import {FormEvent, useEffect, useState} from 'react';
import {DEALERSHIP_INFO, VEHICLES} from '../data/vehicles';
import {buildWhatsAppUrl} from '../utils/format';

interface AboutContactPageProps {
  initialSection?: 'sobre' | 'contato';
}

export function AboutContactPage({initialSection = 'sobre'}: AboutContactPageProps) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [assunto, setAssunto] = useState('Interesse em veículo do catálogo');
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
        <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.2em] text-zinc-400 uppercase">
                Sobre a Vértice Motors
              </p>
              <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-5xl">
                Rigor técnico e discrição em cada entrega.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-zinc-300">
                Fundada em São Paulo, a Vértice Motors nasceu com o propósito de elevar o padrão de compra e venda de automóveis esportivos, blindados e utilitários de alto luxo no Brasil.
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-px border border-zinc-800 bg-zinc-800 md:grid-cols-3">
            <div className="bg-zinc-950 p-7">
              <p className="font-mono text-2xl font-medium text-white tabular-nums">180+</p>
              <p className="mt-2 text-sm font-medium text-zinc-200">Itens de inspeção mecânica</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Verificação completa de pintura por micrômetro, histórico eletrônico de módulo e geometria de chassi.
              </p>
            </div>
            <div className="bg-zinc-950 p-7">
              <p className="font-mono text-2xl font-medium text-white tabular-nums">12 Anos</p>
              <p className="mt-2 text-sm font-medium text-zinc-200">Experiência em mercado premium</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Consultores dedicados com atendimento exclusivo mediante agendamento nos Jardins.
              </p>
            </div>
            <div className="bg-zinc-950 p-7">
              <p className="font-mono text-2xl font-medium text-white tabular-nums">27 Estados</p>
              <p className="mt-2 text-sm font-medium text-zinc-200">Logística segurada nacional</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Entrega em caminhão fechado diretamente na residência ou hangar do cliente em todo o território nacional.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Showroom Section */}
      <section id="contato" className="mx-auto max-w-[1360px] scroll-mt-20 px-4 py-16 sm:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Contact Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.18em] text-zinc-500 uppercase">
              Showroom & Atendimento
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-950">
              Fale com nossa equipe
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-600">
              Agende uma visita privativa ao nosso showroom, solicite o laudo cautelar de qualquer unidade ou envie a ficha do seu seminovo para avaliação.
            </p>

            <div className="mt-8 space-y-5 border-t border-zinc-200 pt-8 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-zinc-950" />
                <div>
                  <p className="font-medium text-zinc-950">Endereço do Showroom</p>
                  <p className="mt-0.5 text-zinc-600">{DEALERSHIP_INFO.endereco}</p>
                  <p className="text-xs text-zinc-500">CEP {DEALERSHIP_INFO.cep}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-zinc-950" />
                <div>
                  <p className="font-medium text-zinc-950">Horário de Atendimento</p>
                  <p className="mt-0.5 text-zinc-600">{DEALERSHIP_INFO.horario}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-zinc-950" />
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
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-zinc-950" />
                <div>
                  <p className="font-medium text-zinc-950">E-mail</p>
                  <p className="mt-0.5 text-zinc-600">{DEALERSHIP_INFO.email}</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href={buildWhatsAppUrl(
                  'Olá! Gostaria de falar com a equipe da Vértice Motors nos Jardins.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-zinc-950 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" />
                Iniciar Conversa no WhatsApp
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="border border-zinc-200 bg-white p-6 sm:p-10 lg:col-span-7">
            <h3 className="font-display text-xl font-semibold text-zinc-950">
              Formulário de Contato
            </h3>
            <p className="mt-1 text-sm text-zinc-600">
              Preencha seus dados e retornaremos no mesmo dia útil.
            </p>

            {submittedProtocol ? (
              <div className="mt-8 border border-zinc-200 bg-zinc-50 p-6">
                <div className="flex items-center gap-2.5 text-zinc-950">
                  <Check className="h-5 w-5" />
                  <h4 className="font-display text-lg font-semibold">
                    Mensagem recebida com sucesso
                  </h4>
                </div>
                <p className="mt-2 text-sm text-zinc-600">
                  Obrigado, <span className="font-medium text-zinc-950">{nome}</span>. Seu atendimento foi registrado sob o protocolo{' '}
                  <span className="font-mono font-medium text-zinc-950">{submittedProtocol}</span>. Um consultor entrará em contato em breve pelo telefone {telefone}.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-6 border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-950 transition-colors hover:border-zinc-950 cursor-pointer"
                >
                  Enviar nova mensagem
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
                      Assunto
                    </label>
                    <select
                      id="contact-assunto"
                      value={assunto}
                      onChange={(e) => setAssunto(e.target.value)}
                      className="mt-1.5 w-full border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
                    >
                      <option value="Interesse em veículo do catálogo">
                        Interesse em veículo do catálogo
                      </option>
                      {VEHICLES.map((v) => (
                        <option key={v.id} value={`${v.marca} ${v.modelo} (${v.ano})`}>
                          {v.marca} {v.modelo} ({v.ano})
                        </option>
                      ))}
                      <option value="Avaliação de veículo na troca">
                        Avaliação de veículo na troca
                      </option>
                      <option value="Agendamento de visita privada">
                        Agendamento de visita privada
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-mensagem"
                    className="block text-xs font-medium tracking-wider text-zinc-600 uppercase"
                  >
                    Mensagem
                  </label>
                  <textarea
                    id="contact-mensagem"
                    rows={4}
                    required
                    value={mensagem}
                    onChange={(e) => setMensagem(e.target.value)}
                    placeholder="Informe sua preferência de contato, veículo de interesse ou detalhes para proposta..."
                    className="mt-1.5 w-full border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-zinc-500">
                    Demonstração interativa — nenhum dado é enviado a servidores externos.
                  </p>
                  <button
                    type="submit"
                    className="bg-zinc-950 px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-800 whitespace-nowrap cursor-pointer"
                  >
                    Enviar Mensagem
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
