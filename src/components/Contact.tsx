import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Mail, MapPin, Send, Github, Linkedin, Phone, Globe } from 'lucide-react';
import { profile } from '../data/profile';

// Valid email: has local part, @, domain with dot, proper TLD (2–6 chars)
const isValidEmail = (email: string) =>
  /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,6}$/.test(email.trim()) &&
  !email.includes('..');

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [honeypot, setHoneypot] = useState('');          // bot trap
  const [emailError, setEmailError] = useState('');      // inline validation
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 🪤 Honeypot check — bots fill hidden fields, humans don't
    if (honeypot) return;

    // 📧 Email format validation
    if (!isValidEmail(formData.email)) {
      setEmailError('Please enter a valid email address (e.g. name@example.com)');
      return;
    }
    setEmailError('');
    setStatus('sending');

    try {
      const res = await fetch('https://formsubmit.co/ajax/sivanthm3@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio Contact from ${formData.name}`,
          _honey: honeypot,      // FormSubmit honeypot field
          _captcha: 'false',     // disable FormSubmit's own CAPTCHA (we handle it)
          _template: 'table',    // clean table layout in email
        }),
      });
      const data = await res.json();
      if (data.success === 'true' || data.success === true) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 4000);
      }
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear email error as user types
    if (name === 'email') setEmailError('');
  };

  return (
    <section id="contact" className="relative py-24 bg-gray-900" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-violet-400 to-purple-600 bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-violet-500 to-purple-600 mx-auto rounded-full mb-4" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            I'm always open to discussing new projects, opportunities, or collaborations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Feel free to reach out through any of these channels. I'll get back to you as soon as possible.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-violet-500/10 rounded-lg group-hover:bg-violet-500/20 transition-colors">
                  <Mail size={24} className="text-violet-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Email</h4>
                  <a href={profile.gmailLink} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-violet-400 transition-colors">
                    {profile.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-violet-500/10 rounded-lg group-hover:bg-violet-500/20 transition-colors">
                  <Phone size={24} className="text-violet-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Phone</h4>
                  <a href={profile.phoneLink} className="text-gray-400 hover:text-violet-400 transition-colors">
                    {profile.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-violet-500/10 rounded-lg group-hover:bg-violet-500/20 transition-colors">
                  <MapPin size={24} className="text-violet-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Location</h4>
                  <p className="text-gray-400">{profile.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-violet-500/10 rounded-lg group-hover:bg-violet-500/20 transition-colors">
                  <Globe size={24} className="text-violet-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Portfolio</h4>
                  <a
                    href={profile.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-violet-400 transition-colors break-all"
                  >
                    {profile.website.replace(/^https?:\/\//, '')}
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <h4 className="text-white font-semibold mb-4">Connect with me</h4>
              <div className="flex gap-4">
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-gray-800/50 hover:bg-gray-800 rounded-xl border border-gray-700 hover:border-violet-500/50 transition-all duration-300 hover:scale-110"
                >
                  <Github size={24} className="text-gray-300 hover:text-white transition-colors" />
                </a>
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-gray-800/50 hover:bg-gray-800 rounded-xl border border-gray-700 hover:border-violet-500/50 transition-all duration-300 hover:scale-110"
                >
                  <Linkedin size={24} className="text-gray-300 hover:text-white transition-colors" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-300 font-medium mb-2">Your Name</label>
                <input
                  type="text" id="name" name="name" value={formData.name}
                  onChange={handleChange} required
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-violet-500 text-white placeholder-gray-500 transition-colors"
                  placeholder="John Doe"
                />
              </div>
              {/* 🪤 Honeypot — hidden from humans, bots fill it */}
              <input
                type="text"
                name="_honey"
                value={honeypot}
                onChange={e => setHoneypot(e.target.value)}
                style={{ display: 'none' }}
                tabIndex={-1}
                autoComplete="off"
              />
              <div>
                <label htmlFor="email" className="block text-gray-300 font-medium mb-2">Your Email</label>
                <input
                  type="email" id="email" name="email" value={formData.email}
                  onChange={handleChange} required
                  className={`w-full px-4 py-3 bg-gray-800/50 border rounded-lg focus:outline-none text-white placeholder-gray-500 transition-colors ${emailError ? 'border-red-500 focus:border-red-500' : 'border-gray-700 focus:border-violet-500'
                    }`}
                  placeholder="john@example.com"
                />
                {emailError && (
                  <p className="mt-1.5 text-red-400 text-xs flex items-center gap-1">
                    <span>⚠️</span> {emailError}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-300 font-medium mb-2">Message</label>
                <textarea
                  id="message" name="message" value={formData.message}
                  onChange={handleChange} required rows={6}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-violet-500 text-white placeholder-gray-500 transition-colors resize-none"
                  placeholder="Your message here..."
                />
              </div>
              <button
                type="submit"
                disabled={status === 'sending' || status === 'success'}
                className={`w-full px-8 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${status === 'success'
                  ? 'bg-green-600 text-white'
                  : status === 'error'
                    ? 'bg-red-600 text-white'
                    : status === 'sending'
                      ? 'bg-violet-800 text-white cursor-not-allowed'
                      : 'bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white shadow-lg shadow-violet-500/50 hover:shadow-violet-500/70'
                  }`}
              >
                {status === 'sending' && <><span className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full inline-block" /> Sending...</>}
                {status === 'success' && '✅ Message Sent to Sivanth!'}
                {status === 'error' && '❌ Failed — Try again'}
                {status === 'idle' && <><Send size={18} /> Send Message</>}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
