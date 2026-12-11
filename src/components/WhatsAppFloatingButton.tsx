import {MessageCircle} from 'lucide-react';
import {Vehicle} from '../data/vehicles';
import {trackEvent} from '../utils/analytics';
import {buildWhatsAppUrl, formatBRL} from '../utils/format';

interface WhatsAppFloatingButtonProps {
  activeVehicle?: Vehicle;
}

export function WhatsAppFloatingButton({activeVehicle}: WhatsAppFloatingButtonProps) {
  const message = activeVehicle
    ? `Olá! Tenho interesse no ${activeVehicle.marca} ${activeVehicle.modelo} ${activeVehicle.ano} (${formatBRL(activeVehicle.preco)}) que vi no site da Vértice Motors.`
    : 'Olá! Gostaria de atendimento personalizado com um consultor da Vértice Motors.';

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackEvent('click_whatsapp', {
          origin: 'floating_button',
          vehicle: activeVehicle ? `${activeVehicle.marca} ${activeVehicle.modelo}` : undefined,
        })
      }
      aria-label="Falar com a Vértice Motors via WhatsApp"
      className="fixed right-4 bottom-4 z-30 inline-flex h-11 items-center gap-2.5 border border-zinc-700 bg-zinc-950 px-4 text-xs font-medium text-white shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:border-zinc-400 hover:bg-zinc-900 sm:right-6 sm:bottom-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
    >
      <MessageCircle className="h-4 w-4 shrink-0 text-zinc-300" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp Consultor</span>
    </a>
  );
}
