import Nav from './components/Nav';
import Marquee from './components/Marquee';
import Hero from './components/Hero';

export default function Home() {
  return (
    <>
      <Nav />
      <Marquee />
      <main>
        <Hero />
      </main>
    </>
  );
}
