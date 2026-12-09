import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Recognition from '@/components/Recognition';
import KnowHow from '@/components/KnowHow';
import Pace from '@/components/Pace';
import MachineFinder from '@/components/MachineFinder';
import BuyBack from '@/components/BuyBack';
import Numbers from '@/components/Numbers';
import VideoSection from '@/components/VideoSection';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';
import { demos, stories } from '@/data/content';
import { delay } from '@/lib/anim';

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <Header />
      <main id="main">
        <Hero />
        <Recognition />
        <KnowHow />
        <Pace />
        <MachineFinder />
        <BuyBack />
        <Numbers />

        <VideoSection
          id="stories"
          titleId="stories-title"
          title={<>You’re not<br />starting alone.</>}
          aside={
            <p className="lead" data-reveal style={delay(120)}>
              A first batch. A new routine. The confidence that comes from making something yourself.
            </p>
          }
          videos={stories}
        />

        <VideoSection
          id="videos"
          titleId="videos-title"
          className="gallery"
          title={<>See it for yourself.</>}
          aside={
            <a className="link" href="https://www.youtube.com/@maharashtranavudyojak" target="_blank" rel="noopener" data-reveal style={delay(120)}>
              Visit our YouTube channel
              <svg aria-hidden="true"><use href="#i-external" /></svg>
            </a>
          }
          videos={demos}
        />

        <Contact />
      </main>
      <Footer />
    </>
  );
}
