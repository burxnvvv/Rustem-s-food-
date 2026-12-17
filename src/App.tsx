import { Benefits } from './components/Benefits';
import { ContactSection } from './components/ContactSection';
import { CookingSection } from './components/CookingSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { KitchenDefs } from './components/kitchen/KitchenDefs';
import { Marquee } from './components/Marquee';
import { Menu } from './components/Menu';
import { OrderProvider } from './components/OrderContext';

export default function App() {
  return (
    <OrderProvider>
      <KitchenDefs />
      <a className="skip" href="#menu">
        Перейти к меню
      </a>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <CookingSection />
        <Menu />
        <Benefits />
        <ContactSection />
      </main>
      <Footer />
    </OrderProvider>
  );
}
