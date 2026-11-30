// ============================================================
// GARIMPO — Comparador Técnico Lado a Lado (até 3 produtos)
// ============================================================
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Minus, ExternalLink } from 'lucide-react';
import type { Product } from '../types';
import { getMinPrice, getBestMarketplace } from '../services/marketplaceEngine';
import { ProductVisual } from './ProductVisual';

interface ComparatorProps {
  products: Product[];
  compareList: string[];
  onToggleCompare: (id: string) => void;
  onOpenModal: () => void;
  isModalOpen: boolean;
  onClose: () => void;
}


export const CompareBar: React.FC<{ compareList: string[]; products: Product[]; onOpen: () => void; onToggle: (id: string) => void }> = ({
  compareList, products, onOpen, onToggle
}) => {
  const selected = products.filter(p => compareList.includes(p.id));
  if (selected.length === 0) return null;

  return (
    <motion.div
      initial={{ y: 80 }}
      animate={{ y: 0 }}
      exit={{ y: 80 }}
      className="fixed bottom-0 left-0 right-0 z-40 glass border-t border-gray-200"
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        <div className="flex items-center gap-2 flex-1 overflow-x-auto scrollbar-thin">
          {selected.map(p => {
            const minP = getMinPrice(p);
            return (
              <div key={p.id} className="flex items-center gap-2 bg-white rounded-xl px-3 py-2 border border-gray-200 flex-shrink-0">
                <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center">
                  <ProductVisual id={p.id} name={p.name} category={p.category} image={p.image} className="w-full h-full object-contain" />
                </div>
                <div>
                  <p className="text-xs font-brand font-semibold text-gray-900 line-clamp-1 max-w-[120px]">{p.shortName}</p>
                  <p className="text-xs font-price text-green-600 font-bold">{minP.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
                </div>
                <button onClick={() => onToggle(p.id)} className="text-gray-300 hover:text-red-400 transition-colors ml-1">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
        <button
          onClick={onOpen}
          className="flex-shrink-0 px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-brand font-semibold hover:bg-primary-light transition-all shadow-orange whitespace-nowrap"
        >
          Comparar {selected.length}/3
        </button>
      </div>
    </motion.div>
  );
};

export const CompareModal: React.FC<ComparatorProps> = ({ products, compareList, onToggleCompare, isModalOpen, onClose }) => {
  const selected = products.filter(p => compareList.includes(p.id)).slice(0, 3);

  if (!isModalOpen || selected.length < 2) return null;

  const formatPrice = (p: number) => p.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  // Collect all spec labels
  const allLabels = Array.from(new Set(selected.flatMap(p => p.specs.map(s => s.label))));
  const minPrices = selected.map(p => getMinPrice(p));
  const bestPriceIdx = minPrices.indexOf(Math.min(...minPrices));

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[150] flex items-end md:items-center justify-center p-0 md:p-4"
        style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(8px)' }}
        onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      >
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 60 }}
          transition={{ type: 'spring', damping: 26, stiffness: 300 }}
          className="bg-white rounded-t-3xl md:rounded-3xl w-full max-w-4xl max-h-[92vh] overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-5 border-b border-gray-100 flex-shrink-0">
            <h2 className="font-brand font-bold text-navy text-base">Comparador Técnico Lado a Lado</h2>
            <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
              <X className="w-4 h-4 text-gray-600" />
            </button>
          </div>

          <div className="overflow-auto scrollbar-thin flex-1">
            <table className="w-full text-sm border-collapse">
              {/* Product headers */}
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="p-4 text-left text-xs text-gray-400 font-medium w-32 bg-bg-gray sticky left-0">Especificação</th>
                  {selected.map((p, i) => {
                    const best = getBestMarketplace(p);
                    return (
                      <th key={p.id} className={`p-4 text-center border-l border-gray-100 ${i === bestPriceIdx ? 'bg-green-50' : 'bg-white'}`}>
                        <div className="flex flex-col items-center gap-2">
                          {i === bestPriceIdx && (
                            <span className="text-[9px] bg-green-500 text-white px-2 py-0.5 rounded-full font-bold">✓ MELHOR PREÇO</span>
                          )}
                          <div className="w-16 h-16 flex items-center justify-center">
                            <ProductVisual id={p.id} name={p.name} category={p.category} image={p.image} className="w-full h-full object-contain" />
                          </div>
                          <p className="text-xs font-brand font-semibold text-gray-900 line-clamp-2 max-w-[140px]">{p.shortName}</p>
                          <p className="text-sm font-price font-black text-green-700">{formatPrice(getMinPrice(p))}</p>
                          {best && (
                            <a
                              href={best.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 text-[10px] text-primary hover:underline font-medium"
                            >
                              Ir para a loja <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          )}
                          <button
                            onClick={() => onToggleCompare(p.id)}
                            className="text-[10px] text-red-400 hover:text-red-600 transition-colors flex items-center gap-0.5"
                          >
                            <X className="w-2.5 h-2.5" /> Remover
                          </button>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>

              <tbody>
                {/* Price rows */}
                {(['PIX', 'Parcelado', 'Score IA', 'Avaliação'] as const).map((rowLabel, ri) => (
                  <tr key={rowLabel} className={`border-b border-gray-50 ${ri % 2 === 0 ? 'bg-bg-gray/50' : 'bg-white'}`}>
                    <td className="p-3 text-xs text-gray-500 font-medium bg-bg-gray sticky left-0">{rowLabel}</td>
                    {selected.map((p, i) => {
                      const best = getBestMarketplace(p);
                      const vals = {
                        PIX: selected.map(sp => getMinPrice(sp)),
                        Parcelado: selected.map(sp => getBestMarketplace(sp)?.priceInstallment ?? 0),
                        'Score IA': selected.map(sp => sp.aiScore),
                        Avaliação: selected.map(sp => sp.rating),
                      };
                      const curVals = vals[rowLabel];
                      const isPrice = rowLabel === 'PIX' || rowLabel === 'Parcelado';
                      const isBestRow = isPrice
                        ? curVals[i] === Math.min(...curVals)
                        : curVals[i] === Math.max(...curVals);
                      const display = rowLabel === 'PIX' ? formatPrice(getMinPrice(p))
                        : rowLabel === 'Parcelado' ? `${best?.installments ?? 10}x ${formatPrice(best?.priceInstallment ?? 0)}`
                          : rowLabel === 'Score IA' ? `${p.aiScore}/100`
                            : `${p.rating.toFixed(1)} ★`;
                      return (
                        <td key={p.id} className={`p-3 text-center border-l border-gray-100 ${i === bestPriceIdx ? 'bg-green-50/50' : ''}`}>
                          <span className={`text-xs font-semibold flex items-center justify-center gap-1 ${isBestRow ? 'text-green-700' : 'text-gray-700'}`}>
                            {isBestRow && <Check className="w-3 h-3 text-green-500" />}
                            {display}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}

                {/* Spec rows */}
                {allLabels.map((label, li) => (
                  <tr key={label} className={`border-b border-gray-50 ${(li + 4) % 2 === 0 ? 'bg-bg-gray/50' : 'bg-white'}`}>
                    <td className="p-3 text-xs text-gray-500 font-medium bg-bg-gray sticky left-0">{label}</td>
                    {selected.map((p, i) => {
                      const spec = p.specs.find(s => s.label === label);
                      return (
                        <td key={p.id} className={`p-3 text-center border-l border-gray-100 ${i === bestPriceIdx ? 'bg-green-50/50' : ''}`}>
                          {spec ? (
                            <span className="text-xs text-gray-700">{spec.value}</span>
                          ) : (
                            <Minus className="w-3 h-3 text-gray-300 mx-auto" />
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
