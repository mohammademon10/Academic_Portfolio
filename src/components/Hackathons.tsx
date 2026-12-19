import React from 'react';
import { Trophy, Github, ExternalLink } from 'lucide-react';

interface HackathonProject {
  title: string;
  event: string;
  description: string;
  tags: string[];
  github: string;
  demo?: string;
}

const Hackathons = () => {
  const hackathons: HackathonProject[] = [
    {
      title: "Bhasha-Drishti",
      event: "International AI Builders Congress 2026 (Idea to Unicorn, Team tensor_titan)",
      description:
        "A real-time AI-powered Bengali Sign Language (BdSL) translation platform engineered for SmartHospital accessibility under the ChronicCare AI domain. Designed to bridge communication gaps between deaf/hard-of-hearing patients and healthcare providers with live sign-to-text/speech workflows and accessible clinical interaction.",
      tags: ["AI/ML", "Computer Vision", "BdSL", "Healthcare AI", "Vercel"],
      github: "https://github.com/mohammademon10/Bhasha-Drishti",
      demo: "https://bhashadrishti.vercel.app"
    },
    {
      title: "LandGuard AI",
      event: "LandTech Innovation Hackathon 2026 (Team PROTON)",
      description:
        "An AI-assisted land-document verification and fraud risk detection prototype created to flag inconsistencies across land records and reduce verification errors in property documentation workflows.",
      tags: ["AI/ML", "Document Analysis", "Fraud Detection", "Prototype"],
      github: "https://github.com/mohammademon10/LandGuard-AI-LandTech-Innovation-Hackathon",
      demo: "https://mohammademon10.github.io/LandGuard-AI-LandTech-Innovation-Hackathon/"
    },
    {
      title: "BazarCycle BD",
      event: "Sustainable Project Competition 2026",
      description:
        "A sustainable waste-to-resource web platform built to promote circular economy practices in Bangladesh by connecting recyclable resources with reuse pathways through a clean, deployed full-stack interface.",
      tags: ["React", "TypeScript", "Supabase", "PostgreSQL", "Sustainability"],
      github: "https://github.com/mohammademon10/BazarCycle_BD_Sustainable_Project_Competition-2026",
      demo: "https://bazarcycle-bd.onrender.com/"
    },
    {
      title: "Lumenos (Space Apps 2026)",
      event: "NASA Space Apps Challenge 2026",
      description:
        "Web landing page and project showcase built for the Lumenos entry at the NASA Space Apps Challenge 2026, presenting the team's space/science challenge concept, visual identity, and solution overview.",
      tags: ["NASA Space Apps 2026", "Landing Page", "Web Development", "UI/UX"],
      github: "https://github.com/mohammademon10/lumenos-space-apps-2026-Landingpage",
      demo: "https://mohammademon10.github.io/lumenos-space-apps-2026-Landingpage/"
    }
  ];

  return (
    <section id="hackathons" className="py-20 bg-slate-50 dark:bg-slate-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-6">
            Hackathons &amp; Innovation Challenges
          </h2>
          <div className="w-24 h-1 bg-blue-600 dark:bg-blue-400 mx-auto mb-8"></div>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Rapid AI prototypes, competition builds, and real-world innovation challenges designed under tight sprint constraints.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {hackathons.map((item, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-900 rounded-xl p-8 hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-slate-100 dark:border-slate-700 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-12 h-12 shrink-0 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <Trophy size={24} className="text-blue-600 dark:text-blue-400" />
                  </div>
                  <span className="text-xs font-medium bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 px-3 py-1.5 rounded-full border border-blue-200/70 dark:border-blue-800 text-right">
                    {item.event}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-3">
                  {item.title}
                </h3>

                <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed text-justify">
                  {item.description}
                </p>
              </div>

              <div>
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  <a
                    href={item.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors duration-200"
                  >
                    <Github size={16} className="mr-2" />
                    <span className="text-sm font-medium">View on GitHub</span>
                  </a>
                  {item.demo && (
                    <a
                      href={item.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 transition-colors duration-200"
                    >
                      <ExternalLink size={16} className="mr-2" />
                      <span className="text-sm font-medium">Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hackathons;
