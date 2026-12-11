import {Vehicle} from '../data/vehicles';

interface VehicleBlueprintProps {
  vehicle: Vehicle;
}

export function VehicleBlueprint({vehicle}: VehicleBlueprintProps) {
  const {dimensoes} = vehicle;

  const renderSilhouette = () => {
    switch (dimensoes.silhueta) {
      case 'supercar':
        return (
          <path
            d="M58 182 L90 182 C96 154 134 154 140 182 L334 182 C340 154 378 154 384 182 L416 182 C428 182 432 170 426 158 L408 142 C376 130 334 122 290 120 L244 100 C198 96 158 104 124 130 L72 146 C58 152 52 166 56 176 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
          />
        );
      case 'coupe':
        return (
          <path
            d="M75 182 L105 182 C110 156 146 156 151 182 L315 182 C320 156 356 156 361 182 L405 182 C416 182 422 172 418 162 L404 146 C380 132 345 126 305 122 L255 96 C215 90 168 95 135 118 L86 135 C72 142 66 158 70 174 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
          />
        );
      case 'wagon':
        return (
          <path
            d="M68 182 L98 182 C104 156 140 156 146 182 L322 182 C328 156 364 156 370 182 L412 182 C422 182 424 172 420 160 L410 124 C404 106 388 98 366 96 L204 94 C174 94 148 106 124 128 L78 142 C66 148 64 162 66 176 Z"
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
    <div className="flex h-full w-full flex-col justify-between bg-[#101114] p-6 text-[#F5F5F5] sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-[#C5F542] uppercase">
            Arquitetura & Proporções
          </p>
          <p className="mt-1 font-display text-xl font-bold text-[#F5F5F5]">
            {vehicle.marca} {vehicle.modelo}
          </p>
        </div>
        <span className="font-condensed text-lg font-semibold text-[#B4BAC4]">
          {dimensoes.pesoKg.toLocaleString('pt-BR')} kg
        </span>
      </div>

      <div className="my-auto py-4">
        <svg
          viewBox="0 0 490 230"
          className="mx-auto w-full max-w-lg text-[#F5F5F5]"
          role="img"
          aria-label={`Diagrama dimensional de ${vehicle.marca} ${vehicle.modelo}`}
        >
          <line x1="40" y1="185" x2="450" y2="185" stroke="#20232A" strokeWidth="1.5" />
          <line x1="68" y1="60" x2="68" y2="205" stroke="#20232A" strokeDasharray="3 3" />
          <line x1="420" y1="60" x2="420" y2="205" stroke="#20232A" strokeDasharray="3 3" />

          {renderSilhouette()}

          <circle cx="128" cy="182" r="22" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="128" cy="182" r="10" fill="none" stroke="#C5F542" strokeWidth="1.2" />
          <circle cx="338" cy="182" r="22" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="338" cy="182" r="10" fill="none" stroke="#B4BAC4" strokeWidth="1.2" />

          <line x1="128" y1="212" x2="338" y2="212" stroke="#C5F542" strokeWidth="1" />
          <line x1="128" y1="206" x2="128" y2="218" stroke="#C5F542" strokeWidth="1" />
          <line x1="338" y1="206" x2="338" y2="218" stroke="#C5F542" strokeWidth="1" />
          <text
            x="233"
            y="226"
            textAnchor="middle"
            fill="#F5F5F5"
            fontSize="12"
            fontFamily="Barlow Condensed, sans-serif"
          >
            Entre-eixos {dimensoes.entreEixosMm} mm
          </text>

          <line x1="68" y1="54" x2="420" y2="54" stroke="#B4BAC4" strokeWidth="1" />
          <text
            x="244"
            y="45"
            textAnchor="middle"
            fill="#B4BAC4"
            fontSize="12"
            fontFamily="Barlow Condensed, sans-serif"
          >
            Comprimento {dimensoes.comprimentoMm} mm
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-4 border-t border-[#20232A] pt-4 text-xs">
        <div>
          <p className="text-[#B4BAC4]">Largura</p>
          <p className="mt-0.5 font-condensed text-base font-semibold text-[#F5F5F5]">
            {dimensoes.larguraMm} mm
          </p>
        </div>
        <div>
          <p className="text-[#B4BAC4]">Altura</p>
          <p className="mt-0.5 font-condensed text-base font-semibold text-[#F5F5F5]">
            {dimensoes.alturaMm} mm
          </p>
        </div>
        <div>
          <p className="text-[#B4BAC4]">Peso em marcha</p>
          <p className="mt-0.5 font-condensed text-base font-semibold text-[#C5F542]">
            {dimensoes.pesoKg.toLocaleString('pt-BR')} kg
          </p>
        </div>
      </div>
    </div>
  );
}
