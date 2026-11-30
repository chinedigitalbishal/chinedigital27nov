import React from 'react';
import { PageRoute, PortfolioProject } from '../types';
import { HomePage } from './HomePage';
import { HeroWorkstationStudio } from '../components/HeroWorkstationStudio';

interface Home2PageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectProject: (project: PortfolioProject) => void;
  onOpenEstimator: () => void;
}

/**
 * Alternative homepage (/home2) preserving identical left-side copy, navigation,
 * CTAs, and SEO sections while swapping the right-side hero visual for the
 * photorealistic digital agency workstation studio scene.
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
      heroRightSlot={<HeroWorkstationStudio onNavigate={onNavigate} />}
    />
  );
};

export default Home2Page;
