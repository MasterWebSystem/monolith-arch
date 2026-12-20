import { ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onOpenModal: () => void;
}

export const Footer = ({ onOpenModal }: FooterProps) => {
  return (
    <footer className="bg-bg-dark text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Верхний CTA-блок */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-16 border-b border-white/15">
          <div>
            <span className="font-mono text-xs uppercase text-white/50 block mb-3">
              [ Готовы к диалогу ]
            </span>
            <h2 className="font-display font-semibold text-3xl sm:text-5xl tracking-tight max-w-xl">
              Есть участок или помещение? Давайте обсудим идею.
            </h2>
          </div>

          <button
            onClick={onOpenModal}
            className="self-start md:self-auto inline-flex items-center gap-2 bg-accent text-white text-sm font-medium px-7 py-4 hover:bg-white hover:text-text-main transition-colors cursor-pointer"
          >
            Оставить заявку
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Контакты и навигация */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-12 border-b border-white/15 text-sm">
          <div>
            <div className="font-mono text-xs uppercase text-white/40 mb-3">Офис в Москве</div>
            <p className="text-white/80 leading-relaxed">
              Берсеневская наб., 6с3<br />
              Красный Октябрь, 4 этаж
            </p>
          </div>

          <div>
            <div className="font-mono text-xs uppercase text-white/40 mb-3">Связь</div>
            <a href="tel:+74950000000" className="block text-white/80 hover:text-accent mb-1">
              +7 (495) 123-45-67
            </a>
            <a href="mailto:hello@monolith.arch" className="block text-white/80 hover:text-accent">
              contact@monolith.arch
            </a>
          </div>

          <div>
            <div className="font-mono text-xs uppercase text-white/40 mb-3">Разделы</div>
            <ul className="space-y-1.5 text-white/80">
              <li><a href="#projects" className="hover:text-white">Проекты</a></li>
              <li><a href="#about" className="hover:text-white">О бюро</a></li>
              <li><a href="#stages" className="hover:text-white">Этапы работы</a></li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-xs uppercase text-white/40 mb-3">Соцсети</div>
            <ul className="space-y-1.5 text-white/80">
              <li><a href="#telegram" className="hover:text-white">Telegram</a></li>
              <li><a href="#behance" className="hover:text-white">Behance</a></li>
              <li><a href="#pinterest" className="hover:text-white">Pinterest</a></li>
            </ul>
          </div>
        </div>

        {/* Нижняя копирайт-строка */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-white/40">
          <div>© {new Date().getFullYear()} MONOLITH ARCHITECTURE BUREAU</div>
          <div>ВСЕ ПРАВА ЗАЩИЩЕНЫ</div>
        </div>
      </div>
    </footer>
  );
};

