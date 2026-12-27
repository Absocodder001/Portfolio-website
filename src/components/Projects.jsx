import React, { useState } from 'react';
import { projects, slides } from '../data/projects';
import PolaroidLineCarousel from './ui/polaroid-line-carousel';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [activeModalProject, setActiveModalProject] = useState(null);

  return (
    <section id="projects" className="relative isolate py-16 md:py-20 overflow-hidden border-t border-white/10">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10 flex flex-wrap items-end justify-between gap-6 relative z-10">
        <div>
          <span className="ay-eyebrow">03 / SELECTED WORK</span>
          <h2 className="ay-section-title mt-4">Proof, not promises<span className="text-[#c9f48d]">.</span></h2>
        </div>
        <div className="max-w-sm text-sm text-neutral-400 leading-relaxed">Web projects, AI tools, a playable game, and concepts in progress. Drag the line, browse the prints, and open a project to explore the work.</div>
      </div>
      <PolaroidLineCarousel slides={slides} ariaLabel="Abhijeet Yadav featured projects" height="min(77svh,750px)" cardWidth={330} sag={46} swing={0.85} autoplay={activeModalProject ? 0 : 5800} onSelect={i => setActiveModalProject(projects[i])} />
      <p className="relative text-center text-[11px] font-mono text-neutral-500 px-6 pb-6">Project preview artwork is illustrative; the game print uses a real screenshot. Open a live link to try a project.</p>
      <ProjectModal project={activeModalProject} onClose={() => setActiveModalProject(null)} />
    </section>
  );
}
