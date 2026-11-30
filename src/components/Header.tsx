// ============================================================
// GARIMPO — Header com Busca + Alertas
// ============================================================
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bell, Heart, Menu, X, Cpu, Gamepad2, Monitor, Home, Star, ChevronDown, Zap } from 'lucide-react';
import { GarimpoLogo } from './Logo';
import { getSuggestions } from '../services/marketplaceEngine';
import type { PriceAlert } from '../types';

interface HeaderProps {
  onSearch: (q: string) => void;
  alerts: PriceAlert[];
  onOpenAlerts: () => void;
  compareCount: number;
  onOpenCompare: () => void;
  initialQuery?: string;
}

const categories = [
  { label: 'Hardware & PC Gamer', icon: <Cpu className="w-4 h-4" />, value: 'hardware' },
  { label: 'Periféricos', icon: <Monitor className="w-4 h-4" />, value: 'perifericos' },
  { label: 'Consoles & Games', icon: <Gamepad2 className="w-4 h-4" />, value: 'consoles' },
  { label: 'Smart Home', icon: <Home className="w-4 h-4" />, value: 'smarthome' },
  { label: 'Colecionáveis Geek', icon: <Star className="w-4 h-4" />, value: 'colecionaveis' },
];

export const Header: React.FC<HeaderProps> = ({
  onSearch,
  alerts,
  onOpenAlerts,
  compareCount,
  onOpenCompare,
  initialQuery = '',
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [suggestions, setSuggestions] = useState<{ label: string; price: number; category: string }[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleInputChange = (val: string) => {
    setQuery(val);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      if (val.length >= 2) {
        const s = await getSuggestions(val);
        setSuggestions(s);
        setShowSuggestions(true);
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    }, 200);
  };

  const doSearch = (q: string) => {
    setShowSuggestions(false);
    onSearch(q);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') doSearch(query);
    if (e.key === 'Escape') setShowSuggestions(false);
  };

  const formatPrice = (p: number) =>
    p.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  return (
    <header className={`sticky top-0 z-50 transition-shadow duration-300 ${scrolled ? 'shadow-xl' : 'shadow-sm'}`}>
      {/* Top bar */}
      <div className="bg-navy px-4 py-2 text-xs text-blue-200 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="flex items-center gap-1"><Zap className="w-3 h-3 text-primary" /> Comparando Amazon, Mercado Livre e KaBuM! em tempo real</span>
        </div>
        <span className="hidden sm:block text-blue-300">🇧🇷 Preços em Reais (BRL)</span>
      </div>

      {/* Main header */}
      <div className="bg-navy px-4 md:px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          {/* Logo */}
          <button onClick={() => { setQuery(''); onSearch(''); }} className="flex-shrink-0 hover:opacity-85 transition-opacity">
            <GarimpoLogo variant="light" size="md" />
          </button>

          {/* Search bar */}
          <div className="flex-1 relative max-w-2xl mx-auto">
            <div className="relative">
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={e => handleInputChange(e.target.value)}
                onKeyDown={handleKey}
                onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                placeholder="Busque: RTX 4070, PS5, Ryzen 7, Teclado Mecânico..."
                className="w-full pl-5 pr-14 py-3 rounded-xl text-sm font-body bg-white text-gray-900 placeholder-gray-400 outline-none focus:ring-2 focus:ring-primary transition-all"
              />
              <button
                onClick={() => doSearch(query)}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary hover:bg-primary-light text-white p-2 rounded-lg transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>

            {/* Autocomplete Dropdown */}
            <AnimatePresence>
              {showSuggestions && suggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl card-shadow border border-gray-100 overflow-hidden z-50"
                >
                  {suggestions.map((s, i) => (
                    <button
                      key={i}
                      onMouseDown={() => { setQuery(s.label); doSearch(s.label); }}
                      className="w-full flex items-center justify-between px-4 py-3 hover:bg-bg-gray transition-colors text-left border-b border-gray-50 last:border-0"
                    >
                      <div className="flex items-center gap-2">
                        <Search className="w-3.5 h-3.5 text-gray-400" />
                        <span className="text-sm text-gray-800 font-medium">{s.label}</span>
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full capitalize">{s.category}</span>
                      </div>
                      <span className="text-xs font-price font-semibold text-green-600">
                        A partir de {formatPrice(s.price)}
                      </span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Action buttons */}
          <div className="hidden md:flex items-center gap-2 flex-shrink-0">
            {/* Alerts */}
            <button
              onClick={onOpenAlerts}
              className="relative flex flex-col items-center gap-0.5 text-blue-200 hover:text-white transition-colors px-3 py-1"
            >
              <div className="relative">
                <Bell className="w-5 h-5" />
                {alerts.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-primary text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {alerts.length > 9 ? '9+' : alerts.length}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium">Alertas</span>
            </button>

            {/* Compare */}
            {compareCount > 0 && (
              <button
                onClick={onOpenCompare}
                className="flex flex-col items-center gap-0.5 text-blue-200 hover:text-white transition-colors px-3 py-1"
              >
                <div className="relative">
                  <Heart className="w-5 h-5" />
                  <span className="absolute -top-1.5 -right-1.5 bg-green-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {compareCount}
                  </span>
                </div>
                <span className="text-[10px] font-medium">Comparar</span>
              </button>
            )}
          </div>

          {/* Mobile menu */}
          <button className="md:hidden text-white" onClick={() => setMobileOpen(v => !v)}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Category nav */}
      <div className="bg-navy border-t border-blue-900/40 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-1 overflow-x-auto scrollbar-thin py-1.5">
          {categories.map(cat => (
            <button
              key={cat.value}
              onClick={() => onSearch(cat.label)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-blue-200 hover:text-white hover:bg-white/10 transition-all whitespace-nowrap text-xs font-medium flex-shrink-0"
            >
              {cat.icon}
              {cat.label}
              <ChevronDown className="w-3 h-3 opacity-60" />
            </button>
          ))}
        </div>
      </div>

      {/* Mobile menu panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-navy border-t border-blue-800 overflow-hidden"
          >
            <div className="p-4 flex flex-col gap-2">
              {categories.map(cat => (
                <button
                  key={cat.value}
                  onClick={() => { onSearch(cat.label); setMobileOpen(false); }}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-blue-200 hover:text-white hover:bg-white/10 transition-all text-sm"
                >
                  {cat.icon} {cat.label}
                </button>
              ))}
              <div className="flex gap-3 mt-2">
                <button onClick={onOpenAlerts} className="flex items-center gap-1.5 text-blue-200 text-sm">
                  <Bell className="w-4 h-4" /> Alertas {alerts.length > 0 && <span className="bg-primary text-white text-xs px-1.5 rounded-full">{alerts.length}</span>}
                </button>
                {compareCount > 0 && (
                  <button onClick={onOpenCompare} className="flex items-center gap-1.5 text-blue-200 text-sm">
                    <Heart className="w-4 h-4" /> Comparar ({compareCount})
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
