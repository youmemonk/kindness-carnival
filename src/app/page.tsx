import Nav from './components/Nav';
import Marquee from './components/Marquee';
import Hero from './components/Hero';
import Banner from './components/Banner';
import InfoStrip from './components/InfoStrip';

export default function Home() {
  return (
    <>
      <Nav />
      <Marquee />
      <main>
        <Hero />
        <Banner />
        <InfoStrip />
      </main>
    </>
  );
}
