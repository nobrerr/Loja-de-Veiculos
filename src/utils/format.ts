import {DEALERSHIP_INFO} from '../data/vehicles';

export function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatBRLDetailed(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatKm(km: number): string {
  if (km === 0) return '0 km';
  return `${new Intl.NumberFormat('pt-BR').format(km)} km`;
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${DEALERSHIP_INFO.whatsappNumero}?text=${encoded}`;
}

export interface FinancingResult {
  valorFinanciado: number;
  valorParcela: number;
  totalPago: number;
  totalJuros: number;
  cetAnualEstimado: number;
}

export function calculateFinancing(
  valorVeiculo: number,
  valorEntrada: number,
  prazoMeses: number,
  taxaMensalPercent: number
): FinancingResult {
  const principal = Math.max(0, valorVeiculo - valorEntrada);
  if (principal === 0 || prazoMeses <= 0) {
    return {
      valorFinanciado: 0,
      valorParcela: 0,
      totalPago: valorEntrada,
      totalJuros: 0,
      cetAnualEstimado: 0,
    };
  }

  const i = taxaMensalPercent / 100;
  const factor = Math.pow(1 + i, prazoMeses);
  const pmt = (principal * i * factor) / (factor - 1);
  const totalParcelas = pmt * prazoMeses;
  const totalJuros = Math.max(0, totalParcelas - principal);
  const totalPago = valorEntrada + totalParcelas;
  // Approximate CET incorporating IOF/TAC factor (~1.08x nominal annual rate)
  const taxaAnualNominal = (Math.pow(1 + i, 12) - 1) * 100;
  const cetAnualEstimado = taxaAnualNominal * 1.09;

  return {
    valorFinanciado: principal,
    valorParcela: pmt,
    totalPago,
    totalJuros,
    cetAnualEstimado,
  };
}
