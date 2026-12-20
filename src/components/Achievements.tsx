import React, { useState } from 'react';
import { Trophy, Award, Medal, Star, Target, Zap, ExternalLink } from 'lucide-react';
import nzsCrest from '../../public/img/nzs_crest_2024.jpg';
import diuWaiver from '../../public/img/diu_waiver_2026.jpg';
import nasaSpaceAppsCert from '../../public/img/nasa_space_apps_2026.jpg';
import ieeePesDayCert from '../../public/img/ieee_pes_day_2026.jpg';
import vibeCodingCert from '../../public/img/ai_dev_fest_vibe_coding_2026.jpg';
import datathonCert from '../../public/img/ai_dev_fest_datathon_2026.jpg';
import sustainableProjectCert from '../../public/img/sustainable_project_2026.jpg';
import stockMarketCert from '../../public/img/stock_market_training_2026.jpg';
import promptBattleCert from '../../public/img/prompt_battle_2025.jpg';
import unlockAlgorithmCert from '../../public/img/unlock_the_algorithm_2025.jpg';
import aiInnovationCert from '../../public/img/ai_for_innovation_2025.jpg';
import diuScienceOlympiadCert from '../../public/img/diu_science_olympiad_2024.jpg';
import takeOffCert from '../../public/img/take_off_spring_2024.jpg';
import googlingContestCert from '../../public/img/googling_contest_2024.jpg';
import physicsOlympiadCert from '../../public/img/physics_olympiad_2019.jpg';
import ictQuizCert from '../../public/img/ict_quiz_2017.jpg';
import snBoseCert from '../../public/img/sn_bose_science_fest_2025.jpg';

type AchievementCategory =
  | 'All'
  | 'Scholarships & Honors'
  | 'AI & Hackathons'
  | 'Programming & Olympiads'
  | 'Certifications';

interface Achievement {
  title: string;
  organization: string;
  year: string;
  description: string;
  type: 'award' | 'recognition' | 'certification' | 'competition' | 'scholarship' | 'publication';
  category: Exclude<AchievementCategory, 'All'>;
  highlight?: string;
  icon?: React.ReactNode;
  image?: string;
  link?: string;
  badgeLink?: string;
}

const Achievements = () => {
  const [activeCategory, setActiveCategory] = useState<AchievementCategory>('All');

  const categories: AchievementCategory[] = [
    'All',
    'Scholarships & Honors',
    'AI & Hackathons',
    'Programming & Olympiads',
    'Certifications'
  ];

  // Ordered newest to oldest (2026 down to 2017)
  const achievements: Achievement[] = [
    {
      title: "Galactic Problem Solver — NASA Space Apps Challenge 2026",
      organization: "NASA International Space Apps Challenge",
      year: "November 2026",
      description: "Awarded the Galactic Problem Solver certificate for outstanding participation and efforts in solving challenges in the 2026 NASA International Space Apps Challenge.",
      type: "recognition",
      category: "AI & Hackathons",
      icon: <Star size={24} className="text-sky-600 dark:text-sky-400" />,
      image: nasaSpaceAppsCert,
      link: "https://drive.google.com/file/d/19cV7svmRVWpCDIkSPHSF_Bvst5PYe1BB/view?usp=drivesdk"
    },
    {
      title: "Vibe Coding Competition (6th Place) — AI Dev Fest 2026",
      organization: "DIU Computer Programming Club (CPC) & Dept. of CSE, DIU",
      year: "October 2026",
      description: "Secured 6th place among 60+ universities (Score: 91.0/100) with the project \"Tender Document Package Builder\" in the Vibe Coding Competition at AI Dev Fest 2026, organized by DIU CPC under the Department of CSE, Daffodil International University on October 6, 2026. Credential ID: 232-15-818 (VCS/45).",
      type: "competition",
      category: "AI & Hackathons",
      highlight: "6th Place",
      icon: <Trophy size={24} className="text-cyan-600 dark:text-cyan-400" />,
      image: vibeCodingCert,
      link: "https://drive.google.com/file/d/1jQ9-P9k7BpvzALSaSlVLLIp4HVSgAoyJ/view?usp=drivesdk"
    },
    {
      title: "Datathon Contest (53rd Place) — AI Dev Fest 2026",
      organization: "DIU Computer Programming Club (CPC) & Dept. of CSE, DIU",
      year: "October 2026",
      description: "Achieved 53rd position with a score of 0.5641 among 300+ participants from over 60 universities across Bangladesh in the Datathon Contest at AI Dev Fest 2026, organized by DIU CPC under the Department of CSE, Daffodil International University on October 6, 2026. Credential ID: 232-15-818.",
      type: "competition",
      category: "AI & Hackathons",
      highlight: "53rd Place",
      icon: <Medal size={24} className="text-violet-600 dark:text-violet-400" />,
      image: datathonCert,
      link: "https://drive.google.com/file/d/1QOyy6cG-jo5QyIT3YW4iBqY1Sbu6CoKL/view?usp=drivesdk"
    },
    {
      title: "Sustainable Project Competition 2026",
      organization: "Daffodil International University (DIU GEC & Sustainability Wing)",
      year: "October 2026",
      description: "Awarded Certificate of Participation for successfully participating in Sustainable Project Competition 2026 held on 14 October 2026 at Daffodil International University (organized by DIU GEC & Sustainability Wing). Credential ID: 232-15-818.",
      type: "competition",
      category: "AI & Hackathons",
      icon: <Award size={24} className="text-emerald-600 dark:text-emerald-400" />,
      image: sustainableProjectCert,
      link: "https://drive.google.com/file/d/1O38QSSkjVxqzUZw2kHWFIRUAvIl6ArPB/view?usp=drivesdk"
    },
    {
      title: "IEEE PES Day 2026 — Abstract Writing Competition",
      organization: "IEEE Power and Energy Society IIUC Student Branch Chapter",
      year: "2026",
      description: "Certificate of Participation for successfully participating in the IEEE PES Day 2026 – Abstract Writing Competition, organized by IEEE Power and Energy Society IIUC Student Branch Chapter (SL. No: PESDAY261119).",
      type: "competition",
      category: "Programming & Olympiads",
      icon: <Award size={24} className="text-emerald-600 dark:text-emerald-400" />,
      image: ieeePesDayCert,
      link: "https://drive.google.com/file/d/1MQ_1PIr3JWD4TUC5uJH4GW9G9T5ABtlt/view?usp=drivesdk"
    },
    {
      title: "Stock Market Analysis Training",
      organization: "HEAT Project 13375 & Daffodil International University",
      year: "March 2026",
      description: "Successfully completed certified training in Fundamental & Technical Analysis of the Stock Market, organized by the HEAT Project 13375 and Daffodil International University on Mar 07, 2026.",
      type: "certification",
      category: "Certifications",
      icon: <Zap size={24} className="text-pink-600 dark:text-pink-400" />,
      image: stockMarketCert,
      link: "https://drive.google.com/open?id=1SAvlKKd2pRSpBg66dBfXrJ_S-3-p1qLv"
    },
    {
      title: "Prompt Battle — Prompt Engineering Contest",
      organization: "DIU Computer Programming Club (CPC)",
      year: "Summer 2025",
      description: "Participated in the Prompt Battle, a creative AI prompt engineering competition organized by DIU CPC focusing on effective interaction with large language models and generative AI systems.",
      type: "competition",
      category: "AI & Hackathons",
      icon: <Zap size={24} className="text-indigo-600 dark:text-indigo-400" />,
      image: promptBattleCert,
      link: "https://drive.google.com/open?id=13EpKRkmyQHB0KMDpxlb3ASWJ-4ddi8q0"
    },
    {
      title: "1st S.N. Bose National Science Festival",
      organization: "Biggan Adda",
      year: "May 2025",
      description: "Participated in the Science Olympiad Competition at the 1st S.N. Bose National Science Festival held on May 24–25, 2025 — a national-level science competition organized by Biggan Adda.",
      type: "recognition",
      category: "Programming & Olympiads",
      icon: <Target size={24} className="text-orange-600 dark:text-orange-400" />,
      image: snBoseCert,
      link: "https://drive.google.com/open?id=1D_Kpw15d2ULIty25BAXKI3fLLLqHxXT1"
    },
    {
      title: "Unlock the Algorithm — Programming Contest",
      organization: "DIU Computer Programming Club (CPC) & ACM",
      year: "Spring 2025",
      description: "Achieved Rank 61 out of 1000+ participants in the competitive programming contest organized by DIU CPC and ACM. Demonstrated strong algorithmic problem-solving skills under time constraints.",
      type: "competition",
      category: "Programming & Olympiads",
      highlight: "Rank 61",
      icon: <Trophy size={24} className="text-yellow-600 dark:text-yellow-400" />,
      image: unlockAlgorithmCert,
      link: "https://drive.google.com/open?id=14j3OM8y239AVj1byUdhffy1XVBbxmRTD"
    },
    {
      title: "AI for Innovation — Career Seminar",
      organization: "DIU Career Development Center (CDC)",
      year: "March 2025",
      description: "Attended 'Empowering Future Leaders: AI for Innovation', a career development seminar on harnessing AI for professional success, organized by the DIU Career Development Center on Mar 23, 2025.",
      type: "certification",
      category: "Certifications",
      icon: <Award size={24} className="text-teal-600 dark:text-teal-400" />,
      image: aiInnovationCert,
      link: "https://drive.google.com/open?id=1Afdri4GD8MV9T_gpMVD25mkemuQn_IqB"
    },
    {
      title: "DIU Science Olympiad — Finalist",
      organization: "Daffodil International University, Faculty of Science & IT",
      year: "Fall 2024",
      description: "Achieved Finalist position in the DIU Science Olympiad, organized by the Faculty of Science & Information Technology on Nov 28, 2024 — competing against students across all science disciplines.",
      type: "recognition",
      category: "Programming & Olympiads",
      highlight: "Finalist",
      icon: <Award size={24} className="text-green-600 dark:text-green-400" />,
      image: diuScienceOlympiadCert,
      link: "https://drive.google.com/open?id=198RZJiqiZsApZf1emcXCzkdMij4WXnv1"
    },
    {
      title: "Take-Off Programming Contest",
      organization: "DIU Computer Programming Club (CPC) & ACM",
      year: "Spring 2024",
      description: "Achieved Rank 45 in the Take-Off Programming Contest — a competitive programming event organized by DIU CPC and ACM, testing data structures, algorithms, and logical reasoning.",
      type: "competition",
      category: "Programming & Olympiads",
      highlight: "Rank 45",
      icon: <Medal size={24} className="text-purple-600 dark:text-purple-400" />,
      image: takeOffCert,
      link: "https://drive.google.com/open?id=1Oex-lWXeYcz9tcyIVEautBBapkgqW8oO"
    },
    {
      title: "Googling Contest",
      organization: "DIU Computer Programming Club (CPC)",
      year: "Spring 2024",
      description: "Achieved Rank 47 in the Googling Contest, a research and information retrieval competition organized by DIU CPC that tests participants' ability to efficiently find and apply information.",
      type: "competition",
      category: "Programming & Olympiads",
      highlight: "Rank 47",
      icon: <Star size={24} className="text-blue-600 dark:text-blue-400" />,
      image: googlingContestCert,
      link: "https://drive.google.com/open?id=1h1hUhZWxy_irYnlpBc9KopULRj4zPp2W"
    },
    {
      title: "Scholarship for Academic Excellence",
      organization: "Daffodil International University",
      year: "Jan 2024 – Present",
      description: "Awarded merit-based tuition fee waivers across multiple semesters for maintaining exceptional academic performance. Received a 45% waiver in Fall 2024, a 30% SGPA-based waiver (3.90–3.99) in Summer 2026, and continuous 25% result-based waivers across semesters including Spring 2026 and Fall 2026, consistently fulfilling the required academic criteria.",
      type: "scholarship",
      category: "Scholarships & Honors",
      highlight: "45% Waiver",
      icon: <Award size={24} className="text-red-600 dark:text-red-400" />,
      image: diuWaiver,
      link: "https://drive.google.com/file/d/1ktjDXoSK68OQtz0Gf4pvUnrnXAqUanCy/view?usp=drivesdk"
    },
    {
      title: "Academic Excellence Award (Meritorious Student Reception)",
      organization: "Noakhali Zilla School Ex-Students Forum",
      year: "January 2024",
      description: "Awarded the Certificate of Appreciation and Crest of Honor by the Noakhali Zilla School Ex-Students Forum in recognition of achieving outstanding academic results (GPA 5.00) in the Secondary School Certificate (SSC) Examination 2020.",
      type: "award",
      category: "Scholarships & Honors",
      icon: <Award size={24} className="text-amber-600 dark:text-amber-400" />,
      image: nzsCrest,
      link: "https://drive.google.com/file/d/1c4Qw9Fc5F2aEITHRDR2qCOS_ogl6m69n/view?usp=drivesdk"
    },
    {
      title: "9th Bangladesh Physics Olympiad — Participant",
      organization: "Bangladesh Physics Olympiad Committee",
      year: "2019",
      description: "Participated in the B category at the Regional Round of the 9th Dutch-Bangla Bank-Prothom Alo Bangladesh Physics Olympiad 2019, representing Noakhali Zilla School.",
      type: "competition",
      category: "Programming & Olympiads",
      icon: <Trophy size={24} className="text-amber-600 dark:text-amber-400" />,
      image: physicsOlympiadCert,
      link: "https://drive.google.com/open?id=1yCMWfTt4YO2d38gVfsUUUdsTxFbZv-Wi"
    },
    {
      title: "Regional High School ICT Quiz Contest",
      organization: "Noakhali Science and Technology University",
      year: "2017",
      description: "Participated in the National High School Programming Contest at Noakhali Science and Technology University on Mar 19, 2017 — an early milestone reflecting a long-standing passion for computing and technology.",
      type: "competition",
      category: "Programming & Olympiads",
      icon: <Medal size={24} className="text-slate-600 dark:text-slate-400" />,
      image: ictQuizCert,
      link: "https://drive.google.com/open?id=1LiDutIHygunOjOcMBRA2rT4ekDkgbxGO"
    }
  ];

  const filteredAchievements =
    activeCategory === 'All'
      ? achievements
      : achievements.filter((item) => item.category === activeCategory);

  const getTypeColor = (type: string) => {
    const colors = {
      award: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      recognition: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      certification: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      competition: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      scholarship: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      publication: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
  };

  return (
    <section id="achievements" className="py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-6">Achievements</h2>
          <div className="w-24 h-1 bg-blue-600 dark:bg-blue-400 mx-auto mb-8"></div>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Recognition and milestones that reflect dedication, excellence, and continuous growth in academics and research.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                activeCategory === category
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div
          key={activeCategory}
          className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 animate-fade-in"
        >
          {filteredAchievements.map((achievement, index) => (
            <div
              key={achievement.title}
              className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-700 hover:transform hover:-translate-y-2"
            >
              <div className={achievement.image ? 'flex flex-col sm:flex-row sm:items-start gap-5' : ''}>
                <div className="flex-1">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-white dark:bg-slate-700 rounded-lg flex items-center justify-center mr-4 shadow-md">
                      {achievement.icon}
                    </div>
                    <div className="flex-1 flex flex-wrap items-center gap-2">
                      <span className={`text-xs font-medium px-3 py-1 rounded-full ${getTypeColor(achievement.type)}`}>
                        {achievement.type.charAt(0).toUpperCase() + achievement.type.slice(1)}
                      </span>
                      {achievement.highlight && (
                        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200">
                          {achievement.highlight}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">
                    {achievement.title}
                  </h3>

                  <div className="mb-3">
                    <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                      {achievement.organization}
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {achievement.year}
                    </p>
                  </div>

                  <div className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed text-justify">
                    {achievement.description.split('\n').map((paragraph, idx) => (
                      <p key={idx} className={idx > 0 ? 'mt-3' : ''}>
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                {achievement.image && (
                  <div className="shrink-0 flex justify-center sm:justify-end">
                    <img
                      src={achievement.image}
                      alt={achievement.title}
                      className="w-36 h-40 object-contain bg-white rounded-xl p-1.5 shadow-md border border-slate-200 dark:border-slate-600"
                    />
                  </div>
                )}
              </div>

              {(achievement.link || achievement.badgeLink) && (
                <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-600">
                  <div className="flex flex-wrap gap-3">
                    {achievement.link && (
                      <a
                        href={achievement.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors duration-200 text-sm font-medium"
                      >
                        <span>View Certificate</span>
                        <ExternalLink size={14} className="ml-1" />
                      </a>
                    )}
                    {achievement.badgeLink && (
                      <a
                        href={achievement.badgeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 transition-colors duration-200 text-sm font-medium"
                      >
                        <span>View Badge</span>
                        <ExternalLink size={14} className="ml-1" />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Achievements;
