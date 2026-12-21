
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Youtube, Send, CheckCircle2, AlertCircle, Loader2, MessageSquare } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Research Collaboration',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('https://formsubmit.co/ajax/hossain2305101818@diu.edu.bd', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          topic: formData.topic,
          message: formData.message,
          _subject: `Portfolio Message (${formData.topic}) from ${formData.name}`,
          _template: 'table'
        })
      });

      const data = await response.json();
      if (response.ok && (data.success === 'true' || data.success === true)) {
        setStatus('success');
        setFormData({
          name: '',
          email: '',
          topic: 'Research Collaboration',
          message: ''
        });
      } else {
        setStatus('error');
        setErrorMessage(data.message || 'Could not send message. Please try again or email directly.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network error while sending. Please try again or email hossain2305101818@diu.edu.bd directly.');
    }
  };
  const contactInfo = [
    {
      icon: Mail,
      title: "Official Email",
      value: "hossain2305101818@diu.edu.bd",
      link: "https://mail.google.com/mail/?view=cm&fs=1&to=hossain2305101818@diu.edu.bd"
    },
    {
      icon: Mail,
      title: "Personal Email",
      value: "emonemran677@gmail.com",
      link: "https://mail.google.com/mail/?view=cm&fs=1&to=emonemran677@gmail.com"
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+8801893672505",
      link: "tel:+8801893672505"
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Daffodil International University, Dhaka, Bangladesh",
      link: "https://share.google/NxPdWLyrxiCDYkK8V"
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/mohammademon10"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/md-emon-hossain-22774b1a6/"
    },
    {
      icon: Youtube,
      label: "YouTube",
      href: "https://www.youtube.com/@md.emon.hossain.official"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-6">Get In Touch</h2>
          <div className="w-24 h-1 bg-blue-600 dark:bg-blue-400 mx-auto mb-8"></div>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Feel free to reach out for collaborations, research opportunities, project discussions, or just a friendly chat!
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-800 p-6 rounded-xl flex items-start shadow-sm hover:shadow-md transition-shadow duration-300 border border-slate-100 dark:border-slate-700"
              >
                <div className="w-12 h-12 shrink-0 bg-blue-100/50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mr-4">
                  <info.icon size={20} className="text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex flex-col text-left">
                  <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-1">{info.title}</h3>
                  {info.link ? (
                    <a
                      href={info.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px] text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 break-words"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-[14px] text-slate-500 dark:text-slate-400 break-words">{info.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Message & Collaboration Form */}
          <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-xl border border-slate-100 dark:border-slate-700 mb-12 shadow-sm">
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/40 rounded-lg flex items-center justify-center">
                <MessageSquare size={20} className="text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white">
                Message &amp; Collaboration
              </h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 text-center mb-6 max-w-xl mx-auto">
              Have a research idea, project collaboration, or question? Send a message directly to{' '}
              <span className="font-medium text-blue-600 dark:text-blue-400">hossain2305101818@diu.edu.bd</span>.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Md. Rahim"
                    className="w-full px-4 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Collaboration / Subject
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={formData.topic}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                >
                  <option value="Research Collaboration">Research Collaboration</option>
                  <option value="AI / ML Project">AI / ML Project</option>
                  <option value="Software Development">Software Development</option>
                  <option value="Hackathon / Competition Team">Hackathon / Competition Team</option>
                  <option value="Speaking / Teaching">Speaking / Teaching</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message or collaboration details here..."
                  className="w-full px-4 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors resize-y"
                />
              </div>

              {status === 'success' && (
                <div className="flex items-center gap-2.5 p-3.5 rounded-lg bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-300 text-sm">
                  <CheckCircle2 size={18} className="shrink-0" />
                  <span>Message sent successfully! Thank you for reaching out — I will get back to you soon.</span>
                </div>
              )}

              {status === 'error' && (
                <div className="flex items-center gap-2.5 p-3.5 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm">
                  <AlertCircle size={18} className="shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="flex justify-center pt-1">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-indigo-500 text-white px-8 py-3 rounded-full hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-md hover:shadow-lg font-semibold cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Social Links */}
          <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-xl border border-slate-100 dark:border-slate-700">
            <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-6 text-center">Connect Online</h3>
            <div className="flex justify-center flex-wrap gap-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 font-medium"
                >
                  <social.icon size={22} />
                  <span>{social.label}</span>
                </a>
              ))}
              <a
                href="https://scholar.google.com/citations?hl=en&user=B3CjR0sAAAAJ"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 font-medium"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z"/>
                </svg>
                <span>Google Scholar</span>
              </a>
              <a
                href="https://www.facebook.com/mohammad.emon.98622733"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 font-medium"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
