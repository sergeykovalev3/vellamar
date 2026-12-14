import { ScrollRestoration } from 'react-router';
import { Contact } from '../site/home/Contact';
import { ConfiguratorInvite } from '../site/home/ConfiguratorInvite';
import { DayToNight } from '../site/home/DayToNight';
import { Hero } from '../site/home/Hero';
import { Materials } from '../site/home/Materials';
import { Process } from '../site/home/Process';
import { Projects } from '../site/home/Projects';
import { Statement } from '../site/home/Statement';
import { WaterBand } from '../site/home/WaterBand';
import { Footer } from '../site/Footer';
import { Header } from '../site/Header';

export function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Statement />
        <Projects />
        <DayToNight />
        <WaterBand />
        <Materials />
        <Process />
        <ConfiguratorInvite />
        <Contact />
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  );
}
