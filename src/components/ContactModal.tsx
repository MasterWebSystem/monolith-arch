import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ArrowUpRight } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal = ({ isOpen, onClose }: ContactModalProps) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [projectType, setProjectType] = useState('Частный дом');
  const [error, setError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (name.trim().length < 2) {
      setError('Пожалуйста, введите ваше имя');
      return;
    }
    if (contact.trim().length < 4) {
      setError('Укажите телефон, email или ник в Telegram');
      return;
    }

    setError('');
    setIsSubmitted(true);
  };

  const handleResetAndClose = () => {
    setIsSubmitted(false);
    setName('');
    setContact('');
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleResetAndClose}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-bg-primary border border-border-line max-w-lg w-full p-6 sm:p-10 relative"
          >
            <button
              onClick={handleResetAndClose}
              className="absolute top-5 right-5 w-9 h-9 border border-border-line flex items-center justify-center hover:bg-bg-dark hover:text-white transition-colors cursor-pointer"
              aria-label="Закрыть окно"
            >
              <X className="w-4 h-4" />
            </button>

            {isSubmitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="font-display font-semibold text-2xl mb-2">
                  Заявка принята
                </h3>
                <p className="text-text-muted text-sm leading-relaxed mb-6">
                  Спасибо, {name}! Главный архитектор свяжется с вами в течение рабочего дня для обсуждения деталей проекта.
                </p>
                <button
                  onClick={handleResetAndClose}
                  className="bg-bg-dark text-white text-sm font-medium px-6 py-3 hover:bg-accent transition-colors cursor-pointer"
                >
                  Вернуться на сайт
                </button>
              </div>
            ) : (
              <div>
                <span className="font-mono text-xs uppercase text-accent block mb-2">
                  Обсудить задачу
                </span>
                <h3 className="font-display font-semibold text-2xl sm:text-3xl mb-2">
                  Начнем работу над проектом
                </h3>
                <p className="text-text-muted text-sm mb-6">
                  Оставьте контакты — мы проведем первую консультацию и подготовим предварительный расчет.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block font-mono text-xs uppercase text-text-muted mb-1.5">
                      Ваше имя *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Александр"
                      className="w-full bg-white border border-border-line px-4 py-3 text-sm focus:outline-none focus:border-text-main"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs uppercase text-text-muted mb-1.5">
                      Телефон или Telegram *
                    </label>
                    <input
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="+7 (999) 000-00-00 или @username"
                      className="w-full bg-white border border-border-line px-4 py-3 text-sm focus:outline-none focus:border-text-main"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs uppercase text-text-muted mb-1.5">
                      Тип объекта
                    </label>
                    <select
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full bg-white border border-border-line px-4 py-3 text-sm focus:outline-none focus:border-text-main"
                    >
                      <option>Частный дом</option>
                      <option>Интерьер квартиры / пентхауса</option>
                      <option>Общественное пространство</option>
                    </select>
                  </div>

                  {error && (
                    <p className="text-xs text-accent font-medium">{error}</p>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-bg-dark text-white text-sm font-medium py-3.5 mt-2 flex items-center justify-center gap-2 hover:bg-accent transition-colors cursor-pointer"
                  >
                    Отправить заявку
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

