# Rustem’s Food — сайт доставки еды (Бухара)

Одностраничный сайт ресторана с анимированными сценами приготовления каждого блюда.

**Стек:** React 19 · TypeScript · Vite · GSAP + ScrollTrigger (сцены готовки) · Motion (интерфейс) · SVG/CSS-иллюстрации.

## Запуск

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # сборка в dist/
npm run preview   # просмотр сборки
```

## Публикация (GitHub + Vercel)

1. Загрузите папку в репозиторий GitHub.
2. На vercel.com → **Add New → Project** → выберите репозиторий. Vercel сам определит Vite
   (настройки уже в `vercel.json`: команда `npm run build`, папка `dist`).

## Где что менять

| Что | Файл |
| --- | --- |
| Названия, цены, описания, фото блюд | `src/data/dishes.ts` |
| Телефоны, время работы, город, слоган | `src/data/site.ts` |
| Цвета и шрифты | `src/styles/base.css` (переменные в `:root`) |
| Сцены приготовления | `src/components/scenes/*Scene.tsx` |
| Анимация первого экрана | `src/components/HeroKitchen.tsx` |

## Изображения

Фото блюд и логотип вырезаются из оригинальных файлов заказчика (`assets-src/`) скриптом:

```bash
npm run images
```

Скрипт кладёт результат в `public/images/` (WebP с прозрачным фоном), а также делает favicon,
apple-touch-icon и картинку для соцсетей `og-image.jpg`. Чтобы заменить фото блюда — положите
новое изображение в `public/images/<id>.webp` (квадрат, блюдо по центру).

## Структура

```
src/
  components/
    Header, Hero, HeroKitchen, Marquee
    CookingSection, CookingScene       — секция и каркас сцены (пиннинг, камера, этапы, подача)
    scenes/                            — 6 уникальных сцен: манты, макароны, котлет, поджарка, жиз, люля
    kitchen/                           — векторные ингредиенты, посуда, эффекты пара/искр/огня
    Menu, DishCard, Benefits, ContactSection, Footer
    OrderContext, OrderSheet           — кнопки «Заказать» → панель с двумя номерами (tel:)
  data/   dishes.ts, site.ts
  lib/    gsap.ts                      — регистрация плагинов и хелперы анимаций
  styles/ base.css, scene.css, sections.css
```

## Доступность и производительность

- `prefers-reduced-motion`: сцены не закрепляются, сразу показывается готовое блюдо; автопрокрутка
  первого экрана заменяется простой сменой фото.
- Эффекты (пар, искры, огонь) — лёгкие CSS-анимации без фильтров; сцены — SVG, анимируются только
  `transform` и `opacity`.
- Анимация первого экрана ставится на паузу, когда он не виден.
