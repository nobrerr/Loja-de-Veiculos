import {CarFront} from 'lucide-react';
import {useState} from 'react';
import {Vehicle} from '../data/vehicles';

interface VehicleVisualStageProps {
  vehicle: Vehicle;
  className?: string;
  priority?: boolean;
  objectPosition?: string;
  scale?: number;
  monochrome?: boolean;
}

export function VehicleVisualStage({
  vehicle,
  className = '',
  priority = false,
  objectPosition = '50% 50%',
  scale = 1,
  monochrome = false,
}: VehicleVisualStageProps) {
  const [imgError, setImgError] = useState(false);

  if (vehicle.imagemPrincipal && !imgError) {
    return (
      <img
        src={vehicle.imagemPrincipal}
        alt={`${vehicle.marca} ${vehicle.modelo} ${vehicle.versao} ${vehicle.ano}`}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        style={{
          objectPosition,
          transform: scale !== 1 ? `scale(${scale})` : undefined,
        }}
        className={`h-full w-full object-cover ${
          monochrome ? 'grayscale contrast-125' : ''
        } ${className}`}
      />
    );
  }

  // Bespoke studio technical illustration for illustrative catalog models
  const silhueta = vehicle.dimensoes.silhueta;

  const renderSilhouettePath = () => {
    switch (silhueta) {
      case 'supercar':
        return (
          <path
            d="M54 166 L88 166 C94 138 134 138 140 166 L336 166 C342 138 382 138 388 166 L422 166 C434 166 438 154 432 142 L414 126 C382 114 338 106 292 104 L244 84 C198 80 156 88 122 114 L68 130 C52 136 46 150 50 160 Z"
            fill="url(#silverBody)"
            stroke="#e4e4e7"
            strokeWidth="1.6"
          />
        );
      case 'coupe':
        return (
          <path
            d="M64 166 L94 166 C100 138 138 138 144 166 L328 166 C334 138 372 138 378 166 L414 166 C424 166 428 156 424 146 L408 130 C382 116 344 110 302 106 L252 82 C210 78 166 84 132 108 L80 124 C64 130 58 146 62 160 Z"
            fill="url(#silverBody)"
            stroke="#e4e4e7"
            strokeWidth="1.6"
          />
        );
      case 'suv':
        return (
          <path
            d="M62 166 L94 166 C100 134 142 134 148 166 L324 166 C330 134 372 134 378 166 L416 166 C426 166 430 156 428 144 L420 96 C416 80 402 74 378 72 L198 70 C170 70 144 82 124 106 L74 118 C62 124 58 140 60 160 Z"
            fill="url(#silverBody)"
            stroke="#e4e4e7"
            strokeWidth="1.6"
          />
        );
      case 'offroad':
        return (
          <path
            d="M64 166 L96 166 C102 134 144 134 150 166 L322 166 C328 134 370 134 376 166 L414 166 C422 166 426 158 426 148 L422 86 C420 74 410 68 394 68 L192 68 C168 68 148 80 132 104 L76 112 C64 116 60 134 62 160 Z"
            fill="url(#silverBody)"
            stroke="#e4e4e7"
            strokeWidth="1.6"
          />
        );
      case 'wagon':
        return (
          <path
            d="M60 166 L92 166 C98 138 136 138 142 166 L328 166 C334 138 372 138 378 166 L418 166 C428 166 430 156 426 144 L416 110 C410 92 394 84 372 82 L206 80 C176 80 148 92 122 114 L74 128 C60 134 56 148 58 160 Z"
            fill="url(#silverBody)"
            stroke="#e4e4e7"
            strokeWidth="1.6"
          />
        );
      default:
        return (
          <path
            d="M60 166 L92 166 C98 138 136 138 142 166 L328 166 C334 138 372 138 378 166 L418 166 C428 166 432 156 426 144 L412 122 C386 110 348 104 308 100 L262 78 C214 74 166 80 128 106 L74 122 C60 128 56 144 58 160 Z"
            fill="url(#silverBody)"
            stroke="#e4e4e7"
            strokeWidth="1.6"
          />
        );
    }
  };

  if (imgError && !vehicle.imagemPrincipal) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-zinc-950 text-zinc-400">
        <CarFront className="h-8 w-8" />
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-zinc-950 p-5 text-white ${
        monochrome ? 'grayscale contrast-125' : ''
      } ${className}`}
    >
      {/* Subtle architectural overhead studio glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-zinc-300/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(255,255,255,0.09),transparent_68%)]"
      />

      <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.16em] text-zinc-400 uppercase">
        <span>{vehicle.marca}</span>
        <span>Ilustrativo</span>
      </div>

      <div className="relative z-10 my-auto flex items-center justify-center py-1">
        <svg
          viewBox="0 0 480 205"
          className="w-full max-w-[360px]"
          role="img"
          aria-label={`Representação ilustrativa de ${vehicle.marca} ${vehicle.modelo}`}
          style={{transform: scale !== 1 ? `scale(${scale})` : undefined}}
        >
          <defs>
            <linearGradient id="silverBody" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3f3f46" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#27272a" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#09090b" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <line x1="36" y1="170" x2="444" y2="170" stroke="#3f3f46" strokeWidth="1" />
          {renderSilhouettePath()}
          {/* Wheels */}
          <circle cx="118" cy="166" r="23" fill="#09090b" stroke="#e4e4e7" strokeWidth="1.5" />
          <circle cx="118" cy="166" r="11" fill="none" stroke="#a1a1aa" strokeWidth="1" />
          <circle cx="352" cy="166" r="23" fill="#09090b" stroke="#e4e4e7" strokeWidth="1.5" />
          <circle cx="352" cy="166" r="11" fill="none" stroke="#a1a1aa" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative z-10 flex items-end justify-between border-t border-zinc-800/90 pt-2.5 text-[11px]">
        <span className="font-display font-medium text-zinc-200 truncate">{vehicle.modelo}</span>
        <span className="font-mono text-zinc-400 tabular-nums shrink-0">
          {vehicle.especificacoes.potencia.split(' a ')[0]}
        </span>
      </div>
    </div>
  );
}
