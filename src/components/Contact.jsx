import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, Copy, Check, Send, MapPin } from 'lucide-react';
import { profile } from '../data/portfolio.js';
import Reveal, { SectionHeader } from './Reveal.jsx';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './Icons.jsx';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', subject: '', message: '' });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const subject = form.subject || `Hello from ${form.name || 'your portfolio'}`;
    const body = `${form.message}\n\n— ${form.name}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const channels = [
    { icon: <LinkedinIcon size={20} />, label: 'LinkedIn', value: 'Connect with me', href: profile.linkedin },
    { icon: <GithubIcon size={20} />, label: 'GitHub', value: '@yuswandi99', href: profile.github },
    { icon: <WhatsappIcon size={20} />, label: 'WhatsApp', value: profile.phone, href: profile.whatsapp },
  ];

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <SectionHeader
          eyebrow="Contact"
          title="Let's work together"
          subtitle="I'm open to Data Analyst and Data Scientist opportunities. The fastest way to reach me is email."
        />

        <div className="contact-grid">
          <Reveal className="contact-info">
            <div className="card email-card">
              <div className="icon-wrap">
                <Mail size={22} />
              </div>
              <div className="email-body">
                <span className="muted">Email</span>
                <a href={`mailto:${profile.email}`} className="email-link">
                  {profile.email}
                </a>
              </div>
              <button className="icon-btn" onClick={copyEmail} aria-label="Copy email address" title="Copy email">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? 'ok' : 'copy'}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    style={{ display: 'inline-flex' }}
                  >
                    {copied ? <Check size={18} className="accent" /> : <Copy size={18} />}
                  </motion.span>
                </AnimatePresence>
              </button>
              <AnimatePresence>
                {copied && (
                  <motion.span
                    className="toast"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                  >
                    Copied!
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            {channels.map((c) => (
              <motion.a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="card channel-card"
                whileHover={{ x: 6 }}
              >
                <span className="channel-icon">{c.icon}</span>
                <span className="channel-body">
                  <span className="muted">{c.label}</span>
                  <strong>{c.value}</strong>
                </span>
              </motion.a>
            ))}

            <p className="contact-location">
              <MapPin size={16} /> Based in {profile.location}, Indonesia
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <form className="card contact-form" onSubmit={onSubmit}>
              <div className="field">
                <label htmlFor="name">Your name</label>
                <input id="name" value={form.name} onChange={update('name')} placeholder="Jane Doe" required />
              </div>
              <div className="field">
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  value={form.subject}
                  onChange={update('subject')}
                  placeholder="Data Analyst opportunity"
                />
              </div>
              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={update('message')}
                  placeholder="Hi Andi, I'd like to talk about…"
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary btn-block">
                <Send size={17} /> Send message
              </button>
              <p className="form-note">Opens your email app with the message ready to send.</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
