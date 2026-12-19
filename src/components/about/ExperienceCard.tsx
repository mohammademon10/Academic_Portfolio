import React from 'react';
import { Calendar, Award, Users, Building2, ExternalLink, Youtube } from 'lucide-react';
import { ExperienceData } from './types/experienceTypes';

interface ExperienceCardProps {
  data: ExperienceData;
  experienceKey: string;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({ data, experienceKey }) => {
  return (
    <div className={`p-8 ${data.theme} border rounded-2xl hover:shadow-xl transition-all duration-300`}>
      <div className="mb-6">
        <div className={data.bannerImage ? 'flex flex-col md:flex-row md:items-start gap-6' : ''}>
          <div className="flex-1">
            <div className="flex items-center mb-4">
              {data.logo && (
                <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-lg shadow-md flex items-center justify-center mr-4 border border-gray-200 dark:border-gray-700">
                  <img 
                    src={data.logo} 
                    alt={`${data.organization} logo`}
                    className="w-12 h-12 object-contain rounded-md"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const fallback = target.nextElementSibling as HTMLElement;
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                  <Building2 
                    size={24} 
                    className="text-gray-400 dark:text-gray-500 hidden" 
                    style={{ display: 'none' }}
                  />
                </div>
              )}          <div className="flex-1">
                <h4 className="text-2xl font-bold text-slate-800 dark:text-white">{data.position}</h4>
                <p className="text-slate-600 dark:text-slate-300 font-medium">{data.department}</p>
                <div className="flex items-center justify-between">
                  <p className="text-slate-500 dark:text-slate-400 text-sm">{data.organization}</p>
                  {data.profileUrl && (
                    <a
                      href={data.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors duration-200 text-sm font-medium"
                    >
                      <span className="mr-1">View Profile</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            </div>
            
            <div className="flex items-center mb-4">
              <Calendar size={16} className="mr-2 text-blue-600 dark:text-blue-400" />
              <span className="text-sm font-medium text-blue-600 dark:text-blue-400">{data.year}</span>
            </div>

            <p className="text-slate-600 dark:text-slate-400 leading-relaxed" dangerouslySetInnerHTML={{__html: data.description}}></p>
          </div>

          {data.bannerImage && (
            <div className="shrink-0 flex justify-center md:justify-end">
              <img
                src={data.bannerImage}
                alt={`${data.organization} - ${data.position}`}
                className="w-48 h-48 md:w-52 md:h-52 object-cover rounded-xl shadow-md border border-slate-200 dark:border-slate-700"
              />
            </div>
          )}
        </div>

        {data.socialLinks && data.socialLinks.length > 0 && (
          <div className="flex flex-wrap gap-3 mt-4">
            {data.socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                  social.type === 'youtube'
                    ? 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800 dark:hover:bg-red-900/50'
                    : 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800 dark:hover:bg-blue-900/50'
                }`}
              >
                {social.type === 'youtube' ? (
                  <Youtube size={16} />
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                )}
                <span>{social.label}</span>
                <ExternalLink size={13} />
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h5 className="text-lg font-semibold text-slate-800 dark:text-white mb-4 flex items-center">
            <div className={`w-6 h-6 ${data.iconTheme} rounded-lg flex items-center justify-center mr-3`}>
              <Award size={14} />
            </div>
            {experienceKey === 'teachingAssistant' 
              ? 'Affiliated Courses' 
              : experienceKey === 'Instructor_SPL' 
                ? 'Contents Covered' 
                : 'Conducted Courses'}
          </h5>
          <ul className="space-y-2">
            {(experienceKey === 'Instructor_SPL' ? data.contentsCovered : data.Conducted_Courses)?.map((item, index) => (
              <li key={index} className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <span className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h5 className="text-lg font-semibold text-slate-800 dark:text-white mb-4 flex items-center">
            <div className={`w-6 h-6 ${data.iconTheme} rounded-lg flex items-center justify-center mr-3`}>
              <Users size={14} />
            </div>
            Core Responsibilities
          </h5>
          <ul className="space-y-2">
            {data.responsibilities.map((responsibility, index) => (
              <li key={index} className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <span className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{responsibility}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ExperienceCard;
