import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { projectsData } from '../data/content';
import type { Project, ProjectCategory } from '../types';


const categories: ProjectCategory[] = [
  'Все',
  'Частные дома',
  'Интерьеры',
  'Общественные пространства',
];

export const Projects = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Все');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    activeCategory === 'Все'
      ? projectsData
      : projectsData.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="py-20 md:py-28 border-b border-border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Шапка секции и табы фильтрации */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-xs uppercase text-text-muted tracking-wider block mb-3">
              [ 02 / Портфолио ]
            </span>
            <h2 className="font-display font-semibold text-3xl sm:text-5xl tracking-tight">
              Избранные проекты
            </h2>
          </div>

          {/* Кнопки фильтров */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                  activeCategory === category
                    ? 'bg-bg-dark text-white border-bg-dark'
                    : 'bg-transparent text-text-muted border-border-line hover:border-text-main hover:text-text-main'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Сетка карточек */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer flex flex-col"
              >
                {/* Изображение с zoom-эффектом */}
                <div className="relative aspect-[16/10] overflow-hidden bg-stone-200 mb-4">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 right-3 w-9 h-9 bg-bg-primary/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="w-5 h-5 text-text-main" />
                  </div>
                </div>

                {/* Подпись под фото */}
                <div className="flex items-baseline justify-between gap-4 border-b border-border-line pb-3">
                  <div>
                    <h3 className="font-display font-semibold text-xl group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-text-muted mt-0.5">{project.location}</p>
                  </div>
                  <div className="font-mono text-xs text-text-muted text-right shrink-0">
                    <div>{project.area}</div>
                    <div>{project.year}</div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Модальное окно детального просмотра проекта */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-bg-primary border border-border-line max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="relative aspect-[16/9] bg-stone-200">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-bg-primary text-text-main flex items-center justify-center hover:bg-accent hover:text-white transition-colors cursor-pointer"
                  aria-label="Закрыть"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-text-muted mb-2">
                  <span>{selectedProject.category}</span>
                  <span>
                    {selectedProject.location} • {selectedProject.area} • {selectedProject.year}
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl mb-4">
                  {selectedProject.title}
                </h3>
                <p className="text-text-muted leading-relaxed mb-6">
                  {selectedProject.description}
                </p>

                <div>
                  <div className="font-mono text-xs uppercase text-text-muted mb-2">
                    Основные материалы:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.materials.map((material) => (
                      <span
                        key={material}
                        className="px-3 py-1 bg-white border border-border-line text-xs font-medium"
                      >
                        {material}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

