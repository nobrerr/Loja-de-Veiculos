import {ArrowUpRight, Check, MessageCircle, Shield} from 'lucide-react';
import {FormEvent, useState} from 'react';
import {DEALERSHIP_INFO} from '../data/vehicles';
import {trackEvent} from '../utils/analytics';
import {buildWhatsAppUrl} from '../utils/format';

export function SellVehiclePage() {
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
    trackEvent('submit_sell_vehicle', {modelo: marcaModelo});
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
    <div>
      <section className="bg-zinc-950 text-white">
        <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-8 lg:py-20">
          <p className="text-xs font-medium tracking-[0.2em] text-zinc-400 uppercase">
            Consignação & Compra Direta
          </p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-5xl">
            Venda seu veículo
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300">
            Atendimento personalizado para proprietários que desejam vender, consignar ou negociar automóveis de alto padrão na troca com segurança jurídica, discrição e apresentação em padrão de galeria.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1360px] px-4 py-14 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Proposal Pillars */}
          <div className="space-y-6 lg:col-span-5">
            <h2 className="font-display text-3xl font-semibold text-zinc-950">
              Avaliação técnica presencial e negociação transparente
            </h2>
            <p className="text-sm leading-relaxed text-zinc-600">
              Não emitimos estimativas automáticas genéricas: cada proposta é construída após análise real da configuração, histórico de revisões e vistoria técnica realizada por nossa equipe.
            </p>

            <div className="space-y-4 border-t border-zinc-200 pt-6">
              <div className="border border-zinc-200 bg-white p-5">
                <p className="font-mono text-xs text-zinc-500">01 · Compra Direta ou Troca</p>
                <p className="mt-1.5 text-sm font-medium text-zinc-950">
                  Liquidez ágil mediante laudo presencial
                </p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                  Pagamento imediato após validação documental ou utilização do veículo como entrada em qualquer unidade do acervo.
                </p>
              </div>
              <div className="border border-zinc-200 bg-white p-5">
                <p className="font-mono text-xs text-zinc-500">02 · Consignação Privada</p>
                <p className="mt-1.5 text-sm font-medium text-zinc-950">
                  Exposição curada e carteira de colecionadores
                </p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                  Produção fotográfica dedicada, divulgação qualificada e condução integral da negociação com proteção da sua privacidade.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={buildWhatsAppUrl('Olá! Tenho interesse em avaliar e negociar meu veículo com a Vértice Motors.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_whatsapp', {origin: 'venda_seu_veiculo'})}
                className="inline-flex items-center gap-2 bg-zinc-950 px-5 py-3 text-xs font-medium text-white transition-colors hover:bg-zinc-800 whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-zinc-300" />
                Falar via WhatsApp
              </a>
              <a
                href={DEALERSHIP_INFO.googleFormsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_interest_form', {origin: 'venda_seu_veiculo'})}
                className="inline-flex items-center gap-2 border border-zinc-300 bg-white px-5 py-3 text-xs font-medium text-zinc-950 transition-colors hover:border-zinc-950 whitespace-nowrap"
              >
                Solicitar busca personalizada
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Vehicle Intake Form */}
          <div className="border border-zinc-200 bg-white p-6 sm:p-10 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-zinc-500 uppercase">
              <Shield className="h-3.5 w-3.5" />
              Registro Demonstrativo para Contato
            </div>
            <h3 className="mt-2 font-display text-2xl font-semibold text-zinc-950">
              Envie os dados do seu automóvel
            </h3>
            <p className="mt-1 text-sm text-zinc-600">
              Nossa equipe agendará uma conversa e vistoria presencial para apresentação de condições reais.
            </p>

            {submittedCode ? (
              <div className="mt-8 border border-zinc-200 bg-zinc-50 p-6">
                <div className="flex items-center gap-2 text-zinc-950">
                  <Check className="h-5 w-5 text-zinc-950" />
                  <h4 className="font-display text-xl font-semibold">
                    Registro demonstrativo concluído ({submittedCode})
                  </h4>
                </div>
                <p className="mt-2 text-sm text-zinc-600">
                  Os dados do veículo <strong className="text-zinc-950">{marcaModelo}</strong> ({ano}) foram registrados nesta demonstração. Para atendimento imediato em um fluxo real, utilize também o nosso canal de WhatsApp.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-5 border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-950 transition-colors hover:border-zinc-950 cursor-pointer"
                >
                  Registrar outro veículo
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="sell-nome"
                      className="block text-xs font-medium tracking-wider text-zinc-600 uppercase"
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
                      className="mt-1.5 w-full border border-zinc-300 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="sell-telefone"
                      className="block text-xs font-medium tracking-wider text-zinc-600 uppercase"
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
                      className="mt-1.5 w-full border border-zinc-300 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="sm:col-span-1">
                    <label
                      htmlFor="sell-modelo"
                      className="block text-xs font-medium tracking-wider text-zinc-600 uppercase"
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
                      className="mt-1.5 w-full border border-zinc-300 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="sell-ano"
                      className="block text-xs font-medium tracking-wider text-zinc-600 uppercase"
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
                      className="mt-1.5 w-full border border-zinc-300 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="sell-km"
                      className="block text-xs font-medium tracking-wider text-zinc-600 uppercase"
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
                      className="mt-1.5 w-full border border-zinc-300 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="sell-obs"
                    className="block text-xs font-medium tracking-wider text-zinc-600 uppercase"
                  >
                    Configuração e observações
                  </label>
                  <textarea
                    id="sell-obs"
                    rows={3}
                    value={observacoes}
                    onChange={(e) => setObservacoes(e.target.value)}
                    placeholder="Cor externa, blindagem, histórico de revisões ou interesse em troca..."
                    className="mt-1.5 w-full border border-zinc-300 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-zinc-500">
                    Projeto demonstrativo — envio simulado localmente sem emissão de proposta comercial automática.
                  </p>
                  <button
                    type="submit"
                    className="bg-zinc-950 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-800 whitespace-nowrap cursor-pointer"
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
