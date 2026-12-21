
import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Youtube, Send, CheckCircle2, AlertCircle, Loader2, MessageSquare, User, AtSign, X } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Research Collaboration',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (status === 'success') {
      const timer = setTimeout(() => setStatus('idle'), 5000);
      return () => clearTimeout(timer);
    }
  }, [status]);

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
          _captcha: 'false',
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
          <div className="relative overflow-hidden bg-gradient-to-br from-white via-slate-50 to-blue-50/60 dark:from-slate-800 dark:via-slate-800 dark:to-slate-900 p-8 md:p-10 rounded-2xl border border-slate-200/80 dark:border-slate-700 mb-12 shadow-lg">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-500" />

            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-200/70 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-semibold mb-4">
                <MessageSquare size={14} />
                <span>Direct Inbox</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-white mb-2">
                Message &amp; Collaboration
              </h3>
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
                Have a research idea, project collaboration, or question? Send a message directly{' '}
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap align-middle">
                  <span>to my inbox</span>
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=hossain2305101818@diu.edu.bd"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Send Email"
                    aria-label="Send Email"
                    className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-500 dark:hover:text-white transition-colors duration-200"
                  >
                    <Mail size={13} />
                  </a>
                </span>
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                    Your Name
                  </label>
                  <div className="relative">
                    <User size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Md. Rahim"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-500/15 focus:border-blue-500 transition-all shadow-sm"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                    Your Email
                  </label>
                  <div className="relative">
                    <AtSign size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-500/15 focus:border-blue-500 transition-all shadow-sm"
                    />
                  </div>
                </div>
              </div>

              <div>
                <span className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2.5">
                  Collaboration / Subject
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    'Research Collaboration',
                    'AI / ML Project',
                    'Software Development',
                    'Hackathon / Competition Team',
                    'Speaking / Teaching',
                    'General Inquiry'
                  ].map((topic) => {
                    const isActive = formData.topic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, topic }))}
                        className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                          isActive
                            ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25 border border-blue-600'
                            : 'bg-white dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400'
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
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
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-500/15 focus:border-blue-500 transition-all shadow-sm resize-y"
                />
              </div>

              {status === 'success' && (
                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-950/50 dark:to-green-950/40 border border-emerald-200 dark:border-emerald-800/80 shadow-sm animate-fade-in">
                  <div className="w-9 h-9 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 size={20} />
                  </div>
                  <div className="flex-1 text-left">
                    <h4 className="text-sm font-bold text-emerald-800 dark:text-emerald-200">
                      Message Delivered Successfully!
                    </h4>
                    <p className="text-xs sm:text-sm text-emerald-700 dark:text-emerald-300/90 mt-0.5 leading-relaxed">
                      Thank you for reaching out. Your message has been received and I&apos;ll get back to you shortly.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    aria-label="Dismiss message"
                    className="text-emerald-500 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-200 p-1 rounded-lg transition-colors cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}

              {status === 'error' && (
                <div className="flex items-center gap-2.5 p-4 rounded-xl bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm font-medium">
                  <AlertCircle size={18} className="shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="flex justify-center pt-2">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="group inline-flex items-center gap-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-indigo-500 text-white px-9 py-3.5 rounded-full hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/35 font-semibold cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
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
