import React from 'react';
import { PageRoute, PortfolioProject } from '../types';
import { HomePage } from './HomePage';
import { HeroDeveloperStudio } from '../components/HeroDeveloperStudio';

interface Home3PageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectProject: (project: PortfolioProject) => void;
  onOpenEstimator: () => void;
}

/**
 * Alternative homepage (/home3) preserving identical left-side copy, navigation,
 * interactive floating studio panels, orbital tech logos, CTAs, and SEO sections with
 * the classic human developer cutout hero studio banner.
 */
export const Home3Page: React.FC<Home3PageProps> = ({
  onNavigate,
  onSelectProject,
  onOpenEstimator,
}) => {
  return (
    <HomePage
      onNavigate={onNavigate}
      onSelectProject={onSelectProject}
      onOpenEstimator={onOpenEstimator}
      heroRightSlot={<HeroDeveloperStudio onNavigate={onNavigate} />}
    />
  );
};

export default Home3Page;
