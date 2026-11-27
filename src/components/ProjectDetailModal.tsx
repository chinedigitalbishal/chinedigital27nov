import React from 'react';
import {
  X,
  Check,
  ArrowRight,
  ExternalLink,
  Layers,
  Cpu,
  Globe,
  MapPin,
} from 'lucide-react';
import { PortfolioProject } from '../types';

interface ProjectDetailModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onContactForSimilar: (projectTitle: string) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onContactForSimilar,
}) => {
  if (!project) return null;

  const displayDomain = project.url
    ? project.url.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div className="relative w-full max-w-4xl my-8 bg-[#071426] border border-[#168BFF]/30 rounded-2xl overflow-hidden shadow-2xl text-white">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-white bg-black/70 hover:bg-black/90 rounded-full transition-colors border border-white/20 cursor-pointer"
          aria-label="Close project details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Visual Hero Preview (clean browser bar + 16:10 screenshot) */}
        <div className="relative bg-[#05070B] border-b border-white/10">
          {displayDomain && (
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#0A1324] border-b border-white/10 pr-14">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              </div>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#94A3B8] hover:text-[#38BDF8] transition-colors truncate"
              >
                <Globe className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                <span>{displayDomain}</span>
              </a>
              <div className="w-10" />
            </div>
          )}

          <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-[#05070B]">
            <img
              src={project.image}
              alt={`${project.title} website screenshot`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071426] via-[#071426]/40 to-transparent" />

            <div className="absolute bottom-5 left-6 right-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#38BDF8] font-semibold mb-1.5">
                <span>{project.websiteType || project.category}</span>
                {project.platform && (
                  <>
                    <span className="text-white/30">·</span>
                    <span className="text-[#CBD5E1] font-medium">{project.platform}</span>
                  </>
                )}
                {project.location && (
                  <>
                    <span className="text-white/30">·</span>
                    <span className="inline-flex items-center gap-1 text-[#CBD5E1] font-medium">
                      <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" />
                      {project.location}
                    </span>
                  </>
                )}
              </div>
              <h2
                id="project-modal-title"
                className="text-2xl sm:text-3xl font-extrabold text-white font-['Space_Grotesk'] tracking-tight"
              >
                {project.title}
              </h2>
              <p className="text-sm text-[#CBD5E1] mt-1 max-w-2xl">
                {project.tagline}
              </p>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[58vh] overflow-y-auto">
          {/* Project Overview Strip */}
          <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-[#05070B] border border-white/10">
            {project.metrics.map((m, idx) => (
              <div key={idx} className="text-center">
                <div className="text-base sm:text-lg font-bold text-[#38BDF8] font-['Space_Grotesk']">
                  {m.value}
                </div>
                <div className="text-[11px] uppercase tracking-wider text-[#94A3B8] mt-0.5">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {/* Challenge & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 rounded-xl bg-[#05070B]/60 border border-white/10 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#38BDF8] font-['Space_Grotesk']">
                Project Focus
              </div>
              <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                {project.challenge}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#05070B]/60 border border-white/10 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#38BDF8] font-['Space_Grotesk']">
                What We Delivered
              </div>
              <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Deliverables & Technologies */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-white mb-2.5 flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#38BDF8]" />
                <span>Key Deliverables</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-[#CBD5E1]">
                {project.deliverables.map((d, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-white mb-2.5 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#38BDF8]" />
                <span>Platform &amp; Capabilities</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((t, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 text-xs rounded-md bg-[#05070B] border border-white/10 text-[#E2E8F0]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-2.5 rounded-lg border border-[#38BDF8]/40 bg-[#0A162B] hover:border-[#38BDF8] hover:bg-[#0F213E] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Visit Website</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#38BDF8]" />
              </a>
            ) : (
              <div />
            )}

            <button
              type="button"
              onClick={() => {
                onContactForSimilar(project.title);
                onClose();
              }}
              className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-[#0866FF] hover:bg-[#168BFF] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-md shadow-[#0866FF]/30 cursor-pointer"
            >
              <span>Discuss a Similar Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
