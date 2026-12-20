import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { stagesData } from '../data/content';

export const Stages = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleStage = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="stages" className="py-20 md:py-28 border-b border-border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Левая колонка */}
          <div className="lg:col-span-4">
            <span className="font-mono text-xs uppercase text-text-muted tracking-wider block mb-3">
              [ 03 / Процесс ]
            </span>
            <h2 className="font-display font-semibold text-3xl sm:text-5xl tracking-tight mb-4">
              Этапы работы
            </h2>
            <p className="text-text-muted text-sm sm:text-base leading-relaxed">
              Прозрачный процесс с фиксированными сроками и понятным результатом на каждом шаге.
            </p>
          </div>

          {/* Правая колонка — Аккордеон */}
          <div className="lg:col-span-8 border-t border-border-line">
            {stagesData.map((stage, index) => {
              const isOpen = openIndex === index;

              return (
                <div key={stage.number} className="border-b border-border-line">
                  <button
                    onClick={() => toggleStage(index)}
                    className="w-full py-6 flex items-center justify-between gap-4 text-left group cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-baseline gap-4 sm:gap-8">
                      <span className="font-mono text-sm text-accent">
                        {stage.number}
                      </span>
                      <span className="font-display font-medium text-xl sm:text-2xl group-hover:text-accent transition-colors">
                        {stage.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="hidden sm:inline-block font-mono text-xs text-text-muted">
                        {stage.duration}
                      </span>
                      <span className="w-8 h-8 border border-border-line flex items-center justify-center group-hover:border-text-main transition-colors">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8 pl-8 sm:pl-14 pr-4">
                          <div className="sm:hidden font-mono text-xs text-text-muted mb-3">
                            Срок: {stage.duration}
                          </div>
                          <p className="text-text-muted leading-relaxed mb-5 max-w-2xl">
                            {stage.description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {stage.deliverables.map((item) => (
                              <span
                                key={item}
                                className="font-mono text-xs px-3 py-1 bg-white border border-border-line"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

