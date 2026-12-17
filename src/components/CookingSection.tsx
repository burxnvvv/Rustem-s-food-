import type { ComponentType } from 'react';
import { dishes, type Dish, type DishId } from '../data/dishes';
import { KotletScene } from './scenes/KotletScene';
import { LyulyaScene } from './scenes/LyulyaScene';
import { MakaronyScene } from './scenes/MakaronyScene';
import { MantyScene } from './scenes/MantyScene';
import { PodzharkaScene } from './scenes/PodzharkaScene';
import { ZhizScene } from './scenes/ZhizScene';

type SceneProps = { dish: Dish; index: number; total: number };

const SCENES: Record<DishId, ComponentType<SceneProps>> = {
  manty: MantyScene,
  makarony: MakaronyScene,
  kotlet: KotletScene,
  podzharka: PodzharkaScene,
  zhiz: ZhizScene,
  lyulya: LyulyaScene,
};

/** Секция «Интерактивное приготовление»: шесть сцен, каждая — своя последовательность */
export function CookingSection() {
  return (
    <section className="cooking" id="kitchen" aria-labelledby="kitchen-title">
      <div className="cooking__intro">
        <span className="eyebrow">Наша кухня</span>
        <h2 className="title-l" id="kitchen-title">
          Смотрите, как мы <span className="script">готовим</span>
        </h2>
        <p>Прокручивайте страницу — и каждое блюдо пройдёт путь от свежих ингредиентов до готовой порции.</p>
        <nav className="cooking__nav" aria-label="Перейти к блюду">
          {dishes.map((d) => (
            <a key={d.id} href={`#cook-${d.id}`}>
              {d.name}
            </a>
          ))}
          <a href="#menu">Сразу в меню →</a>
        </nav>
      </div>
      {dishes.map((d, i) => {
        const Scene = SCENES[d.id];
        return <Scene key={d.id} dish={d} index={i} total={dishes.length} />;
      })}
    </section>
  );
}
