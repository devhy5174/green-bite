import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import BrandStory from './components/sections/BrandStory';
import SignatureMenu from './components/sections/SignatureMenu';
import OurSpace from './components/sections/OurSpace';
import ContactVisit from './components/sections/ContactVisit';

export default function App() {
  return (
    <>
      <Header />
      {/* 고정 헤더 높이만큼 본문 밀어내기: 모바일 h-16 / md h-20 */}
      <div className="pt-16 md:pt-20">
        <main>
          <Hero />
          <BrandStory />
          <SignatureMenu />
          <OurSpace />
          <ContactVisit />
        </main>
        <Footer />
      </div>
    </>
  );
}
