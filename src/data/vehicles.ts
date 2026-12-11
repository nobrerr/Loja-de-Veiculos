export interface VehicleSpecs {
  motor: string;
  potencia: string;
  torque: string;
  transmissao: string;
  tracao: string;
  aceleracao: string;
  velocidadeMaxima: string;
  combustivel: string;
  corExterna: string;
  interior: string;
  finalPlaca: string;
  consumoMedio: string;
}

export interface VehicleDimensions {
  comprimentoMm: number;
  larguraMm: number;
  alturaMm: number;
  entreEixosMm: number;
  pesoKg: number;
  silhueta: 'coupe' | 'sedan' | 'suv' | 'offroad';
}

export interface VehicleGalleryFrame {
  id: string;
  label: string;
  caption: string;
  type: 'photo' | 'detail' | 'monochrome' | 'blueprint';
  objectPosition?: string;
  scale?: number;
}

export interface Vehicle {
  id: string;
  slug: string;
  marca: string;
  modelo: string;
  versao: string;
  ano: number;
  anoModelo: string;
  quilometragem: number;
  preco: number;
  precoAnterior?: number;
  emOferta: boolean;
  destaqueHero?: boolean;
  categoria: 'Esportivo' | 'Sedã Esportivo' | 'SUV de Luxo' | 'Elétrico Performance';
  blindagem: boolean;
  imagemPrincipal: string;
  resumo: string;
  descricaoEditorial: string;
  especificacoes: VehicleSpecs;
  dimensoes: VehicleDimensions;
  equipamentos: string[];
  galeria: VehicleGalleryFrame[];
}

export const DEALERSHIP_INFO = {
  nome: 'Vértice Motors',
  whatsappNumero: '5511988880000',
  telefoneExibicao: '+55 (11) 3060-8800',
  whatsappExibicao: '+55 (11) 98888-0000',
  email: 'concierge@verticemotors.com.br',
  endereco: 'Alameda Gabriel Monteiro da Silva, 1.480 — Jardins, São Paulo/SP',
  cep: '01442-001',
  horario: 'Segunda a Sexta, 9h às 19h · Sábado, 9h às 14h',
  instagram: '@verticemotors.sp',
  googleFormsUrl: 'https://forms.gle/MpCkPiT2mQTZc5Ji9',
};

export const VEHICLES: Vehicle[] = [
  {
    id: 'v-01',
    slug: 'porsche-911-gt3-2025',
    marca: 'Porsche',
    modelo: '911 GT3',
    versao: '4.0 Aspirado PDK',
    ano: 2025,
    anoModelo: '2024/2025',
    quilometragem: 1240,
    preco: 1980000,
    precoAnterior: 2120000,
    emOferta: true,
    destaqueHero: true,
    categoria: 'Esportivo',
    blindagem: false,
    imagemPrincipal: '/src/assets/images/hero_porsche_gt3_1796943631715.jpg',
    resumo: 'Motor boxer 6 cilindros aspirado de 510 cv, pacote Weissach visual e freios PCCB em cerâmica.',
    descricaoEditorial:
      'Exemplar configurado sob encomenda em Preto Jet Metálico com interior em couro preto e Race-Tex, costuras contrastantes em cinza ártico e pinças de freio em carbono-cerâmica. Histórico único de colecionador com proteção integral PPF desde 0 km.',
    especificacoes: {
      motor: '4.0L Boxer 6 Cilindros Aspirado',
      potencia: '510 cv a 8.400 rpm',
      torque: '47,9 kgfm a 6.100 rpm',
      transmissao: 'PDK de dupla embreagem · 7 marchas',
      tracao: 'Traseira (RWD) com diferencial blocante',
      aceleracao: '3,4 s (0–100 km/h)',
      velocidadeMaxima: '318 km/h',
      combustivel: 'Gasolina',
      corExterna: 'Preto Jet Metálico',
      interior: 'Couro Preto & Race-Tex',
      finalPlaca: '8',
      consumoMedio: '7,4 km/l combinado',
    },
    dimensoes: {
      comprimentoMm: 4573,
      larguraMm: 1852,
      alturaMm: 1279,
      entreEixosMm: 2457,
      pesoKg: 1435,
      silhueta: 'coupe',
    },
    equipamentos: [
      'Freios Porsche Ceramic Composite Brake (PCCB)',
      'Sistema de elevação do eixo dianteiro (Front Axle Lift)',
      'Bancos concha integrais em fibra de carbono',
      'Pacote Sport Chrono com seletor no volante',
      'Rodas forjadas aro 20/21" com cubo rápido central',
      'Faróis Matrix LED escurecidos com PDLS Plus',
      'Sistema de som BOSE Surround',
      'Película de proteção total (Full PPF) aplicada',
    ],
    galeria: [
      {
        id: 'g-1',
        label: 'Vista Principal',
        caption: 'Showroom Principal — Perfil três quartos dianteiro em iluminação arquitetônica',
        type: 'photo',
      },
      {
        id: 'g-2',
        label: 'Óptica & Rodas',
        caption: 'Detalhe de conjunto óptico Matrix LED e rodas forjadas com cubo central',
        type: 'detail',
        objectPosition: '58% 58%',
        scale: 1.65,
      },
      {
        id: 'g-3',
        label: 'Galeria P&B',
        caption: 'Estudo monocromático de proporções e aerodinâmica traseira Swan-Neck',
        type: 'monochrome',
        objectPosition: '42% 52%',
        scale: 1.25,
      },
      {
        id: 'g-4',
        label: 'Dimensões',
        caption: 'Ficha arquitetônica de entre-eixos, largura e distribuição de massa',
        type: 'blueprint',
      },
    ],
  },
  {
    id: 'v-02',
    slug: 'mercedes-amg-gt-63-2024',
    marca: 'Mercedes-AMG',
    modelo: 'GT 63 Coupé',
    versao: '4MATIC+ V8 Biturbo',
    ano: 2024,
    anoModelo: '2024/2024',
    quilometragem: 3450,
    preco: 1640000,
    precoAnterior: 1750000,
    emOferta: true,
    categoria: 'Esportivo',
    blindagem: false,
    imagemPrincipal: '/src/assets/images/car_mercedes_amg_gt_1796943632233.jpg',
    resumo: 'V8 4.0 biturbo artesanal de 585 cv com tração integral variável e eixo traseiro esterçante.',
    descricaoEditorial:
      'Nova geração do icônico coupé de Affalterbach em Cinza Selenita Metálico. Combina rigor mecânico com grand touring refinado, sistema de suspensão AMG Active Ride Control e acabamento interno em couro Nappa Exclusivo.',
    especificacoes: {
      motor: '4.0L V8 Biturbo (One Man, One Engine)',
      potencia: '585 cv a 5.500 rpm',
      torque: '81,6 kgfm a 2.500 rpm',
      transmissao: 'AMG Speedshift MCT · 9 marchas',
      tracao: 'Integral 4MATIC+ totalmente variável',
      aceleracao: '3,2 s (0–100 km/h)',
      velocidadeMaxima: '315 km/h',
      combustivel: 'Gasolina',
      corExterna: 'Cinza Selenita Metálico',
      interior: 'Couro Nappa Preto Antracite',
      finalPlaca: '4',
      consumoMedio: '6,8 km/l combinado',
    },
    dimensoes: {
      comprimentoMm: 4728,
      larguraMm: 1984,
      alturaMm: 1354,
      entreEixosMm: 2700,
      pesoKg: 1970,
      silhueta: 'coupe',
    },
    equipamentos: [
      'Suspensão ativa AMG Active Ride Control com estabilização hidráulica',
      'Eixo traseiro esterçante de até 2,5 graus',
      'Pacote AMG Night Exterior em preto brilhante',
      'Sistema de áudio Burmester High-End 3D Surround',
      'Head-Up Display com telemetria AMG Track Pace',
      'Rodas forjadas AMG de 21 polegadas em preto fosco',
      'Escape esportivo AMG Performance com válvulas ativas',
      'Revisão programada realizada em concessionária autorizada',
    ],
    galeria: [
      {
        id: 'g-1',
        label: 'Vista Principal',
        caption: 'Apresentação de estúdio — Grade Panamericana e capô longo esculpido',
        type: 'photo',
      },
      {
        id: 'g-2',
        label: 'Grade & Faróis',
        caption: 'Detalhe frontal Digital Light e entradas aerodinâmicas em fibra de carbono',
        type: 'detail',
        objectPosition: '28% 58%',
        scale: 1.7,
      },
      {
        id: 'g-3',
        label: 'Galeria P&B',
        caption: 'Linhas laterais em alto contraste sob iluminação zenital',
        type: 'monochrome',
        objectPosition: '62% 48%',
        scale: 1.25,
      },
      {
        id: 'g-4',
        label: 'Dimensões',
        caption: 'Planta dimensional e proporções de chassi',
        type: 'blueprint',
      },
    ],
  },
  {
    id: 'v-03',
    slug: 'bmw-m3-competition-2024',
    marca: 'BMW',
    modelo: 'M3 Competition',
    versao: '3.0 TwinPower Track',
    ano: 2024,
    anoModelo: '2024/2024',
    quilometragem: 6800,
    preco: 849000,
    precoAnterior: 915000,
    emOferta: true,
    categoria: 'Sedã Esportivo',
    blindagem: false,
    imagemPrincipal: '/src/assets/images/car_bmw_m3_1796943632295.jpg',
    resumo: 'Sedã esportivo em Branco Alpino com teto em carbono, 510 cv e pacote M Carbon exterior.',
    descricaoEditorial:
      'Configuração purista em Branco Alpino contrastada pelo teto em fibra de carbono aparente e rodas forjadas M em preto acetinado. Único dono, garantia de fábrica vigente e laudo cautelar 100% aprovado sem retoques.',
    especificacoes: {
      motor: '3.0L 6 Cilindros em Linha Biturbo (S58)',
      potencia: '510 cv a 6.250 rpm',
      torque: '66,3 kgfm a 2.750 rpm',
      transmissao: 'M Steptronic Drivelogic · 8 marchas',
      tracao: 'Traseira com Diferencial Ativo M',
      aceleracao: '3,9 s (0–100 km/h)',
      velocidadeMaxima: '290 km/h (M Driver)',
      combustivel: 'Gasolina',
      corExterna: 'Branco Alpino',
      interior: 'Couro Merino Preto',
      finalPlaca: '2',
      consumoMedio: '8,5 km/l combinado',
    },
    dimensoes: {
      comprimentoMm: 4794,
      larguraMm: 1903,
      alturaMm: 1433,
      entreEixosMm: 2857,
      pesoKg: 1730,
      silhueta: 'sedan',
    },
    equipamentos: [
      'Teto estrutural em polímero reforçado com fibra de carbono (CFRP)',
      'BMW Curved Display com sistema operacional iDrive 8.5',
      'Sistema de som Harman Kardon Surround',
      'Faróis BMW Laserlight com assistente de farol alto',
      'Bancos esportivos M com ajustes elétricos e memória',
      'Suspensão adaptativa M com controle eletrônico de amortecedores',
      'Pacote M Drive Professional com analisador de drift',
      'Chave digital e assistência de estacionamento 360°',
    ],
    galeria: [
      {
        id: 'g-1',
        label: 'Vista Principal',
        caption: 'Estúdio claro — Branco Alpino com pacote aerodinâmico em black piano',
        type: 'photo',
      },
      {
        id: 'g-2',
        label: 'Rodas & Freios',
        caption: 'Detalhe de rodas forjadas aro 19/20" e pinças M Compound',
        type: 'detail',
        objectPosition: '56% 64%',
        scale: 1.75,
      },
      {
        id: 'g-3',
        label: 'Galeria P&B',
        caption: 'Silhueta sedã de quatro portas em contraste arquitetônico',
        type: 'monochrome',
        objectPosition: '48% 50%',
        scale: 1.2,
      },
      {
        id: 'g-4',
        label: 'Dimensões',
        caption: 'Diagrama técnico de comprimento, altura e entre-eixos',
        type: 'blueprint',
      },
    ],
  },
  {
    id: 'v-04',
    slug: 'range-rover-autobiography-2025',
    marca: 'Land Rover',
    modelo: 'Range Rover Autobiography',
    versao: 'P530 V8 Blindado',
    ano: 2025,
    anoModelo: '2024/2025',
    quilometragem: 0,
    preco: 1790000,
    emOferta: false,
    categoria: 'SUV de Luxo',
    blindagem: true,
    imagemPrincipal: '/src/assets/images/car_range_rover_1796943634529.jpg',
    resumo: 'Unidade 0 km em Preto Santorini com blindagem nível III-A certificada e vidros ultra-leves.',
    descricaoEditorial:
      'Referência máxima em silêncio de rodagem e conforto executivo. Equipado com blindagem nível III-A de última geração com garantia de 5 anos, motor V8 4.4 biturbo de 530 cv, suspensão pneumática preditiva e bancos traseiros Executive Class.',
    especificacoes: {
      motor: '4.4L V8 Twin-Turbo MHEV',
      potencia: '530 cv a 5.500 rpm',
      torque: '76,5 kgfm a 1.800 rpm',
      transmissao: 'Automática ZF · 8 marchas',
      tracao: 'Integral AWD com Terrain Response 2',
      aceleracao: '4,6 s (0–100 km/h)',
      velocidadeMaxima: '250 km/h',
      combustivel: 'Gasolina / Híbrido Leve',
      corExterna: 'Preto Santorini Metálico',
      interior: 'Couro Semi-Anilina Ebony',
      finalPlaca: '0 (Zero km)',
      consumoMedio: '7,9 km/l combinado',
    },
    dimensoes: {
      comprimentoMm: 5052,
      larguraMm: 2047,
      alturaMm: 1870,
      entreEixosMm: 2997,
      pesoKg: 2585,
      silhueta: 'suv',
    },
    equipamentos: [
      'Blindagem Nível III-A homologada com vidros AGP B33',
      'Sistema de áudio Meridian Signature 1.600W com cancelamento de ruído',
      'Bancos traseiros Executive Class com aquecimento, ventilação e massagem',
      'Direção nas quatro rodas (All-Wheel Steering)',
      'Portas com fechamento suave (Soft Close)',
      'Teto solar panorâmico acústico',
      'Geladeira integrada no console central',
      'Rodas aro 22" diamantadas em acabamento Satin Dark Grey',
    ],
    galeria: [
      {
        id: 'g-1',
        label: 'Vista Principal',
        caption: 'Unidade zero quilômetro em Preto Santorini com presença monolítica',
        type: 'photo',
      },
      {
        id: 'g-2',
        label: 'Conjunto Frontal',
        caption: 'Detalhe da grade Autobiography e faróis Digital LED',
        type: 'detail',
        objectPosition: '24% 52%',
        scale: 1.75,
      },
      {
        id: 'g-3',
        label: 'Galeria P&B',
        caption: 'Estudo de superfície contínua e linhas flutuantes',
        type: 'monochrome',
        objectPosition: '50% 50%',
        scale: 1.2,
      },
      {
        id: 'g-4',
        label: 'Dimensões',
        caption: 'Ficha de porte, altura livre e vão entre-eixos',
        type: 'blueprint',
      },
    ],
  },
  {
    id: 'v-05',
    slug: 'audi-rs-etron-gt-2024',
    marca: 'Audi',
    modelo: 'RS e-tron GT',
    versao: 'Quattro Performance',
    ano: 2024,
    anoModelo: '2023/2024',
    quilometragem: 4900,
    preco: 895000,
    emOferta: false,
    categoria: 'Elétrico Performance',
    blindagem: false,
    imagemPrincipal: '/src/assets/images/car_audi_rs_etron_1796943633593.jpg',
    resumo: 'Gran turismo 100% elétrico com 646 cv em modo Overboost, arquitetura 800V e freios de tungstênio.',
    descricaoEditorial:
      'Escultura aerodinâmica em Prata Florete Fosco com teto panorâmico e pacotes externos em carbono. Entrega torque instantâneo com silêncio absoluto e recarga ultrarrápida de 5% a 80% em 22 minutos em estações de alta potência.',
    especificacoes: {
      motor: 'Dois motores elétricos síncronos (800V)',
      potencia: '646 cv (Boost) / 598 cv nominal',
      torque: '84,6 kgfm instantâneo',
      transmissao: '2 marchas no eixo traseiro',
      tracao: 'Integral elétrica e-quattro',
      aceleracao: '3,3 s (0–100 km/h)',
      velocidadeMaxima: '250 km/h',
      combustivel: '100% Elétrico (93,4 kWh)',
      corExterna: 'Prata Florete Fosco',
      interior: 'Couro Valcona Cinza Grafite',
      finalPlaca: '6',
      consumoMedio: '472 km autonomia (WLTP)',
    },
    dimensoes: {
      comprimentoMm: 4989,
      larguraMm: 1964,
      alturaMm: 1413,
      entreEixosMm: 2900,
      pesoKg: 2347,
      silhueta: 'sedan',
    },
    equipamentos: [
      'Suspensão pneumática adaptativa de 3 câmaras',
      'Freios revestidos em carboneto de tungstênio',
      'Direção dinâmica nas quatro rodas',
      'Som esportivo e-tron Sport Sound configurável',
      'Sistema Bang & Olufsen 3D Premium Sound',
      'Acompanha carregador doméstico Audi Wallbox 22 kW',
      'Teto em fibra de carbono de série',
      'Faróis Matrix LED com luz laser Audi',
    ],
    galeria: [
      {
        id: 'g-1',
        label: 'Vista Principal',
        caption: 'Perfil escultural em estúdio neutro destacando o coeficiente aerodinâmico de 0,24',
        type: 'photo',
      },
      {
        id: 'g-2',
        label: 'Rodas Aero',
        caption: 'Rodas de 21 polegadas com lâminas aerodinâmicas e pinças vermelhas',
        type: 'detail',
        objectPosition: '50% 64%',
        scale: 1.75,
      },
      {
        id: 'g-3',
        label: 'Galeria P&B',
        caption: 'Linhas de cintura e queda coupé traseira em escala de cinza',
        type: 'monochrome',
        objectPosition: '60% 50%',
        scale: 1.25,
      },
      {
        id: 'g-4',
        label: 'Dimensões',
        caption: 'Arquitetura de plataforma J1 e dimensões externas',
        type: 'blueprint',
      },
    ],
  },
  {
    id: 'v-06',
    slug: 'mercedes-amg-g63-2023',
    marca: 'Mercedes-AMG',
    modelo: 'G 63',
    versao: 'Magno Edition Blindado',
    ano: 2023,
    anoModelo: '2023/2023',
    quilometragem: 8900,
    preco: 2150000,
    emOferta: false,
    categoria: 'SUV de Luxo',
    blindagem: true,
    imagemPrincipal: '/src/assets/images/car_mercedes_g63_1796943633385.jpg',
    resumo: 'Acabamento original Preto Noite Magno fosco, blindagem III-A e escapamento lateral AMG.',
    descricaoEditorial:
      'Ícone atemporal da engenharia off-road de luxo em pintura original de fábrica Designo Preto Noite Magno. Conta com blindagem nível III-A premium sem delaminação, três bloqueios de diferencial e interior exclusivo em couro Nappa.',
    especificacoes: {
      motor: '4.0L V8 Biturbo AMG',
      potencia: '585 cv a 6.000 rpm',
      torque: '86,7 kgfm a 2.500 rpm',
      transmissao: 'AMG Speedshift TCT · 9 marchas',
      tracao: 'Integral permanente com 3 bloqueios',
      aceleracao: '4,5 s (0–100 km/h)',
      velocidadeMaxima: '240 km/h (Driver Package)',
      combustivel: 'Gasolina',
      corExterna: 'Preto Noite Magno (Fosco Original)',
      interior: 'Couro Nappa Exclusivo Preto',
      finalPlaca: '5',
      consumoMedio: '5,8 km/l combinado',
    },
    dimensoes: {
      comprimentoMm: 4873,
      larguraMm: 1984,
      alturaMm: 1966,
      entreEixosMm: 2890,
      pesoKg: 2560,
      silhueta: 'offroad',
    },
    equipamentos: [
      'Pintura original Mercedes-Benz Designo Preto Noite Magno',
      'Blindagem Nível III-A com certificação completa e documentação regularizada',
      'Sistema de escape duplo lateral AMG com ponteiras cromadas escuras',
      'Pacote AMG Night Magno com emblemas em preto fosco',
      'Rodas forjadas AMG de 22 polegadas em preto fosco',
      'Multimídia Widescreen Cockpit com duas telas de 12,3"',
      'Teto solar elétrico e revestimento de teto em Dinamica',
      'Todas as revisões efetuadas em concessionária Mercedes-Benz',
    ],
    galeria: [
      {
        id: 'g-1',
        label: 'Vista Principal',
        caption: 'Presença arquitetônica em Preto Noite Magno sobre piso de pedra natural',
        type: 'photo',
      },
      {
        id: 'g-2',
        label: 'Frontal & Faróis',
        caption: 'Assinatura circular Multibeam LED e grade vertical AMG',
        type: 'detail',
        objectPosition: '24% 48%',
        scale: 1.7,
      },
      {
        id: 'g-3',
        label: 'Galeria P&B',
        caption: 'Geometria retilínea clássica em estudo monocromático',
        type: 'monochrome',
        objectPosition: '54% 50%',
        scale: 1.2,
      },
      {
        id: 'g-4',
        label: 'Dimensões',
        caption: 'Medidas estruturais de chassi longarina e altura total',
        type: 'blueprint',
      },
    ],
  },
];

export const MARCAS_DISPONIVEIS = Array.from(new Set(VEHICLES.map((v) => v.marca))).sort();
export const ANOS_DISPONIVEIS = Array.from(new Set(VEHICLES.map((v) => v.ano))).sort((a, b) => b - a);
