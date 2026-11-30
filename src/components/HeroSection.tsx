// ============================================================
// GARIMPO — Hero Section (Banner Estilo Apple 60fps)
// ============================================================
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play, Zap, TrendingDown, Shield, Award } from 'lucide-react';
import type { Product } from '../types';
import { getMinPrice, getBestMarketplace } from '../services/marketplaceEngine';
import { ProductVisual } from './ProductVisual';

interface HeroProps {
  products: Product[];
  onSearch: (q: string) => void;
}

const SLIDES = [
  { productId: 'rtx-4070-super', headline: 'Melhor Preço em GPU', sub: 'RTX 4070 Super encontrada R$340 mais barata', accent: '#FF6500' },
  { productId: 'mouse-logitech-superlight-2', headline: 'Periférico Pro eSports', sub: 'Logitech G PRO X Superlight 2 — O Favorito dos Campeões', accent: '#0060B1' },
  { productId: 'teclado-wooting-60he', headline: 'Rapid Trigger Analógico', sub: 'Wooting 60HE+ — O Teclado Mais Rápido do Mundo', accent: '#FF6500' },
  { productId: 'ps5-slim-disc', headline: 'PS5 Slim — Oferta Histórica', sub: 'Compare as 3 lojas e economize até R$300 no PIX', accent: '#7C3AED' },
];

const MarketplaceBadge: React.FC<{ name: string; price: number; color: string; delay: number }> = ({ name, price, color, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8, y: 20 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ delay, type: 'spring', damping: 15, stiffness: 200 }}
    className="glass rounded-xl px-3 py-2 flex flex-col items-center gap-0.5 cursor-default animate-float"
    style={{ animationDelay: `${delay}s`, border: `2px solid ${color}30` }}
  >
    <span className="text-[10px] font-semibold text-gray-600 font-brand uppercase tracking-wide">{name}</span>
    <span className="font-price font-bold text-sm" style={{ color }}>
      {price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
    </span>
  </motion.div>
);

export const HeroSection: React.FC<HeroProps> = ({ products, onSearch }) => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const progressRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const productY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const totalSlides = SLIDES.length;

  const startProgress = useCallback(() => {
    setProgress(0);
    clearInterval(progressRef.current);
    progressRef.current = setInterval(() => {
      setProgress(p => {
        if (p >= 100) return 100;
        return p + 1;
      });
    }, 50);
  }, []);

  const next = useCallback(() => {
    setCurrent(c => (c + 1) % totalSlides);
    startProgress();
  }, [totalSlides, startProgress]);

  const prev = useCallback(() => {
    setCurrent(c => (c - 1 + totalSlides) % totalSlides);
    startProgress();
  }, [totalSlides, startProgress]);

  useEffect(() => {
    startProgress();
    return () => {
      clearInterval(intervalRef.current);
      clearInterval(progressRef.current);
    };
  }, [startProgress]);

  useEffect(() => {
    if (paused) {
      clearInterval(intervalRef.current);
      clearInterval(progressRef.current);
      return;
    }
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(next, 5000);
    return () => clearInterval(intervalRef.current);
  }, [paused, next, current]);

  const slide = SLIDES[current];
  const product = products.find(p => p.id === slide.productId) ?? products[0];
  if (!product) return null;

  const minPrice = getMinPrice(product);
  const best = getBestMarketplace(product);
  const marketplaceColors = { amazon: '#FF9900', mercadolivre: '#FFE600', kabum: '#FF6500' };
  const marketplaceNames = { amazon: 'Amazon', mercadolivre: 'Mercado Livre', kabum: 'KaBuM!' };

  return (
    <div ref={heroRef} className="relative bg-white overflow-hidden" style={{ minHeight: '480px' }}>
      {/* Fundo decorativo */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-10" style={{ background: slide.accent, transform: 'translate(30%, -30%)' }} />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full blur-3xl opacity-8" style={{ background: '#003A6A', transform: 'translate(-30%, 30%)' }} />
        {/* Grid pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.025]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#003A6A" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left: Text content */}
          <motion.div style={{ opacity }} className="relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={`text-${current}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Badges top */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full text-white" style={{ background: slide.accent }}>
                    <Zap className="w-3 h-3" /> Oferta Detectada
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-gray-100 text-gray-700">
                    <TrendingDown className="w-3 h-3 text-green-600" /> Preço em Queda
                  </span>
                </div>

                <h1 className="text-3xl md:text-5xl font-syne font-bold text-navy leading-tight mb-3">
                  {slide.headline}
                </h1>
                <p className="text-gray-500 text-base md:text-lg mb-2 font-body">{slide.sub}</p>
                <p className="text-sm text-gray-600 font-brand font-medium mb-6 line-clamp-2">{product.shortName}</p>

                {/* Price */}
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-xs text-gray-500 font-medium">PIX</span>
                  <span className="text-4xl font-price font-bold text-green-600">
                    {minPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                  {best && (
                    <span className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full font-medium border border-green-200">
                      🏷️ {marketplaceNames[best.marketplace]}
                    </span>
                  )}
                </div>

                {/* CTA */}
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => onSearch(product.shortName)}
                    className="px-6 py-3 rounded-xl font-brand font-semibold text-white text-sm transition-all active:scale-95 shadow-orange"
                    style={{ background: slide.accent }}
                  >
                    Garimpar Oferta →
                  </button>
                  <button
                    onClick={() => onSearch('')}
                    className="px-6 py-3 rounded-xl font-brand font-semibold text-navy text-sm border-2 border-navy/20 hover:border-navy/40 transition-all active:scale-95"
                  >
                    Ver Todos os Produtos
                  </button>
                </div>

                {/* Trust badges */}
                <div className="flex items-center gap-4 mt-6 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5 text-green-500" /> Dados em Tempo Real</span>
                  <span className="flex items-center gap-1"><Award className="w-3.5 h-3.5 text-primary" /> IA Score {product.aiScore}/100</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Right: Product visual + floating badges */}
          <motion.div style={{ y: productY }} className="relative flex justify-center items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={`img-${current}`}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto flex items-center justify-center">
                  {/* Glow */}
                  <div className="absolute inset-4 rounded-full blur-2xl opacity-20" style={{ background: slide.accent }} />
                  <ProductVisual
                    id={product.id}
                    name={product.name}
                    category={product.category}
                    image={product.image}
                    className="w-full h-full object-contain relative z-10 drop-shadow-2xl"
                  />
                </div>

                {/* Floating marketplace badges */}
                <div className="absolute -left-8 top-8 md:-left-16">
                  {product.prices[0] && (
                    <MarketplaceBadge
                      name="Amazon"
                      price={product.prices[0].pricePix}
                      color={marketplaceColors.amazon}
                      delay={0.3}
                    />
                  )}
                </div>
                <div className="absolute -right-6 top-16 md:-right-12">
                  {product.prices[1] && (
                    <MarketplaceBadge
                      name="Mercado Livre"
                      price={product.prices[1].pricePix}
                      color="#2D6CDF"
                      delay={0.5}
                    />
                  )}
                </div>
                <div className="absolute left-4 -bottom-4 md:-bottom-8">
                  {product.prices[2] && (
                    <MarketplaceBadge
                      name="KaBuM!"
                      price={product.prices[2].pricePix}
                      color={marketplaceColors.kabum}
                      delay={0.7}
                    />
                  )}
                </div>

                {/* AI Score badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.9, type: 'spring', damping: 12 }}
                  className="absolute -right-2 -top-2 md:-right-6 md:-top-4 w-16 h-16 rounded-full flex flex-col items-center justify-center text-white shadow-orange"
                  style={{ background: `conic-gradient(${slide.accent} ${product.aiScore}%, #e5e7eb ${product.aiScore}%)` }}
                >
                  <div className="w-12 h-12 rounded-full bg-white flex flex-col items-center justify-center">
                    <span className="text-[9px] font-bold text-gray-500 leading-none">IA</span>
                    <span className="text-sm font-price font-black" style={{ color: slide.accent }}>{product.aiScore}</span>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Dynamic Island — Pill Control */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20">
        <div
          className="glass rounded-full px-4 py-2 flex items-center gap-3"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Prev */}
          <button onClick={prev} className="text-gray-500 hover:text-navy transition-colors">
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Dots + Progress */}
          <div className="flex items-center gap-1.5">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => { setCurrent(i); startProgress(); }}
                className="relative overflow-hidden rounded-full transition-all duration-300"
                style={{ width: i === current ? 28 : 7, height: 7, background: i === current ? 'transparent' : '#D1D5DB' }}
              >
                {i === current && (
                  <>
                    <span className="absolute inset-0 rounded-full bg-gray-200" />
                    <motion.span
                      className="absolute inset-y-0 left-0 rounded-full"
                      style={{ background: slide.accent, width: `${progress}%` }}
                    />
                  </>
                )}
              </button>
            ))}
          </div>

          {/* Play/Pause */}
          <button onClick={() => setPaused(p => !p)} className="text-gray-500 hover:text-navy transition-colors">
            {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>

          {/* Next */}
          <button onClick={next} className="text-gray-500 hover:text-navy transition-colors">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
