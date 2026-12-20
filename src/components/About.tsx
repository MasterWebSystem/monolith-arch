import { motion } from 'framer-motion';
import { statsData } from '../data/content';

export const About = () => {
  return (
    <section id="about" className="py-20 md:py-28 border-b border-border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Верхняя часть: заголовок и манифест */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs uppercase text-text-muted tracking-wider">
              [ 01 / О бюро ]
            </span>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8"
          >
            <h2 className="font-display font-medium text-2xl sm:text-4xl leading-snug mb-6">
              Мы верим, что архитектура не должна спорить с окружением. Наша задача — убрать всё лишнее, оставив чистую форму, свет и функциональность.
            </h2>
            <p className="text-text-muted text-base sm:text-lg max-w-2xl leading-relaxed">
              Команда MONOLITH объединяет архитекторов, конструкторов и светодизайнеров. Мы ведем проект от первого эскиза на салфетке до авторского надзора и расстановки мебели.
            </p>
          </motion.div>
        </div>

        {/* Сетка с цифрами */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-border-line">
          {statsData.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 border-r border-b border-border-line flex flex-col justify-between bg-bg-primary hover:bg-white/60 transition-colors"
            >
              <div>
                <div className="font-display font-bold text-5xl sm:text-6xl text-text-main mb-3 tracking-tight">
                  {stat.value}
                </div>
                <div className="font-medium text-lg mb-2">{stat.label}</div>
              </div>
              <p className="text-sm text-text-muted leading-relaxed mt-4">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

