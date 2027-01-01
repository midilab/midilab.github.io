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
      description="Open source instruments for electronic music: synth plugins, MIDI sequencers, boards and code libraries. Home of JC-303 and Aciduino."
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
