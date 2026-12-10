import {Vehicle} from '../data/vehicles';

interface VehicleBlueprintProps {
  vehicle: Vehicle;
}

export function VehicleBlueprint({vehicle}: VehicleBlueprintProps) {
  const {dimensoes} = vehicle;

  const renderSilhouette = () => {
    switch (dimensoes.silhueta) {
      case 'coupe':
        return (
          <path
            d="M75 182 L105 182 C110 156 146 156 151 182 L315 182 C320 156 356 156 361 182 L405 182 C416 182 422 172 418 162 L404 146 C380 132 345 126 305 122 L255 96 C215 90 168 95 135 118 L86 135 C72 142 66 158 70 174 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
          />
        );
      case 'suv':
      case 'offroad':
        return (
          <path
            d="M72 182 L104 182 C109 152 149 152 154 182 L312 182 C317 152 357 152 362 182 L406 182 C415 182 420 174 420 164 L416 112 C414 96 404 88 386 86 L195 84 C168 84 145 96 128 118 L82 128 C72 132 68 148 68 170 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
          />
        );
      default:
        return (
          <path
            d="M72 182 L104 182 C109 154 147 154 152 182 L314 182 C319 154 357 154 362 182 L408 182 C418 182 422 172 418 160 L405 138 C382 128 345 122 308 118 L262 94 C216 90 170 94 134 118 L84 132 C72 138 68 154 70 174 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
          />
        );
    }
  };

  return (
    <div className="flex h-full w-full flex-col justify-between bg-zinc-950 p-6 text-zinc-100 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-widest text-zinc-400 uppercase">
            Arquitetura & Proporções
          </p>
          <p className="mt-1 font-display text-lg font-medium text-white">
            {vehicle.marca} {vehicle.modelo}
          </p>
        </div>
        <span className="font-mono text-xs text-zinc-400 tabular-nums">
          {dimensoes.pesoKg.toLocaleString('pt-BR')} kg
        </span>
      </div>

      <div className="my-auto py-4">
        <svg
          viewBox="0 0 490 230"
          className="mx-auto w-full max-w-lg text-zinc-200"
          role="img"
          aria-label={`Diagrama dimensional de ${vehicle.marca} ${vehicle.modelo}`}
        >
          {/* Subtle grid */}
          <line x1="40" y1="185" x2="450" y2="185" stroke="#3f3f46" strokeWidth="1" />
          <line x1="68" y1="60" x2="68" y2="205" stroke="#27272a" strokeDasharray="3 3" />
          <line x1="420" y1="60" x2="420" y2="205" stroke="#27272a" strokeDasharray="3 3" />

          {renderSilhouette()}

          {/* Wheels */}
          <circle cx="128" cy="182" r="22" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="128" cy="182" r="10" fill="none" stroke="#71717a" strokeWidth="1" />
          <circle cx="338" cy="182" r="22" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="338" cy="182" r="10" fill="none" stroke="#71717a" strokeWidth="1" />

          {/* Wheelbase dimension */}
          <line x1="128" y1="212" x2="338" y2="212" stroke="#a1a1aa" strokeWidth="1" />
          <line x1="128" y1="206" x2="128" y2="218" stroke="#a1a1aa" strokeWidth="1" />
          <line x1="338" y1="206" x2="338" y2="218" stroke="#a1a1aa" strokeWidth="1" />
          <text
            x="233"
            y="226"
            textAnchor="middle"
            fill="#d4d4d8"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
          >
            Entre-eixos {dimensoes.entreEixosMm} mm
          </text>

          {/* Total length dimension */}
          <line x1="68" y1="54" x2="420" y2="54" stroke="#71717a" strokeWidth="1" />
          <text
            x="244"
            y="45"
            textAnchor="middle"
            fill="#a1a1aa"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
          >
            Comprimento {dimensoes.comprimentoMm} mm
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-4 border-t border-zinc-800 pt-4 text-xs">
        <div>
          <p className="text-zinc-500">Largura</p>
          <p className="mt-0.5 font-mono text-sm text-zinc-100 tabular-nums">
            {dimensoes.larguraMm} mm
          </p>
        </div>
        <div>
          <p className="text-zinc-500">Altura</p>
          <p className="mt-0.5 font-mono text-sm text-zinc-100 tabular-nums">
            {dimensoes.alturaMm} mm
          </p>
        </div>
        <div>
          <p className="text-zinc-500">Peso</p>
          <p className="mt-0.5 font-mono text-sm text-zinc-100 tabular-nums">
            {dimensoes.pesoKg.toLocaleString('pt-BR')} kg
          </p>
        </div>
      </div>
    </div>
  );
}
