import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  onOpenModal: () => void;
}

const navLinks = [
  { name: 'Проекты', href: '#projects' },
  { name: 'О бюро', href: '#about' },
  { name: 'Этапы', href: '#stages' },
];

export const Header = ({ onOpenModal }: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-bg-primary/85 backdrop-blur-md border-b border-border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between">
        {/* Логотип */}
        <a 
          href="#" 
          className="font-display font-bold text-xl tracking-tighter uppercase flex items-center gap-2"
        >
          <span className="w-2.5 h-2.5 bg-accent inline-block" />
          MONOLITH
        </a>

        {/* Десктопная навигация */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-text-muted hover:text-text-main transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Кнопка действия (Десктоп) */}
        <div className="hidden md:block">
          <button
            onClick={onOpenModal}
            className="group inline-flex items-center gap-2 bg-bg-dark text-white text-sm font-medium px-5 py-2.5 hover:bg-accent transition-colors cursor-pointer"
          >
            Обсудить проект
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Бургер-кнопка (Мобилка) */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-text-main"
          aria-label="Открыть меню"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Выпадающее мобильное меню */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-bg-primary border-b border-border-line"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-display font-medium py-1 border-b border-border-line/50"
                >
                  {link.name}
                </a>
              ))}
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenModal();
                }}
                className="mt-2 w-full bg-bg-dark text-white text-sm font-medium py-3.5 flex justify-center items-center gap-2"
              >
                Обсудить проект
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

