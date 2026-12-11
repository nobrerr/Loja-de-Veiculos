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
      className="fixed right-4 bottom-4 z-30 inline-flex h-11 items-center gap-2.5 border border-[#20232A] bg-[#101114] px-4 text-xs font-semibold tracking-wide text-[#F5F5F5] uppercase transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#C5F542] sm:right-6 sm:bottom-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5F542]"
    >
      <MessageCircle className="h-4 w-4 shrink-0 text-[#C5F542]" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp Concierge</span>
    </a>
  );
}
