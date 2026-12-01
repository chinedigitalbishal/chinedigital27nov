import React from 'react';
import { PageRoute, PortfolioProject } from '../types';
import { HomePage } from './HomePage';
import { HeroDeveloperStudio } from '../components/HeroDeveloperStudio';
import robotCoderCutoutPng from '../assets/images/home2-robot-macbook-cutout.webp';

interface Home2PageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectProject: (project: PortfolioProject) => void;
  onOpenEstimator: () => void;
}

/**
 * Alternative homepage (/home2) preserving identical left-side copy, navigation,
 * floating interactive panels, orbital tech logos, CTAs, and SEO sections while
 * replacing the central human developer visual with the futuristic robotic coder.
 */
export const Home2Page: React.FC<Home2PageProps> = ({
  onNavigate,
  onSelectProject,
  onOpenEstimator,
}) => {
  return (
    <HomePage
      onNavigate={onNavigate}
      onSelectProject={onSelectProject}
      onOpenEstimator={onOpenEstimator}
      heroRightSlot={
        <HeroDeveloperStudio
          onNavigate={onNavigate}
          centerCutoutSrc={robotCoderCutoutPng}
          centerCutoutAlt="Futuristic AI humanoid robot engineer actively coding on a laptop in the interactive Chine Digital studio"
        />
      }
    />
  );
};

export default Home2Page;
