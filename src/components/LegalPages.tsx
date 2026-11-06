import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Mail, 
  Send, 
  CheckCircle2, 
  HelpCircle, 
  AlertTriangle, 
  FileText, 
  Home, 
  Search,
  BookOpen
} from 'lucide-react';
import { ActiveView } from '../types';

interface LegalPagesProps {
  view: 'about' | 'contact' | 'privacy' | 'terms' | 'disclaimer' | 'not-found';
  onNavigate: (view: ActiveView) => void;
  onOpenSearch: () => void;
}

export const LegalPages: React.FC<LegalPagesProps> = ({
  view,
  onNavigate,
  onOpenSearch,
}) => {
  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('Feedback / Question');
  const [contactMessage, setContactMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      setFormError('Please fill in all required fields.');
      return;
    }
    setFormError('');
    setFormSubmitted(true);
    // Persist or acknowledge
    setTimeout(() => {
      setContactName('');
      setContactEmail('');
      setContactMessage('');
    }, 1000);
  };

  // --- 1. ABOUT US ---
  if (view === 'about') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase text-blue-600 dark:text-blue-400">
            <span>About The Platform</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            About CS Made Simple
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Computer Science Made Simple for Everyone.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Our Mission & Founder</h2>
            <p>
              CS Made Simple was founded by Computer Science educator and software developer <strong>Obel William Dak</strong> on a simple principle: <strong>Computer Science should be accessible, intuitive, and completely free to anyone with curiosity.</strong> Too many university textbooks obfuscate foundational ideas behind dense mathematical formalisms, while commercial bootcamps demand thousands of dollars for basic curricula.
            </p>
            <p>
              Under the editorial direction of Obel William Dak, we deconstruct complex computing paradigms—from the low-level electrical logic of CPU registers and memory bus hierarchies to abstract distributed network protocols, operating system concurrency, and database normalization—into plain, lucid international English paired with interactive visual simulators and an integrated Gemini AI tutor.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Editorial Leadership</h2>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-lg shrink-0">
                OW
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">Obel William Dak</h3>
                <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">Founder & Lead Computer Science Educator</p>
                <p className="text-xs text-slate-500 mt-1">
                  Author of CS Made Simple foundational guides, course curricula, interactive simulations, and learning architectures.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Who This Is For</h2>
            <ul className="list-disc list-inside space-y-2 text-xs">
              <li><strong>Beginners:</strong> High school students and self-learners writing their very first lines of Java or Python.</li>
              <li><strong>University Students:</strong> Undergraduates preparing for midterm and final examinations in Operating Systems, Networks, Algorithms, and DBMS.</li>
              <li><strong>Interview Candidates:</strong> Engineers refreshing core fundamentals like Big-O complexity, process scheduling, and concurrency.</li>
              <li><strong>Lifelong Learners:</strong> Professionals transitioning into software engineering or cybersecurity from other domains.</li>
            </ul>
          </section>

          <section className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">The $0 Budget & Open Philosophy</h2>
            <p>
              CS Made Simple requires zero subscriptions, zero paid APIs, and zero mandatory user logins. Your progress is stored locally in your own browser using standard Web Storage APIs. The site is maintained through non-intrusive, strictly compliant display advertisements.
            </p>
          </section>
        </div>
      </div>
    );
  }

  // --- 2. CONTACT US ---
  if (view === 'contact') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="space-y-3">
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Contact Us & Feedback
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Have a question about a lesson, spotted a technical typo, or want to suggest a new computer science topic? We would love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Form */}
          <div className="md:col-span-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
            {formSubmitted ? (
              <div className="p-6 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-3">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <h3 className="font-bold text-base text-emerald-900 dark:text-emerald-200">
                  Message Received!
                </h3>
                <p className="text-xs text-emerald-800 dark:text-emerald-300">
                  Thank you for your feedback. Our editorial team regularly reviews suggestions to improve tutorial accuracy.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="mt-2 text-xs text-emerald-700 dark:text-emerald-300 font-semibold underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4 text-xs">
                {formError && (
                  <div className="p-3 rounded-lg bg-rose-50 text-rose-700 border border-rose-200">
                    {formError}
                  </div>
                )}

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="e.g. Maya Lin"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="you@university.edu"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300">Subject Category</label>
                  <select
                    value={contactSubject}
                    onChange={(e) => setContactSubject(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                  >
                    <option>Feedback / Lesson Clarification</option>
                    <option>Technical Error or Typo Report</option>
                    <option>Request New Course / Topic</option>
                    <option>AdSense / Partnership Inquiry</option>
                    <option>General Question</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300">Your Message *</label>
                  <textarea
                    rows={5}
                    required
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Please describe the lesson, question, or suggestion in detail..."
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors shadow-xs"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>

          {/* Quick Info Sidebar */}
          <div className="md:col-span-4 space-y-4 text-xs text-slate-600 dark:text-slate-400">
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-600" />
                Direct Email
              </h3>
              <p>For urgent correspondence or institutional inquiries:</p>
              <a
                href="mailto:contact@csmadesimple.edu"
                className="font-mono text-blue-600 dark:text-blue-400 hover:underline block"
              >
                contact@csmadesimple.edu
              </a>
            </div>

            <div className="p-5 rounded-2xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
              <h4 className="font-semibold text-slate-900 dark:text-white">Community Driven</h4>
              <p>
                Our lessons are regularly peer-reviewed by volunteer computer science educators and software engineers worldwide.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- 3. PRIVACY POLICY ---
  if (view === 'privacy') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="space-y-2">
          <div className="p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 rounded-xl text-xs text-amber-900 dark:text-amber-200">
            <strong>Publisher Notice:</strong> This privacy policy template is provided for CS Made Simple. You must review and customize this policy to match your specific legal entity, jurisdiction, and active advertising vendors.
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-500">Last updated: November 2026</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">1. Introduction</h2>
            <p>
              CS Made Simple (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains our practices regarding data collection and usage on our educational platform.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">2. Browser Local Storage</h2>
            <p>
              CS Made Simple does not require user accounts. Your quiz attempts, lesson completion records, and bookmarks are stored exclusively on your device via HTML5 Local Storage. We do not transmit or store your personal progress records on any external database servers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">3. Google AdSense & Cookies</h2>
            <p>
              Third-party vendors, including Google, may use cookies to serve ads based on a user&apos;s prior visits to this website or other websites. Google&apos;s use of advertising cookies enables it and its partners to serve ads to users based on their visit to our site and/or other sites on the Internet.
            </p>
            <p>
              Users may opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noreferrer" className="text-blue-600 underline">Google Ads Settings</a>.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">4. Analytics & Non-Personal Data</h2>
            <p>
              We may utilize privacy-friendly aggregate analytics to measure total page visits, popular tutorials, and browser device categories (e.g. mobile vs desktop) to optimize tutorial readability. No personally identifiable information (PII) is sold or traded.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">5. Contact Information</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at <code>privacy@csmadesimple.edu</code>.
            </p>
          </section>
        </div>
      </div>
    );
  }

  // --- 4. TERMS AND CONDITIONS ---
  if (view === 'terms') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Terms and Conditions
        </h1>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">1. Agreement to Terms</h2>
            <p>
              By accessing CS Made Simple, you agree to be bound by these Terms and Conditions and agree that you are responsible for compliance with any applicable local laws.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">2. Educational Fair Use License</h2>
            <p>
              All code snippets, algorithmic simulations, and tutorials on CS Made Simple are provided freely for personal, academic, and non-commercial educational study. You are encouraged to copy, modify, and test the programming examples in your own local development environments.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">3. Intellectual Property</h2>
            <p>
              The original written articles, curriculum structures, visual diagrams, and branding of CS Made Simple remain the intellectual property of CS Made Simple. Systematic scraping or bulk redistribution of our written course lessons for commercial sale is strictly prohibited without written consent.
            </p>
          </section>
        </div>
      </div>
    );
  }

  // --- 5. DISCLAIMER ---
  if (view === 'disclaimer') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Educational Disclaimer
        </h1>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Independent Educational Resource</h2>
            <p>
              CS Made Simple is an independent educational platform. All company names, brand names, and product names (such as Java, Oracle, Python, Linux, Microsoft Windows, Cisco, etc.) are trademarks or registered trademarks of their respective holders. Their mention on this website is for educational identification purposes only and does not imply endorsement or official sponsorship.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Examination Preparation Notice</h2>
            <p>
              While our revision notes and model examination answers are crafted to adhere strictly to international computer science standards, grading policies and syllabus content vary across individual universities and accreditation boards. We do not guarantee specific grades or examination pass results.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Code Accuracy & Security</h2>
            <p>
              Software tutorials and code snippets are intended for conceptual illustration. While code examples are tested for instructional correctness, they should not be deployed in mission-critical or life-safety production environments without appropriate enterprise security auditing and testing.
            </p>
          </section>
        </div>
      </div>
    );
  }

  // --- 6. 404 NOT FOUND ---
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-6">
      <div className="w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-950/50 text-blue-600 mx-auto flex items-center justify-center font-mono font-bold text-xl">
        404
      </div>

      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          Lesson or Page Not Found
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
          The concept or address you are searching for might have been reorganized into another course chapter.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors shadow-xs"
        >
          <Home className="w-4 h-4" />
          <span>Return to Homepage</span>
        </button>

        <button
          onClick={onOpenSearch}
          className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 rounded-xl transition-colors"
        >
          <Search className="w-4 h-4 text-slate-400" />
          <span>Search Lessons</span>
        </button>
      </div>
    </div>
  );
};
