import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';

interface HeroProps {
  onOpenModal: () => void;
}

export const Hero = ({ onOpenModal }: HeroProps) => {
  return (
    <section className="pt-12 pb-20 md:pt-20 md:pb-28 border-b border-border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Верхняя техническая строка */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-border-line font-mono text-xs uppercase text-text-muted"
        >
          <span>Архитектурное бюро полного цикла</span>
          <span>Москва / Санкт-Петербург — 55.7558° N</span>
        </motion.div>

        {/* Главный заголовок */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 md:mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-8 font-display font-semibold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.05]"
          >
            Проектируем пространства, в которых хочется жить
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-4 flex flex-col items-start gap-6"
          >
            <p className="text-text-muted text-base leading-relaxed">
              Создаем частные резиденции, минималистичные интерьеры и общественные здания с фокусом на естественный свет и чистую геометрию.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 border border-text-main px-6 py-3 text-sm font-medium hover:bg-text-main hover:text-white transition-colors"
              >
                Смотреть работы
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <button
                onClick={onOpenModal}
                className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline py-3 px-2 cursor-pointer"
              >
                Рассчитать стоимость
              </button>
            </div>
          </motion.div>
        </div>

        {/* Главное панорамное изображение */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative w-full aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-stone-300"
        >
          <img
            src="https://i.pinimg.com/736x/af/ca/92/afca9290d3681d4fe6f77f627e2d8c6c.jpg"
            alt="Современный минималистичный дом из бетона и стекла"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 left-4 bg-bg-primary/90 backdrop-blur-sm px-3 py-1.5 font-mono text-xs">
            VILLA NORD — 420 М² / 2025
          </div>
        </motion.div>
      </div>
    </section>
  );
};

