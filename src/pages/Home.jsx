import React from 'react';
import Hero from '../components/Hero';
import AttendeeExperience from '../components/AttendeeExperience';
import TestimonialQuote from '../components/TestimonialQuote';
import WelcomeStudio from '../components/WelcomeStudio';
import DriveRevenue from '../components/DriveRevenue';
import HowItWorks from '../components/HowItWorks';
import Integrations from '../components/Integrations';
import LovedAndTrusted from '../components/LovedAndTrusted';
import EndlessOpportunities from '../components/EndlessOpportunities';
import RecentArticles from '../components/RecentArticles';
import JoinUsEvent from '../components/JoinUsEvent';
import Newsletter from '../components/Newsletter';
import FinalCTA from '../components/FinalCTA';

export default function Home({ onOpenDemo }) {
  return (
    <>
      <Hero onOpenDemo={onOpenDemo} />
      <AttendeeExperience />
      <TestimonialQuote onOpenDemo={onOpenDemo} />
      <WelcomeStudio onOpenDemo={onOpenDemo} />
      <DriveRevenue />
      <HowItWorks onOpenDemo={onOpenDemo} />
      <Integrations />
      <LovedAndTrusted />
      <EndlessOpportunities />
      <RecentArticles />
      <JoinUsEvent onOpenDemo={onOpenDemo} />
      <Newsletter />
      <FinalCTA onOpenDemo={onOpenDemo} />
    </>
  );
}
