import { ExperienceData } from '../types/experienceTypes';
import diu from '../../../../public/img/diu.png';
import ruetCseFestBanner from '../../../../public/img/ruet_cse_fest_2k27.jpg';
import imunBanner from '../../../../public/img/imun_internship_2026.jpg';

export const experienceData: Record<string, ExperienceData> = {
  educator: {
    position: "Educator (Offline & Online)",
    organization: "Private & Online Tutoring",
    department: "Self-employed · Hybrid",
    year: "Jan 2024 – Present",
    description: "Teach students from school, college, and university levels offline and online. Providing structured lessons in Physics, Math, Chemistry, Biology, English, ICT, and Programming. Creating educational content on YouTube.",
    theme: "bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-blue-200 dark:border-blue-700",
    iconTheme: "bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400",
    Conducted_Courses: [
      "Physics",
      "Mathematics",
      "Chemistry",
      "Biology",
      "English",
      "ICT & Programming"
    ],
    responsibilities: [
      "Teach students from school, college, and university levels offline and online",
      "Provide structured lessons in Physics, Math, Chemistry, Biology, English, ICT, and Programming",
      "Create and publish educational content on YouTube",
      "Provide Online Tutoring and HSC Tutoring"
    ],
    socialLinks: [
      {
        label: "YouTube",
        url: "https://www.youtube.com/@md.emon.hossain.official",
        type: "youtube"
      },
      {
        label: "Facebook",
        url: "https://www.facebook.com/profile.php?id=61595471822756",
        type: "facebook"
      }
    ]
  },
  diuCPC: {
    position: "Associate Member",
    organization: "DIU Computer & Programming Club (CPC)",
    department: "Dhaka, Bangladesh · On-site",
    year: "Jan 2024 – Present",
    description: "Active Associate Member contributing to the club's activities, programming contests, and technical community events at Daffodil International University.",
    theme: "bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-purple-200 dark:border-purple-700",
    iconTheme: "bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400",
    logo: diu,
    Conducted_Courses: [
      "Programming Contests",
      "Technical Workshops",
      "Community Events"
    ],
    responsibilities: [
      "Collaborate with peers on club events and technical activities",
      "Participate in algorithmic problem solving and coding competitions",
      "Promote technology and programming culture among students"
    ]
  },
  diuResearchLab: {
    position: "General Member",
    organization: "DIU Embedded System Research Lab",
    department: "Dhaka, Bangladesh · On-site",
    year: "Jan 2024 – Present",
    description: "Active member of the DIU Embedded System Research Lab, contributing to AI/ML and embedded systems research initiatives alongside faculty and peers.",
    theme: "bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-green-200 dark:border-green-700",
    iconTheme: "bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400",
    logo: diu,
    Conducted_Courses: [
      "AI & Machine Learning Research",
      "Embedded Systems Projects",
      "Academic Research Collaboration"
    ],
    responsibilities: [
      "Engage in AI/ML and embedded systems research initiatives",
      "Collaborate with research team members on innovative technical and software-based projects",
      "Assist in exploring technological solutions for academic and real-world applications"
    ]
  },
  kishorAlo: {
    position: "President",
    organization: "Kishor Alo Book Club (Noakhali Branch)",
    department: "Noakhali, Chattogram, Bangladesh · On-site",
    year: "Mar 2019 – Jul 2021",
    description: "Served as President of Noakhali Kishor Alo Book Club, leading a team of members to foster a culture of reading and intellectual growth.",
    theme: "bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 border-orange-200 dark:border-orange-700",
    iconTheme: "bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400",
    Conducted_Courses: [
      "Leadership",
      "Team Management",
      "Event Organization"
    ],
    responsibilities: [
      "Served as President, leading and managing a dedicated team of club members",
      "Organized community reading sessions, book reviews, and cultural events",
      "Managed branch operations and fostered youth engagement in literature"
    ]
  },
  ruetCseFest: {
    position: "Campus Ambassador",
    organization: "RUET CSE Fest 2K27",
    department: "Dhaka, Bangladesh · Remote · Part-time",
    year: "Dec 2026 – Present",
    description: "Selected as an official Campus Ambassador for Pubali Bank PLC. Presents RUET CSE Fest 2k27. Responsible for representing the fest at Daffodil International University, promoting competitions and tech events.",
    theme: "bg-gradient-to-br from-cyan-50 to-sky-50 dark:from-cyan-900/20 dark:to-sky-900/20 border-cyan-200 dark:border-cyan-700",
    iconTheme: "bg-cyan-100 dark:bg-cyan-900 text-cyan-600 dark:text-cyan-400",
    bannerImage: ruetCseFestBanner,
    Conducted_Courses: [
      "Campus Marketing",
      "Event Marketing",
      "Community Outreach"
    ],
    responsibilities: [
      "Represent RUET CSE Fest 2k27 (presented by Pubali Bank PLC.) at Daffodil International University",
      "Promote national programming, tech competitions, and fest events across campus",
      "Engage with students and coordinate participant outreach"
    ]
  },
  imuna: {
    position: "Campus Ambassador & Social Media Marketing Intern",
    organization: "International Model United Nations Association (IMUNA)",
    department: "Bangladesh · Remote · Internship",
    year: "Dec 2026 – Present",
    description: "Selected for the International Model United Nations (IMUN) Campus Ambassador & Social Media Marketing Internship – Batch OQ. Supporting global conference outreach and digital marketing campaigns.",
    theme: "bg-gradient-to-br from-teal-50 to-emerald-50 dark:from-teal-900/20 dark:to-emerald-900/20 border-teal-200 dark:border-teal-700",
    iconTheme: "bg-teal-100 dark:bg-teal-900 text-teal-600 dark:text-teal-400",
    bannerImage: imunBanner,
    Conducted_Courses: [
      "Social Media Marketing",
      "Campus Ambassadorship",
      "Digital Outreach"
    ],
    responsibilities: [
      "Represent International Model United Nations (IMUN) as a Campus Ambassador (Batch OQ)",
      "Execute social media marketing campaigns to boost student participation",
      "Promote international MUN conferences and global youth engagement"
    ]
  }
};
