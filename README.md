# DevForge Studio — Fullstack сервис расчета сметы и CRM заявок

Веб-приложение для digital-агентства с интерактивным калькулятором стоимости IT-услуг и мини-CRM для обработки заказов.

## Стек технологий
- **Frontend:** React, TypeScript, Vite, Tailwind CSS v4, Motion (анимации), Zod (валидация)
- **Backend:** Node.js, Express, TypeScript, REST API

## Функционал
- Фильтрация услуг по категориям и живой поиск с debounce
- Динамический пересчет сметы (опция «Срочный запуск +30%», автоматическая скидка 10% от 2 услуг)
- Сохранение корзины в `localStorage`
- Отправка заявки с валидацией и управление статусами заказов в CRM-панели

## Запуск локально
1. **Backend:** `cd server && npm install && npm run dev`
2. **Frontend:** `cd client && npm install && npm run dev`

