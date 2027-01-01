import React from 'react';
import Layout from '@theme/Layout';
import Tones from '../components/Tones';
import HeroSection from '../components/HeroSection';
import FeaturedProjects from '../components/FeaturedProjects';
import PhilosophySection from '../components/PhilosophySection';
import FromTheLab from '../components/FromTheLab';
import CommunitySection from '../components/CommunitySection';
import SupportMidilabSection from '../components/SupportMidilabSection';

export default function Home() {
  return (
    <Layout
      title="Open electronic musical instruments"
      description="Electronic musical instruments you really own: sequencers, plugins, firmware and libraries, open from the hardware to the code. Home of JC-303 and Aciduino."
    >
      <main>
        <Tones>
          <HeroSection />
          <FeaturedProjects />
        </Tones>
        <PhilosophySection />
        <FromTheLab />
        <CommunitySection />
        <SupportMidilabSection />
      </main>
    </Layout>
  );
}
