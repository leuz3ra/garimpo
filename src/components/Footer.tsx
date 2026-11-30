// ============================================================
// GARIMPO — Footer
// ============================================================
import React from 'react';
import { GarimpoLogo } from './Logo';
import { ExternalLink, Share2, Mail, Heart } from 'lucide-react';

export const Footer: React.FC = () => (
  <footer className="bg-navy text-white mt-auto">
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        {/* Brand */}
        <div className="md:col-span-1">
          <GarimpoLogo variant="light" size="md" />
          <p className="text-blue-200 text-sm mt-3 leading-relaxed">
            O melhor comparador de preços tech & geek do Brasil. Encontre as melhores ofertas em Amazon, Mercado Livre e KaBuM!.
          </p>
          <div className="flex items-center gap-3 mt-4">
            <a href="#" className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
              <Share2 className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
              <Mail className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
              <Heart className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Links */}
        {[
          {
            title: 'Categorias',
            links: ['Hardware & PC Gamer', 'Periféricos', 'Consoles & Games', 'Smart Home', 'Colecionáveis Geek'],
          },
          {
            title: 'Marketplaces',
            links: ['Amazon Brasil', 'Mercado Livre', 'KaBuM!'],
          },
          {
            title: 'GARIMPO',
            links: ['Como funciona', 'Score de IA', 'Alertas de Preço', 'Comparador Técnico', 'Política de Privacidade'],
          },
        ].map(section => (
          <div key={section.title}>
            <h4 className="font-brand font-semibold text-sm mb-4 text-white">{section.title}</h4>
            <ul className="space-y-2">
              {section.links.map(link => (
                <li key={link}>
                  <a href="#" className="text-blue-200 hover:text-white text-sm transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Disclaimer + copyright */}
      <div className="border-t border-blue-900 pt-6 space-y-3">
        <p className="text-xs text-blue-300 leading-relaxed">
          <strong className="text-blue-100">⚠️ Aviso Legal:</strong> O GARIMPO é uma plataforma de comparação de preços. Os preços exibidos são obtidos via APIs públicas e catálogo curado em tempo real, podendo sofrer alterações. Sempre confirme o preço final no marketplace antes de comprar. Os links de parceiros podem gerar comissão para manter o serviço gratuito.
        </p>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-blue-400">
          <span>© 2024 GARIMPO Tech & Geek. Todos os direitos reservados.</span>
          <span className="flex items-center gap-1">
            Feito com ❤️ para o Brasil · API Pública Mercado Livre
            <ExternalLink className="w-3 h-3" />
          </span>
        </div>
      </div>
    </div>
  </footer>
);
