
import React from 'react';
import { Heart, Mail, Linkedin, Github, MapPin, GraduationCap, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-800 dark:bg-slate-950 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16">
          <div>
            <h3 className="text-2xl font-bold mb-4">Md. Emon Hossain</h3>
            <p className="text-slate-300 dark:text-slate-400 mb-4 leading-relaxed">
              CSE undergraduate at Daffodil International University, passionate about AI, Machine Learning,
              and building real-world software solutions.
            </p>
            <div className="flex items-center text-slate-300 dark:text-slate-400">
              <MapPin size={16} className="mr-2" />
              <span className="text-sm">Dhaka, Bangladesh</span>
            </div>
          </div>

          <div className="md:justify-self-end">
            <h4 className="text-lg font-semibold mb-4">Connect With Me</h4>
            <div className="flex flex-wrap gap-3 mb-4">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=emonemran677@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                title="Email"
                className="group w-10 h-10 bg-slate-700 dark:bg-slate-800 rounded-lg flex items-center justify-center hover:bg-blue-600 dark:hover:bg-blue-500 transition-all duration-300 transform hover:-translate-y-2 hover:scale-110 shadow-lg hover:shadow-[0_0_15px_rgba(37,99,235,0.6)]"
              >
                <Mail size={20} className="group-hover:rotate-12 transition-transform duration-300" />
              </a>
              <a
                href="https://www.linkedin.com/in/md-emon-hossain-22774b1a6/"
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                className="group w-10 h-10 bg-slate-700 dark:bg-slate-800 rounded-lg flex items-center justify-center hover:bg-blue-600 dark:hover:bg-blue-500 transition-all duration-300 transform hover:-translate-y-2 hover:scale-110 shadow-lg hover:shadow-[0_0_15px_rgba(37,99,235,0.6)]"
              >
                <Linkedin size={20} className="group-hover:-rotate-12 transition-transform duration-300" />
              </a>
              <a
                href="https://github.com/mohammademon10"
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                className="group w-10 h-10 bg-slate-700 dark:bg-slate-800 rounded-lg flex items-center justify-center hover:bg-blue-600 dark:hover:bg-blue-500 transition-all duration-300 transform hover:-translate-y-2 hover:scale-110 shadow-lg hover:shadow-[0_0_15px_rgba(37,99,235,0.6)]"
              >
                <Github size={20} className="group-hover:rotate-12 transition-transform duration-300" />
              </a>
              <a
                href="https://scholar.google.com/citations?hl=en&user=B3CjR0sAAAAJ"
                target="_blank"
                rel="noopener noreferrer"
                title="Google Scholar"
                className="group w-10 h-10 bg-slate-700 dark:bg-slate-800 rounded-lg flex items-center justify-center hover:bg-blue-600 dark:hover:bg-blue-500 transition-all duration-300 transform hover:-translate-y-2 hover:scale-110 shadow-lg hover:shadow-[0_0_15px_rgba(37,99,235,0.6)]"
              >
                <GraduationCap size={20} className="group-hover:-rotate-12 transition-transform duration-300" />
              </a>
              <a
                href="https://orcid.org/0009-0008-9537-5863"
                target="_blank"
                rel="noopener noreferrer"
                title="ORCID — 0009-0008-9537-5863"
                className="group w-10 h-10 bg-slate-700 dark:bg-slate-800 rounded-lg flex items-center justify-center hover:bg-blue-600 dark:hover:bg-blue-500 transition-all duration-300 transform hover:-translate-y-2 hover:scale-110 shadow-lg hover:shadow-[0_0_15px_rgba(37,99,235,0.6)]"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="group-hover:rotate-12 transition-transform duration-300">
                  <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.016-5.325 5.016h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-4.097-3.722h-2.222z" />
                </svg>
              </a>
              <a
                href="https://www.kaggle.com/emon818"
                target="_blank"
                rel="noopener noreferrer"
                title="Kaggle — emon818"
                className="group w-10 h-10 bg-slate-700 dark:bg-slate-800 rounded-lg flex items-center justify-center hover:bg-blue-600 dark:hover:bg-blue-500 transition-all duration-300 transform hover:-translate-y-2 hover:scale-110 shadow-lg hover:shadow-[0_0_15px_rgba(37,99,235,0.6)]"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="group-hover:-rotate-12 transition-transform duration-300">
                  <path d="M18.825 23.859c-.022.092-.117.141-.281.141h-3.139c-.187 0-.351-.082-.492-.248l-5.178-6.589-1.448 1.374v5.111c0 .235-.117.352-.351.352H5.505c-.236 0-.354-.117-.354-.352V.353c0-.233.118-.353.354-.353h2.431c.234 0 .351.12.351.353v14.343l6.203-6.272c.165-.165.33-.246.495-.246h3.239c.144 0 .236.06.285.18.046.149.034.255-.036.315l-6.555 6.344 6.836 8.507c.095.104.117.208.07.358" />
                </svg>
              </a>
            </div>
            <p className="text-slate-300 dark:text-slate-400 text-sm">
              Open to collaborations, research opportunities, and project discussions.
            </p>
          </div>
        </div>

        <div className="border-t border-slate-700 dark:border-slate-800 mt-8 pt-8 text-center">
          <p className="text-slate-400 dark:text-slate-500 text-sm">
            © {new Date().getFullYear()} Md. Emon Hossain. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
