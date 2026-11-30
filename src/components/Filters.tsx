// ============================================================
// GARIMPO — Filtros Laterais
// ============================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, Cpu, Gamepad2, Monitor, Home, Star, X, ChevronDown, ChevronUp } from 'lucide-react';
import type { FilterState, Category, Marketplace } from '../types';

interface FiltersProps {
  filters: FilterState;
  onChange: (f: FilterState) => void;
  onClose?: () => void;
}

const CATEGORIES: { value: Category; label: string; icon: React.ReactNode }[] = [
  { value: 'hardware', label: 'Hardware & PC Gamer', icon: <Cpu className="w-4 h-4" /> },
  { value: 'perifericos', label: 'Periféricos', icon: <Monitor className="w-4 h-4" /> },
  { value: 'consoles', label: 'Consoles & Games', icon: <Gamepad2 className="w-4 h-4" /> },
  { value: 'smarthome', label: 'Smart Home', icon: <Home className="w-4 h-4" /> },
  { value: 'colecionaveis', label: 'Colecionáveis Geek', icon: <Star className="w-4 h-4" /> },
];

const MARKETPLACES: { value: Marketplace | 'all'; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'amazon', label: 'Amazon Brasil' },
  { value: 'mercadolivre', label: 'Mercado Livre' },
  { value: 'kabum', label: 'KaBuM!' },
];

const SORT_OPTIONS = [
  { value: 'price_asc', label: 'Menor Preço' },
  { value: 'discount', label: 'Maior Desconto' },
  { value: 'ai_score', label: 'Melhor Score IA' },
  { value: 'reviews', label: 'Mais Avaliados' },
] as const;

export const Filters: React.FC<FiltersProps> = ({ filters, onChange, onClose }) => {
  const [openSections, setOpenSections] = useState({ cat: true, price: true, loja: true, opcoes: true, ordem: true });
  const toggle = (s: keyof typeof openSections) => setOpenSections(prev => ({ ...prev, [s]: !prev[s] }));

  const toggleCategory = (cat: Category) => {
    const cats = filters.categories.includes(cat)
      ? filters.categories.filter(c => c !== cat)
      : [...filters.categories, cat];
    onChange({ ...filters, categories: cats });
  };

  const Section: React.FC<{ id: keyof typeof openSections; label: string; children: React.ReactNode }> = ({ id, label, children }) => (
    <div className="border-b border-gray-100 pb-4 mb-4 last:border-0 last:mb-0">
      <button
        onClick={() => toggle(id)}
        className="w-full flex items-center justify-between mb-3 text-sm font-brand font-semibold text-gray-800 hover:text-navy transition-colors"
      >
        {label}
        {openSections[id] ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
      </button>
      {openSections[id] && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>{children}</motion.div>}
    </div>
  );

  return (
    <div className="bg-white rounded-2xl card-shadow p-5 w-full">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-brand font-bold text-navy flex items-center gap-2 text-sm">
          <SlidersHorizontal className="w-4 h-4 text-primary" /> Filtros
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onChange({ categories: [], minPrice: 0, maxPrice: 50000, marketplace: 'all', freeShipping: false, minDiscount: 0, sortBy: 'ai_score' })}
            className="text-xs text-primary hover:text-primary-light font-medium transition-colors"
          >
            Limpar
          </button>
          {onClose && (
            <button onClick={onClose} className="lg:hidden text-gray-400 hover:text-gray-600">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Categorias */}
      <Section id="cat" label="Categoria">
        <div className="space-y-1.5">
          {CATEGORIES.map(cat => (
            <label key={cat.value} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.categories.includes(cat.value)}
                onChange={() => toggleCategory(cat.value)}
                className="w-4 h-4 rounded border-gray-300 accent-primary cursor-pointer"
              />
              <span className="flex items-center gap-1.5 text-sm text-gray-700 group-hover:text-navy transition-colors">
                <span className="text-gray-400">{cat.icon}</span>
                {cat.label}
              </span>
            </label>
          ))}
        </div>
      </Section>

      {/* Faixa de preço */}
      <Section id="price" label="Faixa de Preço">
        <div className="space-y-3">
          <input
            type="range"
            min={0}
            max={25000}
            step={100}
            value={filters.maxPrice}
            onChange={e => onChange({ ...filters, maxPrice: Number(e.target.value) })}
            className="w-full accent-primary"
          />
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="text-xs text-gray-500 mb-1 block">Mínimo</label>
              <input
                type="number"
                value={filters.minPrice}
                min={0}
                max={filters.maxPrice}
                onChange={e => onChange({ ...filters, minPrice: Number(e.target.value) })}
                className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-sm text-gray-800 focus:border-primary outline-none"
              />
            </div>
            <div className="flex-1">
              <label className="text-xs text-gray-500 mb-1 block">Máximo</label>
              <input
                type="number"
                value={filters.maxPrice}
                min={filters.minPrice}
                max={50000}
                onChange={e => onChange({ ...filters, maxPrice: Number(e.target.value) })}
                className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-sm text-gray-800 focus:border-primary outline-none"
              />
            </div>
          </div>
          <div className="flex justify-between text-xs text-gray-400">
            <span>R${filters.minPrice.toLocaleString()}</span>
            <span>até R${filters.maxPrice.toLocaleString()}</span>
          </div>
        </div>
      </Section>

      {/* Loja com Melhor Preço */}
      <Section id="loja" label="Loja com Melhor Preço">
        <div className="space-y-1.5">
          {MARKETPLACES.map(mp => (
            <label key={mp.value} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="radio"
                name="marketplace"
                checked={filters.marketplace === mp.value}
                onChange={() => onChange({ ...filters, marketplace: mp.value })}
                className="w-4 h-4 accent-primary cursor-pointer"
              />
              <span className="text-sm text-gray-700 group-hover:text-navy transition-colors">{mp.label}</span>
            </label>
          ))}
        </div>
      </Section>

      {/* Opções extras */}
      <Section id="opcoes" label="Opções">
        <div className="space-y-3">
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.freeShipping}
              onChange={e => onChange({ ...filters, freeShipping: e.target.checked })}
              className="w-4 h-4 rounded border-gray-300 accent-primary cursor-pointer"
            />
            <span className="text-sm text-gray-700">Frete Grátis</span>
          </label>
          <div>
            <label className="text-xs text-gray-500 mb-1.5 block">Desconto Mínimo: <strong className="text-primary">{filters.minDiscount}%</strong></label>
            <input
              type="range"
              min={0}
              max={80}
              value={filters.minDiscount}
              onChange={e => onChange({ ...filters, minDiscount: Number(e.target.value) })}
              className="w-full accent-primary"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-0.5">
              <span>0%</span>
              <span>80%</span>
            </div>
          </div>
        </div>
      </Section>

      {/* Ordenação */}
      <Section id="ordem" label="Ordenar por">
        <div className="space-y-1.5">
          {SORT_OPTIONS.map(opt => (
            <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="radio"
                name="sortBy"
                checked={filters.sortBy === opt.value}
                onChange={() => onChange({ ...filters, sortBy: opt.value })}
                className="w-4 h-4 accent-primary cursor-pointer"
              />
              <span className="text-sm text-gray-700 group-hover:text-navy transition-colors">{opt.label}</span>
            </label>
          ))}
        </div>
      </Section>
    </div>
  );
};
