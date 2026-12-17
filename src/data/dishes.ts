import type { IngredientKind } from '../components/kitchen/Ingredient';

export type DishId = 'manty' | 'makarony' | 'kotlet' | 'podzharka' | 'zhiz' | 'lyulya';

export interface Dish {
  id: DishId;
  /** Название как в меню ресторана */
  name: string;
  /** Короткая строка о подаче */
  serving: string;
  /** Описание для карточки меню */
  description: string;
  /** Цена в сумах */
  price: number;
  /** Фото с меню, подготовленное скриптом scripts/prepare-images.mjs */
  image: string;
  /** Ингредиенты для анимации на первом экране */
  heroIngredients: IngredientKind[];
  /** Посуда для первого экрана */
  heroVessel: 'pan' | 'pot' | 'steamer' | 'grill';
  /** Подписи этапов в сцене приготовления */
  steps: [string, string, string];
}

export const dishes: Dish[] = [
  {
    id: 'manty',
    name: 'Манты',
    serving: 'с белым соусом и зеленью',
    description:
      'Тонкое тесто и сочная мясная начинка с луком, приготовленные на пару. Подаём с белым соусом с зеленью.',
    price: 45000,
    image: '/images/manty.webp',
    heroIngredients: ['dough', 'meat', 'onion', 'dough', 'meat', 'onion', 'dill'],
    heroVessel: 'steamer',
    steps: ['Свежие ингредиенты', 'Лепим и готовим на пару', 'Готово к подаче'],
  },
  {
    id: 'makarony',
    name: 'Макароны по-флотски',
    serving: 'с яичницей и сосиской',
    description:
      'Макароны с мясным фаршем в томатном соусе. В подаче — глазунья, сосиска и свежая зелень.',
    price: 45000,
    image: '/images/makarony.webp',
    heroIngredients: ['fusilli', 'mince', 'tomato', 'fusilli', 'mince', 'fusilli', 'tomato'],
    heroVessel: 'pan',
    steps: ['Свежие ингредиенты', 'Варим и перемешиваем', 'Готово к подаче'],
  },
  {
    id: 'kotlet',
    name: 'Котлет с сыром',
    serving: 'с пюре, рисом и гречкой',
    description:
      'Котлета в хрустящей панировке с расплавленным сыром внутри. Гарнир — картофельное пюре, рис с овощами и гречка.',
    price: 45000,
    image: '/images/kotlet.webp',
    heroIngredients: ['mince', 'cheese', 'crumbs', 'mince', 'cheese', 'crumbs'],
    heroVessel: 'pan',
    steps: ['Свежие ингредиенты', 'Формируем и жарим', 'Готово к подаче'],
  },
  {
    id: 'podzharka',
    name: 'Поджарка',
    serving: 'с картофелем фри и редькой',
    description:
      'Кусочки мяса, обжаренные на сильном огне до румяной корочки. Подаём с картофелем фри, редькой и укропом.',
    price: 45000,
    image: '/images/podzharka.webp',
    heroIngredients: ['meat', 'meat', 'onion', 'potato', 'meat', 'potato', 'dill'],
    heroVessel: 'pan',
    steps: ['Свежие ингредиенты', 'Обжариваем на сильном огне', 'Готово к подаче'],
  },
  {
    id: 'zhiz',
    name: 'Куриный жиз',
    serving: 'с картофелем, овощами и кунжутом',
    description:
      'Сочные кусочки курицы, обжаренные с перцем и помидором, с картофелем, луком, укропом и кунжутом.',
    price: 45000,
    image: '/images/zhiz.webp',
    heroIngredients: ['chicken', 'pepper', 'chicken', 'tomato', 'potato', 'chicken', 'onion'],
    heroVessel: 'pan',
    steps: ['Свежие ингредиенты', 'Жарим с овощами', 'Готово к подаче'],
  },
  {
    id: 'lyulya',
    name: 'Люля-кебаб',
    serving: 'с рисом, гречкой и пюре',
    description:
      'Рубленое мясо со специями, обжаренное до румяной корочки. Гарнир — рис с овощами, гречка и картофельное пюре.',
    price: 45000,
    image: '/images/lyulya.webp',
    heroIngredients: ['mince', 'onion', 'mince', 'dill', 'mince', 'onion'],
    heroVessel: 'grill',
    steps: ['Свежие ингредиенты', 'Готовим на углях', 'Готово к подаче'],
  },
];
