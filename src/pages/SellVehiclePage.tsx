import {ArrowUpRight, Check, MessageCircle, Shield} from 'lucide-react';
import {FormEvent, useState} from 'react';
import {EDITORIAL_ASSETS} from '../data/editorialAssets';
import {DEALERSHIP_INFO} from '../data/vehicles';
import {trackEvent} from '../utils/analytics';
import {buildWhatsAppUrl} from '../utils/format';

type SellMode = 'direta' | 'consignacao';

export function SellVehiclePage() {
  const [mode, setMode] = useState<SellMode>('direta');
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [marcaModelo, setMarcaModelo] = useState('');
  const [ano, setAno] = useState('');
  const [quilometragem, setQuilometragem] = useState('');
  const [observacoes, setObservacoes] = useState('');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const code = Math.floor(1000 + Math.random() * 8999);
    setSubmittedCode(`AV-${code}`);
    trackEvent('submit_sell_vehicle', {modelo: marcaModelo, modalidade: mode});
  };

  const resetForm = () => {
    setNome('');
    setTelefone('');
    setMarcaModelo('');
    setAno('');
    setQuilometragem('');
    setObservacoes('');
    setSubmittedCode(null);
  };

  return (
    <div className="bg-[#F5F5F5] text-[#101114]">
      {/* Dark Architectural Header */}
      <section className="bg-[#101114] text-[#F5F5F5]">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#C5F542] uppercase">
                Consignação Privada & Compra Direta
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#F5F5F5] [text-wrap:balance] sm:text-5xl lg:text-6xl">
                Venda seu veículo com critério de galeria
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#B4BAC4]">
                Atendimento dedicado para proprietários que buscam liquidez imediata, consignação discreta ou utilização do automóvel atual como entrada em qualquer exemplar do acervo Vértice Motors.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/9] overflow-hidden border border-[#20232A] bg-[#20232A]">
                <img
                  src={EDITORIAL_ASSETS.cockpitCarbon}
                  alt="Inspeção e preparação em padrão de galeria"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101114]/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-3">
                  <span className="bg-[#C5F542] px-2.5 py-1 font-condensed text-[11px] font-bold tracking-[0.16em] text-[#101114] uppercase">
                    Laudo Presencial
                  </span>
                  <span className="font-condensed text-xs tracking-wider text-[#F5F5F5] uppercase">
                    180+ Pontos Verificados
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Split Workbench */}
      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Interactive Modality Switcher & Pillars */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#20232A] uppercase">
                Modalidades de Negociação
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#101114]">
                Avaliação técnica presencial e transparência total
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#20232A]/80">
                Não geramos cotações genéricas automatizadas: cada proposta considera configuração de fábrica, histórico de revisões e estado real após vistoria técnica.
              </p>
            </div>

            {/* Interactive Mode Toggle */}
            <div className="grid grid-cols-2 border border-[#101114] bg-white">
              <button
                type="button"
                onClick={() => setMode('direta')}
                className={`px-4 py-3.5 text-left text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                  mode === 'direta'
                    ? 'bg-[#101114] text-[#C5F542]'
                    : 'bg-white text-[#101114] hover:bg-[#F5F5F5]'
                }`}
              >
                01 · Compra Direta
              </button>
              <button
                type="button"
                onClick={() => setMode('consignacao')}
                className={`px-4 py-3.5 text-left text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                  mode === 'consignacao'
                    ? 'bg-[#101114] text-[#C5F542]'
                    : 'bg-white text-[#101114] hover:bg-[#F5F5F5]'
                }`}
              >
                02 · Consignação Privada
              </button>
            </div>

            {mode === 'direta' ? (
              <div className="border border-[#20232A] bg-[#101114] p-6 text-[#F5F5F5]">
                <p className="font-condensed text-xs font-semibold tracking-[0.2em] text-[#C5F542] uppercase">
                  Liquidez Imediata ou Troca
                </p>
                <p className="mt-2 font-display text-xl font-semibold">
                  Transferência direta mediante laudo presencial
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#B4BAC4]">
                  Após inspeção técnica nos Jardins ou em domicílio, formalizamos o pagamento à vista ou aplicamos o valor integral como parte de entrada na aquisição de qualquer exemplar do catálogo.
                </p>
              </div>
            ) : (
              <div className="border border-[#20232A] bg-[#101114] p-6 text-[#F5F5F5]">
                <p className="font-condensed text-xs font-semibold tracking-[0.2em] text-[#C5F542] uppercase">
                  Exposição & Carteira Privada
                </p>
                <p className="mt-2 font-display text-xl font-semibold">
                  Curadoria fotográfica e intermediação discreta
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#B4BAC4]">
                  Seu veículo recebe preparação estética detalhada, ensaio em estúdio e apresentação qualificada à nossa base de colecionadores com sigilo total dos dados proprietários.
                </p>
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={buildWhatsAppUrl(
                  'Olá! Tenho interesse em avaliar e negociar meu veículo com a Vértice Motors.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_whatsapp', {origin: 'venda_seu_veiculo'})}
                className="inline-flex h-12 items-center gap-2 bg-[#101114] px-5 text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase transition-colors hover:bg-[#20232A] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-[#C5F542]" />
                Falar via WhatsApp
              </a>
              <a
                href={DEALERSHIP_INFO.googleFormsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_interest_form', {origin: 'venda_seu_veiculo'})}
                className="inline-flex h-12 items-center gap-2 border border-[#101114] bg-white px-5 text-xs font-semibold tracking-wider text-[#101114] uppercase transition-colors hover:bg-[#101114] hover:text-[#F5F5F5] whitespace-nowrap"
              >
                Solicitar busca personalizada
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right: Intake Form */}
          <div className="border border-[#B4BAC4]/45 bg-white p-6 sm:p-10 lg:col-span-7">
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-[#20232A] uppercase">
              <Shield className="h-3.5 w-3.5" />
              Registro Demonstrativo ·{' '}
              {mode === 'direta' ? 'Compra Direta / Troca' : 'Consignação Privada'}
            </div>
            <h3 className="mt-2 font-display text-2xl font-semibold text-[#101114]">
              Envie os dados do seu automóvel
            </h3>
            <p className="mt-1 text-sm text-[#20232A]/75">
              Nossa mesa técnica agendará contato e vistoria presencial para apresentação de condições reais.
            </p>

            {submittedCode ? (
              <div className="mt-8 border border-[#20232A] bg-[#101114] p-7 text-[#F5F5F5]">
                <div className="flex items-center gap-2.5">
                  <Check className="h-5 w-5 text-[#C5F542]" />
                  <h4 className="font-display text-xl font-semibold">
                    Registro demonstrativo concluído ({submittedCode})
                  </h4>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#B4BAC4]">
                  Os dados do veículo <strong className="text-[#F5F5F5]">{marcaModelo}</strong> ({ano}) foram registrados nesta demonstração sob modalidade{' '}
                  <strong className="text-[#C5F542]">
                    {mode === 'direta' ? 'Compra Direta' : 'Consignação Privada'}
                  </strong>
                  . Para atendimento imediato em um fluxo real, utilize também o nosso canal de WhatsApp.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-6 border border-[#B4BAC4]/40 px-4 py-2.5 text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase transition-colors hover:border-[#C5F542] hover:text-[#C5F542] cursor-pointer"
                >
                  Registrar outro veículo
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="sell-nome"
                      className="block text-[11px] font-semibold tracking-[0.16em] text-[#20232A] uppercase"
                    >
                      Seu nome
                    </label>
                    <input
                      id="sell-nome"
                      type="text"
                      required
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      placeholder="Nome completo"
                      className="mt-1.5 w-full border border-[#B4BAC4]/60 bg-[#F5F5F5]/40 px-3.5 py-2.5 text-sm text-[#101114] placeholder:text-[#20232A]/40 focus:border-[#101114] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="sell-telefone"
                      className="block text-[11px] font-semibold tracking-[0.16em] text-[#20232A] uppercase"
                    >
                      Telefone / WhatsApp
                    </label>
                    <input
                      id="sell-telefone"
                      type="tel"
                      required
                      value={telefone}
                      onChange={(e) => setTelefone(e.target.value)}
                      placeholder="(11) 99999-0000"
                      className="mt-1.5 w-full border border-[#B4BAC4]/60 bg-[#F5F5F5]/40 px-3.5 py-2.5 text-sm text-[#101114] placeholder:text-[#20232A]/40 focus:border-[#101114] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="sell-modelo"
                      className="block text-[11px] font-semibold tracking-[0.16em] text-[#20232A] uppercase"
                    >
                      Marca e modelo
                    </label>
                    <input
                      id="sell-modelo"
                      type="text"
                      required
                      value={marcaModelo}
                      onChange={(e) => setMarcaModelo(e.target.value)}
                      placeholder="Ex.: Porsche Macan GTS"
                      className="mt-1.5 w-full border border-[#B4BAC4]/60 bg-[#F5F5F5]/40 px-3.5 py-2.5 text-sm text-[#101114] placeholder:text-[#20232A]/40 focus:border-[#101114] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="sell-ano"
                      className="block text-[11px] font-semibold tracking-[0.16em] text-[#20232A] uppercase"
                    >
                      Ano
                    </label>
                    <input
                      id="sell-ano"
                      type="text"
                      required
                      value={ano}
                      onChange={(e) => setAno(e.target.value)}
                      placeholder="2023/2024"
                      className="mt-1.5 w-full border border-[#B4BAC4]/60 bg-[#F5F5F5]/40 px-3.5 py-2.5 text-sm text-[#101114] placeholder:text-[#20232A]/40 focus:border-[#101114] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="sell-km"
                      className="block text-[11px] font-semibold tracking-[0.16em] text-[#20232A] uppercase"
                    >
                      Quilometragem
                    </label>
                    <input
                      id="sell-km"
                      type="text"
                      required
                      value={quilometragem}
                      onChange={(e) => setQuilometragem(e.target.value)}
                      placeholder="Ex.: 12.000 km"
                      className="mt-1.5 w-full border border-[#B4BAC4]/60 bg-[#F5F5F5]/40 px-3.5 py-2.5 text-sm text-[#101114] placeholder:text-[#20232A]/40 focus:border-[#101114] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="sell-obs"
                    className="block text-[11px] font-semibold tracking-[0.16em] text-[#20232A] uppercase"
                  >
                    Configuração e observações
                  </label>
                  <textarea
                    id="sell-obs"
                    rows={3}
                    value={observacoes}
                    onChange={(e) => setObservacoes(e.target.value)}
                    placeholder="Cor externa, blindagem, histórico de revisões ou interesse em troca..."
                    className="mt-1.5 w-full border border-[#B4BAC4]/60 bg-[#F5F5F5]/40 px-3.5 py-2.5 text-sm text-[#101114] placeholder:text-[#20232A]/40 focus:border-[#101114] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F5F5] pt-4">
                  <p className="text-xs text-[#20232A]/70">
                    Projeto demonstrativo — envio simulado localmente sem emissão de proposta automática.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex h-12 items-center bg-[#C5F542] px-6 text-xs font-bold tracking-wider text-[#101114] uppercase transition-colors hover:bg-[#d4fa6b] whitespace-nowrap cursor-pointer"
                  >
                    Solicitar Contato para Avaliação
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
