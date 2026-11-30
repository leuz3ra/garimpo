// ============================================================
// GARIMPO — ProductVisual
// Renderizador de Alta Resolução com Fundo 100% Transparente
// Suporta URLs de imagem com fallback automático para SVGs
// vetoriais realistas de hardware e periféricos gamer
// ============================================================
import React, { useState } from 'react';

interface ProductVisualProps {
  id?: string;
  name?: string;
  category?: string;
  image?: string;
  className?: string;
  alt?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  id = '',
  name = '',
  category = '',
  image,
  className = 'w-full h-full',
  alt = 'Produto',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  // Se tem imagem e ainda não falhou, tenta exibir
  if (image && !imgFailed && !image.includes('picsum.photos') && !image.includes('placeholder')) {
    return (
      <img
        src={image}
        alt={alt || name}
        className={`${className} object-contain`}
        onError={() => setImgFailed(true)}
        loading="lazy"
      />
    );
  }

  // Fallback: Ilustração vetorial rica em SVG com fundo 100% transparente
  return (
    <div className={`${className} flex items-center justify-center p-2 select-none`}>
      <ProductVectorGraphic id={id} name={name} category={category} />
    </div>
  );
};

// ── Motor Gráfico Vetorial de Hardware e Periféricos ──────────
function ProductVectorGraphic({ id, name, category }: { id: string; name: string; category: string }) {
  const lowerName = (name + ' ' + id + ' ' + category).toLowerCase();

  // 1. Mouses
  if (lowerName.includes('mouse') && !lowerName.includes('pad')) {
    const isWhite = lowerName.includes('branco') || lowerName.includes('superlight');
    const accent = lowerName.includes('razer') ? '#00FF00' : '#0060B1';
    return (
      <svg viewBox="0 0 160 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-48 drop-shadow-md">
        <defs>
          <linearGradient id="mouseBody" x1="0" y1="0" x2="160" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isWhite ? '#FFFFFF' : '#2A2D34'} />
            <stop offset="60%" stopColor={isWhite ? '#F0F2F5' : '#1A1C20'} />
            <stop offset="100%" stopColor={isWhite ? '#D8DCE3' : '#111215'} />
          </linearGradient>
          <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#000" floodOpacity="0.18" />
          </filter>
        </defs>
        {/* Sombra de base */}
        <ellipse cx="80" cy="180" rx="45" ry="8" fill="#000" opacity="0.1" />
        {/* Corpo Ergonômico */}
        <path
          d="M80 18 C50 18 32 45 32 95 C32 145 48 178 80 178 C112 178 128 145 128 95 C128 45 110 18 80 18 Z"
          fill="url(#mouseBody)"
          stroke={isWhite ? '#CBD5E1' : '#334155'}
          strokeWidth="2.5"
          filter="url(#shadow)"
        />
        {/* Separação Botão Esquerdo / Direito */}
        <line x1="80" y1="18" x2="80" y2="78" stroke={isWhite ? '#94A3B8' : '#475569'} strokeWidth="1.8" />
        {/* Fenda do Scroll Wheel */}
        <rect x="73" y="32" width="14" height="32" rx="7" fill={isWhite ? '#E2E8F0' : '#0F172A'} stroke="#64748B" strokeWidth="1" />
        {/* Scroll Wheel com borracha texturizada */}
        <rect x="75" y="36" width="10" height="24" rx="5" fill={accent} opacity="0.9" />
        <line x1="77" y1="42" x2="83" y2="42" stroke="#FFF" strokeWidth="1.5" />
        <line x1="77" y1="48" x2="83" y2="48" stroke="#FFF" strokeWidth="1.5" />
        <line x1="77" y1="54" x2="83" y2="54" stroke="#FFF" strokeWidth="1.5" />
        {/* Botões Laterais */}
        <path d="M32 75 C31 75 28 82 28 90 L32 92 Z" fill="#64748B" />
        <path d="M32 96 C31 96 28 103 28 111 L32 113 Z" fill="#64748B" />
        {/* Logo LED RGB iluminado */}
        <circle cx="80" cy="135" r="10" fill={accent} opacity="0.85" />
        <circle cx="80" cy="135" r="5" fill="#FFF" opacity="0.8" />
        {/* Badge "PRO WIRELESS" */}
        <text x="80" y="162" textAnchor="middle" fontSize="7" fontWeight="bold" fill={isWhite ? '#64748B' : '#94A3B8'} fontFamily="sans-serif" letterSpacing="1">
          {lowerName.includes('razer') ? 'RAZER' : 'G PRO 2'}
        </text>
      </svg>
    );
  }

  // 2. Teclados Mecânicos
  if (lowerName.includes('teclado') || lowerName.includes('wooting') || lowerName.includes('keychron')) {
    const isWooting = lowerName.includes('wooting');
    const isRedragon = lowerName.includes('redragon') || lowerName.includes('kumara');
    const primaryGlow = isWooting ? '#FF6500' : isRedragon ? '#EF4444' : '#0060B1';

    return (
      <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-48 drop-shadow-md">
        <defs>
          <linearGradient id="kbChassis" x1="0" y1="0" x2="240" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
        </defs>
        {/* Sombra inferior */}
        <ellipse cx="120" cy="130" rx="95" ry="6" fill="#000" opacity="0.12" />
        {/* Chassis com Chanfro */}
        <rect x="15" y="15" width="210" height="110" rx="10" fill="url(#kbChassis)" stroke="#334155" strokeWidth="2.5" />
        {/* Barra de Brilho RGB Sub-chassi */}
        <rect x="20" y="20" width="200" height="100" rx="6" fill="#020617" />
        <rect x="22" y="22" width="196" height="96" rx="4" fill="none" stroke={primaryGlow} strokeWidth="1" opacity="0.6" />

        {/* Fileiras de Keycaps com cores custom */}
        {[0, 1, 2, 3, 4].map(row => (
          <g key={row}>
            {Array.from({ length: row === 4 ? 7 : 12 }).map((_, col) => {
              const isSpace = row === 4 && col === 3;
              const isWootingKey = isWooting && (col === 2 || col === 3) && row === 2;
              const w = isSpace ? 64 : 13;
              const x = 27 + (isSpace ? 40 : col * 15.5);
              const y = 28 + row * 18;
              const capColor = isWootingKey ? primaryGlow : row === 0 ? '#334155' : '#1E293B';
              return (
                <g key={col}>
                  <rect x={x} y={y} width={w} height={14} rx="2.5" fill={capColor} stroke="#475569" strokeWidth="0.8" />
                  {/* Iluminação inferior */}
                  <rect x={x + 1} y={y + 11} width={w - 2} height="2" fill={primaryGlow} opacity="0.8" />
                </g>
              );
            })}
          </g>
        ))}

        {/* Knob de Volume metálico */}
        <circle cx="212" cy="34" r="6" fill="#64748B" stroke="#94A3B8" strokeWidth="1.5" />
        <circle cx="212" cy="34" r="2" fill={primaryGlow} />

        {/* Marca gravada */}
        <text x="120" y="122" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#64748B" fontFamily="sans-serif" letterSpacing="2">
          {isWooting ? 'WOOTING 60HE+ • HALL EFFECT' : isRedragon ? 'REDRAGON KUMARA RGB' : 'KEYCHRON CUSTOM Q1'}
        </text>
      </svg>
    );
  }

  // 3. Headsets & Headphones
  if (lowerName.includes('headset') || lowerName.includes('headphone') || lowerName.includes('fone')) {
    const isSony = lowerName.includes('sony') || lowerName.includes('pulse');
    const isHyperX = lowerName.includes('hyperx') || lowerName.includes('cloud');
    const accent = isHyperX ? '#EF4444' : isSony ? '#0060B1' : '#10B981';

    return (
      <svg viewBox="0 0 180 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-48 drop-shadow-md">
        <ellipse cx="90" cy="188" rx="60" ry="7" fill="#000" opacity="0.12" />
        {/* Arco Superior Ajustável */}
        <path d="M40 100 C40 40 140 40 140 100" stroke="#1E293B" strokeWidth="12" strokeLinecap="round" />
        {/* Almofada do Arco */}
        <path d="M52 82 C55 52 125 52 128 82" stroke="#334155" strokeWidth="8" strokeLinecap="round" />
        {/* Hastes telescópicas metálicas */}
        <line x1="38" y1="95" x2="38" y2="125" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
        <line x1="142" y1="95" x2="142" y2="125" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
        {/* Concha Esquerda com Almofada */}
        <ellipse cx="36" cy="132" rx="16" ry="26" fill="#0F172A" stroke="#334155" strokeWidth="2.5" />
        <ellipse cx="36" cy="132" rx="10" ry="18" fill="#1E293B" stroke={accent} strokeWidth="1.5" />
        {/* Concha Direita com Almofada */}
        <ellipse cx="144" cy="132" rx="16" ry="26" fill="#0F172A" stroke="#334155" strokeWidth="2.5" />
        <ellipse cx="144" cy="132" rx="10" ry="18" fill="#1E293B" stroke={accent} strokeWidth="1.5" />
        {/* Microfone Articulado com Filtro Pop */}
        <path d="M36 142 C30 162 55 178 78 172" stroke="#475569" strokeWidth="3" fill="none" strokeLinecap="round" />
        <rect x="74" y="167" width="12" height="8" rx="4" fill="#0F172A" stroke={accent} strokeWidth="1" />
        <circle cx="84" cy="171" r="1.5" fill="#EF4444" />
        {/* Logo central */}
        <text x="90" y="125" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#64748B" fontFamily="sans-serif">
          {isHyperX ? 'HyperX 120h' : isSony ? 'Tempest 3D' : 'PRO AUDIO'}
        </text>
      </svg>
    );
  }

  // 4. Placas de Vídeo (GPUs RTX / Radeon)
  if (lowerName.includes('rtx') || lowerName.includes('rx 7') || lowerName.includes('geforce') || lowerName.includes('gpu')) {
    const isNvidia = lowerName.includes('rtx') || lowerName.includes('nvidia') || lowerName.includes('galax');
    const brandColor = isNvidia ? '#76B900' : '#ED1C24';

    return (
      <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-48 drop-shadow-md">
        <ellipse cx="120" cy="132" rx="90" ry="6" fill="#000" opacity="0.14" />
        {/* Carcaça / Shroud da Placa */}
        <rect x="15" y="20" width="210" height="95" rx="8" fill="#1E293B" stroke="#334155" strokeWidth="2" />
        {/* Linhas de Aletas do Dissipador Metálico */}
        {Array.from({ length: 22 }).map((_, i) => (
          <line key={i} x1={26 + i * 8.5} y1="28" x2={26 + i * 8.5} y2="108" stroke="#475569" strokeWidth="1.2" opacity="0.4" />
        ))}
        {/* 3 Fans Axiais com Lâminas */}
        {[55, 120, 185].map((cx, i) => (
          <g key={i}>
            <circle cx={cx} cy="68" r="26" fill="#0F172A" stroke="#475569" strokeWidth="2" />
            <circle cx={cx} cy="68" r="8" fill="#334155" stroke={brandColor} strokeWidth="1.5" />
            {/* Pás do Fan */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map(deg => {
              const rad = (deg * Math.PI) / 180;
              const x2 = cx + Math.cos(rad) * 22;
              const y2 = 68 + Math.sin(rad) * 22;
              return <line key={deg} x1={cx} y1="68" x2={x2} y2={y2} stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" />;
            })}
          </g>
        ))}
        {/* Conector PCI-Express dourado na parte inferior */}
        <rect x="35" y="115" width="85" height="5" rx="1" fill="#EAB308" />
        {Array.from({ length: 18 }).map((_, i) => (
          <line key={i} x1={38 + i * 4.5} y1="115" x2={38 + i * 4.5} y2="120" stroke="#CA8A04" strokeWidth="1.5" />
        ))}
        {/* Logo Iluminado RGB */}
        <rect x="155" y="24" width="60" height="12" rx="3" fill="#0F172A" stroke={brandColor} strokeWidth="1" />
        <text x="185" y="33" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill={brandColor} fontFamily="sans-serif">
          {isNvidia ? 'GEFORCE RTX' : 'RADEON RX'}
        </text>
      </svg>
    );
  }

  // 5. Processadores (CPUs Ryzen / Intel)
  if (lowerName.includes('ryzen') || lowerName.includes('core i') || lowerName.includes('14900k') || lowerName.includes('7800x3d') || lowerName.includes('cpu')) {
    const isAMD = lowerName.includes('ryzen') || lowerName.includes('amd');
    const brandColor = isAMD ? '#FF6500' : '#0060B1';

    return (
      <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-44 drop-shadow-md">
        <ellipse cx="80" cy="150" rx="50" ry="6" fill="#000" opacity="0.12" />
        {/* Placa PCB Verde/Cinza */}
        <rect x="25" y="20" width="110" height="110" rx="6" fill="#14532D" stroke="#166534" strokeWidth="2" />
        {/* Triângulo de alinhamento dourado */}
        <polygon points="27,22 34,22 27,29" fill="#EAB308" />
        {/* Heatspreader Metálico IHS (Tampa) */}
        <rect x="36" y="31" width="88" height="88" rx="4" fill="#94A3B8" stroke="#CBD5E1" strokeWidth="2.5" />
        <rect x="42" y="37" width="76" height="76" rx="3" fill="#E2E8F0" />
        {/* Gravação a Laser */}
        <text x="80" y="62" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#334155" fontFamily="sans-serif">
          {isAMD ? 'AMD RYZEN' : 'intel CORE'}
        </text>
        <text x="80" y="78" textAnchor="middle" fontSize="8" fontWeight="bold" fill={brandColor} fontFamily="sans-serif">
          {isAMD ? '7 7800X3D' : 'i9-14900K'}
        </text>
        <text x="80" y="93" textAnchor="middle" fontSize="6" fill="#64748B" fontFamily="sans-serif">
          {isAMD ? '3D V-Cache • AM5' : 'LGA1700 • 6.0 GHz'}
        </text>
        {/* Gravura de código de série */}
        <text x="80" y="106" textAnchor="middle" fontSize="5" fill="#94A3B8" fontFamily="monospace">
          DIFFUSED IN USA • MALAYSIA
        </text>
      </svg>
    );
  }

  // 6. Consoles de Videogame (PS5, Steam Deck, Switch, Xbox)
  if (lowerName.includes('ps5') || lowerName.includes('playstation')) {
    return (
      <svg viewBox="0 0 160 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-48 drop-shadow-md">
        <ellipse cx="80" cy="188" rx="45" ry="7" fill="#000" opacity="0.14" />
        {/* Asa Branca Esquerda Curva */}
        <path d="M48 25 C45 70 52 140 45 178 L72 178 L72 25 Z" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
        {/* Asa Branca Direita Curva */}
        <path d="M112 25 C115 70 108 140 115 178 L88 178 L88 25 Z" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
        {/* Centro Preto Black Piano */}
        <rect x="70" y="28" width="20" height="150" rx="3" fill="#0F172A" />
        {/* LED Azul PS5 */}
        <line x1="72" y1="35" x2="72" y2="165" stroke="#0060B1" strokeWidth="1.5" />
        <line x1="88" y1="35" x2="88" y2="165" stroke="#0060B1" strokeWidth="1.5" />
        {/* Entrada USB e Power */}
        <rect x="78" y="70" width="4" height="8" rx="1" fill="#475569" />
        <rect x="78" y="85" width="4" height="3" rx="0.5" fill="#475569" />
        {/* Base de apoio */}
        <ellipse cx="80" cy="180" rx="36" ry="6" fill="#1E293B" stroke="#475569" strokeWidth="1" />
        <text x="80" y="115" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#64748B" fontFamily="sans-serif">PS5 SLIM</text>
      </svg>
    );
  }

  if (lowerName.includes('steam deck') || lowerName.includes('switch')) {
    const isSwitch = lowerName.includes('switch');
    return (
      <svg viewBox="0 0 240 130" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-44 drop-shadow-md">
        <ellipse cx="120" cy="122" rx="90" ry="6" fill="#000" opacity="0.12" />
        {/* Grip Esquerdo */}
        <rect x="18" y="20" width="42" height="90" rx="10" fill={isSwitch ? '#00A8FF' : '#1E293B'} stroke="#334155" strokeWidth="1.5" />
        {/* Grip Direito */}
        <rect x="180" y="20" width="42" height="90" rx="10" fill={isSwitch ? '#FF4757' : '#1E293B'} stroke="#334155" strokeWidth="1.5" />
        {/* Corpo Central / Tela OLED */}
        <rect x="56" y="22" width="128" height="86" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="2" />
        <rect x="66" y="28" width="108" height="74" rx="3" fill="#020617" stroke="#FF6500" strokeWidth="1" />
        {/* Conteúdo na Tela OLED */}
        <text x="120" y="65" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#F8FAFC" fontFamily="sans-serif">
          {isSwitch ? 'OLED 7" 60Hz' : 'STEAM DECK OLED'}
        </text>
        <text x="120" y="78" textAnchor="middle" fontSize="6.5" fill="#10B981" fontFamily="sans-serif">90Hz HDR • 1TB</text>
        {/* Analógicos e Botões */}
        <circle cx="38" cy="46" r="9" fill="#0F172A" stroke="#64748B" strokeWidth="1.5" />
        <circle cx="202" cy="74" r="9" fill="#0F172A" stroke="#64748B" strokeWidth="1.5" />
        {/* D-Pad */}
        <rect x="34" y="68" width="8" height="18" rx="2" fill="#475569" />
        <rect x="29" y="73" width="18" height="8" rx="2" fill="#475569" />
        {/* Botões ABXY */}
        <circle cx="196" cy="40" r="3" fill="#64748B" />
        <circle cx="208" cy="40" r="3" fill="#64748B" />
        <circle cx="202" cy="34" r="3" fill="#64748B" />
        <circle cx="202" cy="46" r="3" fill="#64748B" />
      </svg>
    );
  }

  // 7. Monitores Gamer
  if (lowerName.includes('monitor') || lowerName.includes('oled') || lowerName.includes('odyssey')) {
    return (
      <svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-48 drop-shadow-md">
        <ellipse cx="120" cy="154" rx="75" ry="5" fill="#000" opacity="0.12" />
        {/* Suporte Base Triângulo / V Gamer */}
        <path d="M120 120 L90 152 L150 152 Z" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
        <rect x="116" y="90" width="8" height="40" rx="2" fill="#334155" />
        {/* Moldura da Tela Curva */}
        <rect x="20" y="16" width="200" height="104" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="2.5" />
        {/* Painel Display Curvo */}
        <rect x="24" y="20" width="192" height="96" rx="4" fill="#020617" />
        {/* Brilho de Wallpaper Gamer */}
        <defs>
          <linearGradient id="monitorGrad" x1="20" y1="20" x2="220" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#003A6A" />
            <stop offset="50%" stopColor="#0060B1" />
            <stop offset="100%" stopColor="#FF6500" />
          </linearGradient>
        </defs>
        <rect x="26" y="22" width="188" height="92" rx="3" fill="url(#monitorGrad)" opacity="0.35" />
        {/* Especificação na Tela */}
        <text x="120" y="60" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#FFFFFF" fontFamily="sans-serif">
          240Hz • 0.03ms QHD
        </text>
        <text x="120" y="74" textAnchor="middle" fontSize="6.5" fill="#4ADE80" fontFamily="sans-serif">
          G-Sync • HDR True Black
        </text>
      </svg>
    );
  }

  // 8. Microfones (Shure / QuadCast)
  if (lowerName.includes('microfone') || lowerName.includes('shure') || lowerName.includes('quadcast')) {
    const isQuadcast = lowerName.includes('quadcast');
    return (
      <svg viewBox="0 0 140 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-48 drop-shadow-md">
        <ellipse cx="70" cy="180" rx="40" ry="6" fill="#000" opacity="0.12" />
        {/* Base Redonda Pesada */}
        <circle cx="70" cy="176" r="32" fill="#1E293B" stroke="#475569" strokeWidth="2" />
        <rect x="67" y="120" width="6" height="56" fill="#475569" />
        {/* Shockmount Anel de Suspensão */}
        <circle cx="70" cy="95" r="28" fill="none" stroke="#64748B" strokeWidth="2.5" />
        {/* Cápsula do Microfone */}
        <rect x="52" y="40" width="36" height="85" rx="18" fill="#0F172A" stroke="#334155" strokeWidth="2" />
        {/* Grade Vermelha ou Prata */}
        <rect x="54" y="44" width="32" height="42" rx="16" fill={isQuadcast ? '#EF4444' : '#334155'} opacity="0.85" />
        <text x="70" y="112" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#94A3B8" fontFamily="sans-serif">
          {isQuadcast ? 'RGB USB' : 'SHURE SM7B'}
        </text>
      </svg>
    );
  }

  // 9. SSDs M.2 NVMe
  if (lowerName.includes('ssd') || lowerName.includes('samsung 990') || lowerName.includes('nvme')) {
    return (
      <svg viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-36 drop-shadow-md">
        <ellipse cx="100" cy="92" rx="75" ry="5" fill="#000" opacity="0.12" />
        {/* PCB Preto M.2 2280 */}
        <rect x="20" y="24" width="160" height="56" rx="4" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
        {/* Entalhe M-Key */}
        <path d="M176 42 L180 42 L180 52 L176 52 Z" fill="#E2E8F0" />
        {/* Conectores banhados a ouro */}
        <rect x="175" y="28" width="5" height="48" fill="#EAB308" />
        {/* Dissipador Heatsink / Etiqueta Grafeno */}
        <rect x="30" y="28" width="135" height="48" rx="2" fill="#1E293B" stroke="#475569" strokeWidth="1" />
        <rect x="34" y="32" width="127" height="40" fill="#020617" />
        <text x="97" y="48" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#FFFFFF" fontFamily="sans-serif">
          SAMSUNG 990 PRO
        </text>
        <text x="97" y="60" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#E11D48" fontFamily="sans-serif">
          PCIe 4.0 NVMe • 7450 MB/s
        </text>
      </svg>
    );
  }

  // 10. Memória RAM DDR5
  if (lowerName.includes('memória') || lowerName.includes('ram') || lowerName.includes('ddr5')) {
    return (
      <svg viewBox="0 0 200 90" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-36 drop-shadow-md">
        <ellipse cx="100" cy="85" rx="75" ry="4" fill="#000" opacity="0.1" />
        {/* PCB */}
        <rect x="15" y="20" width="170" height="52" rx="3" fill="#0F172A" />
        {/* Dissipador Alumínio Escovado */}
        <rect x="15" y="16" width="170" height="46" rx="4" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
        {/* Barra de LED RGB Superior */}
        <rect x="25" y="12" width="150" height="7" rx="3" fill="#FF6500" stroke="#FFF" strokeWidth="0.5" />
        <rect x="15" y="64" width="170" height="6" fill="#EAB308" />
        <text x="100" y="38" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#F8FAFC" fontFamily="sans-serif">
          TRIDENT Z5 RGB • DDR5
        </text>
        <text x="100" y="50" textAnchor="middle" fontSize="6" fill="#94A3B8" fontFamily="sans-serif">
          6400MHz CL32 • 32GB
        </text>
      </svg>
    );
  }

  // 11. Smart Home (Echo Dot, Google Nest, Robô)
  if (lowerName.includes('echo') || lowerName.includes('alexa') || lowerName.includes('nest') || lowerName.includes('vacuum') || lowerName.includes('robô')) {
    const isEcho = lowerName.includes('echo') || lowerName.includes('alexa');
    return (
      <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-44 drop-shadow-md">
        <ellipse cx="80" cy="144" rx="55" ry="8" fill="#000" opacity="0.14" />
        {/* Esfera do Echo Dot com Tecido */}
        <circle cx="80" cy="76" r="50" fill="#334155" stroke="#475569" strokeWidth="2" />
        {/* Display LED de Relógio */}
        <text x="80" y="82" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#FFFFFF" fontFamily="monospace">
          14:30
        </text>
        {/* Anel de Luz Azul Alexa na Base */}
        <ellipse cx="80" cy="120" rx="36" ry="6" fill="none" stroke="#00A8FF" strokeWidth="4" />
        <text x="80" y="104" textAnchor="middle" fontSize="6.5" fill="#94A3B8" fontFamily="sans-serif">
          {isEcho ? 'ALEXA 5ª GEN' : 'SMART DISPLAY'}
        </text>
      </svg>
    );
  }

  // 12. Colecionáveis Geek (Funko, Action Figure, LEGO)
  if (lowerName.includes('funko') || lowerName.includes('figure') || lowerName.includes('goku') || lowerName.includes('lego') || lowerName.includes('batman')) {
    const isLego = lowerName.includes('lego');
    return (
      <svg viewBox="0 0 160 180" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-48 drop-shadow-md">
        <ellipse cx="80" cy="168" rx="45" ry="7" fill="#000" opacity="0.12" />
        {/* Base de Colecionador */}
        <rect x="35" y="152" width="90" height="12" rx="3" fill="#1E293B" stroke="#475569" strokeWidth="1" />
        {/* Figura / Carro Estilizado */}
        {isLego ? (
          <g>
            {/* Silhueta Carro LEGO */}
            <path d="M30 148 L45 125 L115 125 L130 148 Z" fill="#EAB308" stroke="#CA8A04" strokeWidth="2" />
            <circle cx="50" cy="148" r="10" fill="#1E293B" stroke="#475569" strokeWidth="2" />
            <circle cx="110" cy="148" r="10" fill="#1E293B" stroke="#475569" strokeWidth="2" />
            <text x="80" y="112" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#EAB308" fontFamily="sans-serif">LEGO TECHNIC</text>
          </g>
        ) : (
          <g>
            {/* Cabeça Funko / Figure */}
            <rect x="48" y="35" width="64" height="56" rx="14" fill="#F87171" stroke="#EF4444" strokeWidth="2" />
            {/* Olhos pretos característicos */}
            <circle cx="66" cy="62" r="7" fill="#0F172A" />
            <circle cx="94" cy="62" r="7" fill="#0F172A" />
            {/* Corpo / Traje */}
            <rect x="56" y="94" width="48" height="52" rx="6" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
            <text x="80" y="24" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#EF4444" fontFamily="sans-serif">LIMITED EDITION</text>
          </g>
        )}
      </svg>
    );
  }

  // 13. Genérico Tecnológico Elegante
  return (
    <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-40 drop-shadow-md">
      <ellipse cx="80" cy="145" rx="55" ry="6" fill="#000" opacity="0.1" />
      <rect x="30" y="25" width="100" height="100" rx="16" fill="#1E293B" stroke="#334155" strokeWidth="2" />
      <circle cx="80" cy="75" r="28" fill="#0F172A" stroke="#FF6500" strokeWidth="2" />
      <polygon points="80,55 98,85 62,85" fill="#FF6500" opacity="0.8" />
      <text x="80" y="112" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#94A3B8" fontFamily="sans-serif">
        GARIMPO TECH
      </text>
    </svg>
  );
}
