import Nav from './components/Nav';
import Marquee from './components/Marquee';
import Hero from './components/Hero';
import Banner from './components/Banner';
import InfoStrip from './components/InfoStrip';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <Marquee />
      <main>
        <Hero />
        <Banner />
        <InfoStrip />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
