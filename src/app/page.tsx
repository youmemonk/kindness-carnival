import Nav from './components/Nav';
import Marquee from './components/Marquee';
import Hero from './components/Hero';
import Banner from './components/Banner';

export default function Home() {
  return (
    <>
      <Nav />
      <Marquee />
      <main>
        <Hero />
        <Banner />
      </main>
    </>
  );
}
