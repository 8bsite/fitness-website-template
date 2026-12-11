import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Method from '@/components/sections/Method';
import Disciplines from '@/components/sections/Disciplines';
import Coaches from '@/components/sections/Coaches';
import Lab from '@/components/sections/Lab';
import Week from '@/components/sections/Week';
import Stories from '@/components/sections/Stories';
import Recovery from '@/components/sections/Recovery';
import Membership from '@/components/sections/Membership';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Method />
        <Disciplines />
        <Coaches />
        <Lab />
        <Week />
        <Stories />
        <Recovery />
        <Membership />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
