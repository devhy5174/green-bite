import { SECTIONS } from './data/navigation';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import BrandStory from './components/sections/BrandStory';
import SignatureMenu from './components/sections/SignatureMenu';
import OurSpace from './components/sections/OurSpace';
import ContactVisit from './components/sections/ContactVisit';
import FloatingContact from './components/ui/FloatingContact';

const show = (id: string) =>
  SECTIONS.find(s => s.id === id)?.visible !== false;

export default function App() {
  return (
    <>
      <Header />
      {/* 고정 헤더 높이만큼 본문 밀어내기: 모바일 h-16 / md h-20 */}
      <div className="pt-16 md:pt-20">
        <main>
          <Hero />
          {show('brand')   && <BrandStory />}
          {show('menu')    && <SignatureMenu />}
          {show('space')   && <OurSpace />}
          {show('contact') && <ContactVisit />}
        </main>
        <Footer />
      </div>
      <FloatingContact />
    </>
  );
}
