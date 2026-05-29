import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { LiveProjectButton } from '../components/LiveProjectButton';
import { FadeIn } from '../components/FadeIn';

const projects = [
  {
    num: "01",
    client: "Client",
    name: "Nextlevel Studio",
    images: {
      col1_1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85",
      col1_2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
      col2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85"
    }
  },
  {
    num: "02",
    client: "Personal",
    name: "Aura Brand Identity",
    images: {
      col1_1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85",
      col1_2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85",
      col2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85"
    }
  },
  {
    num: "03",
    client: "Client",
    name: "Solaris Digital",
    images: {
      col1_1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85",
      col1_2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85",
      col2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85"
    }
  }
];

const ProjectCard = ({ project, index, totalCards }: { project: any, index: number, totalCards: number }) => {
  // This calculates the scale factor for when a card is scrolled past
  // Using a simpler approach: track global scroll for stacking effect 
  // Let's use a wrapper that acts as the scroll target
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: containerProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(containerProgress, [0, 1], [1, targetScale]);
  
  // Actually, for sticky stacking, the target is the container of all cards. 
  // But wait, the standard framer motion sticky stack assigns the scroll track to the card's wrapper.
  
  return (
    <div ref={containerRef} className="h-screen flex items-center justify-center sticky top-0" style={{ top: `calc(6rem + ${index * 28}px)` }}>
      <motion.div 
        className="w-full max-w-7xl mx-auto h-[85vh] rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col gap-4 sm:gap-6"
        style={{ scale }}
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 w-full">
          <div className="flex flex-col sm:flex-row sm:items-end gap-2 sm:gap-6 md:gap-10">
            <div className="font-black text-[clamp(3rem,10vw,140px)] leading-none text-[#D7E2EA]">
              {project.num}
            </div>
            <div className="flex flex-col pb-2 sm:pb-4 md:pb-6">
              <span className="text-[#D7E2EA]/60 uppercase tracking-widest text-xs sm:text-sm mb-1">{project.client}</span>
              <h3 className="text-[#D7E2EA] font-medium uppercase text-[clamp(1.2rem,3vw,2.5rem)] leading-none">{project.name}</h3>
            </div>
          </div>
          <div className="pb-2 sm:pb-4 md:pb-6">
            <LiveProjectButton />
          </div>
        </div>

        <div className="flex-1 flex gap-3 sm:gap-4 md:gap-5 w-full h-full min-h-0">
          <div className="w-[40%] flex flex-col gap-3 sm:gap-4 md:gap-5 h-full">
            <img 
              src={project.images.col1_1} 
              alt={`${project.name} preview 1`} 
              className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] object-cover"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            />
            <img 
              src={project.images.col1_2} 
              alt={`${project.name} preview 2`} 
              className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] object-cover flex-1 min-h-[clamp(160px,22vw,340px)]"
            />
          </div>
          <div className="w-[60%] h-full">
            <img 
              src={project.images.col2} 
              alt={`${project.name} preview main`} 
              className="w-full h-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] object-cover"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const ProjectsSection = () => {
  return (
    <section className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-10 relative pt-20 sm:pt-24 md:pt-32 pb-40 px-4 sm:px-6 md:px-10">
      <FadeIn delay={0} y={40} className="max-w-7xl mx-auto w-full">
        <h2 className="hero-heading font-black uppercase text-center text-[clamp(3rem,12vw,160px)] mb-16 sm:mb-20 md:mb-28 leading-none">
          Project
        </h2>
      </FadeIn>
      
      <div className="relative w-full max-w-7xl mx-auto flex flex-col">
        {projects.map((project, index) => (
          <ProjectCard 
            key={project.num} 
            project={project} 
            index={index} 
            totalCards={projects.length} 
          />
        ))}
      </div>
    </section>
  );
};
