import React, { useState } from 'react';
import { Mail, Send, Github, Linkedin, MapPin, CheckCircle, AlertCircle, Copy, Check } from 'lucide-react';
import { ProfileData } from '../types/portfolio';

interface ContactProps {
  profile: ProfileData;
  onSubmitMessage: (msg: { name: string; email: string; subject: string; message: string }) => void;
}

export const Contact: React.FC<ContactProps> = ({ profile, onSubmitMessage }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  const telegramHandle = (() => {
    const raw = (profile.socials.telegram || '').trim();
    if (!raw) return '@telegram';
    const match = raw.match(/t\.me\/([^/?#]+)/i);
    if (match?.[1]) return `@${match[1]}`;
    return raw.startsWith('@') ? raw : `@${raw}`;
  })();

  const copyToClipboard = (text: string, label: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedItem(label);
      setTimeout(() => setCopiedItem(null), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.name.trim()) {
      setError('Please provide your name.');
      return;
    }

    if (!formData.email.trim() || !formData.email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!formData.subject.trim()) {
      setError('Please provide a subject for your message.');
      return;
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setError('Message should be at least 10 characters long.');
      return;
    }

    onSubmitMessage({
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    });

    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 border-b border-zinc-900 bg-black">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl space-y-2 mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-pink-400">
            Direct Channels & Inquiries
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Initiate a Conversation or Collaboration
          </h2>
          <p className="text-sm text-zinc-400">
            Whether for research partnerships, internship opportunities, open-source projects, or tech discussions, feel free to reach out.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Direct Channels Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6 space-y-6 shadow-md shadow-pink-950/10">
              <h3 className="text-base font-bold text-white">Direct Contact</h3>
              
              <div className="space-y-4 text-xs">
                {/* Email */}
                <div className="flex items-center justify-between p-3 rounded-lg bg-black border border-zinc-850 hover:border-pink-500/50 transition-colors group">
                  <a
                    href={`mailto:${profile.socials.email}`}
                    className="flex items-center gap-3 flex-1 min-w-0"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400 group-hover:scale-105 transition-transform shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-zinc-500 block text-[11px]">Primary Email</span>
                      <span className="text-zinc-200 font-semibold group-hover:text-pink-400 transition-colors truncate block">
                        {profile.socials.email}
                      </span>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(profile.socials.email, 'email')}
                    className="p-1.5 ml-2 rounded text-zinc-500 hover:text-pink-400 hover:bg-zinc-900 transition-colors cursor-pointer shrink-0"
                    title="Copy email to clipboard"
                    aria-label="Copy email address"
                  >
                    {copiedItem === 'email' ? (
                      <span className="inline-flex items-center gap-1 text-[10px] text-pink-400 font-medium">
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </span>
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Telegram */}
                <div className="flex items-center justify-between p-3 rounded-lg bg-black border border-zinc-850 hover:border-pink-500/50 transition-colors group">
                  <a
                    href={profile.socials.telegram}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 flex-1 min-w-0"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400 group-hover:scale-105 transition-transform shrink-0">
                      <Send className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-zinc-500 block text-[11px]">Telegram</span>
                      <span className="text-zinc-200 font-semibold group-hover:text-pink-400 transition-colors truncate block">
                        {telegramHandle}
                      </span>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(telegramHandle, 'telegram')}
                    className="p-1.5 ml-2 rounded text-zinc-500 hover:text-pink-400 hover:bg-zinc-900 transition-colors cursor-pointer shrink-0"
                    title="Copy Telegram username to clipboard"
                    aria-label="Copy Telegram username"
                  >
                    {copiedItem === 'telegram' ? (
                      <span className="inline-flex items-center gap-1 text-[10px] text-pink-400 font-medium">
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </span>
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3 p-3 rounded-lg bg-black border border-zinc-850">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-zinc-500 block text-[11px]">Campus Location</span>
                    <span className="text-zinc-200 font-semibold">
                      {profile.university}, Ethiopia
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Channels List */}
              <div className="pt-4 border-t border-zinc-850">
                <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-3">
                  Online Profiles
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={profile.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 hover:border-pink-500/50 text-zinc-200 hover:text-pink-300 text-xs font-medium transition-colors"
                  >
                    <Github className="w-3.5 h-3.5 text-pink-400" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={profile.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 hover:border-pink-500/50 text-zinc-200 hover:text-pink-300 text-xs font-medium transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5 text-pink-400" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Message Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8 shadow-md shadow-pink-950/10">
              {submitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-pink-500/10 border border-pink-500/30 text-pink-400 shadow-sm shadow-pink-500/20">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white">Saved to Local Inbox</h3>
                  <p className="text-xs text-zinc-300 max-w-md mx-auto leading-relaxed">
                    Your note was saved in this browser&apos;s local portfolio inbox (demo mode). To reach Kalkidan directly, please email <span className="text-pink-400 font-semibold">{profile.socials.email}</span> or send a message on Telegram.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2 text-xs font-semibold text-zinc-300 bg-zinc-900 border border-zinc-800 rounded-lg hover:text-pink-300 hover:border-pink-500 transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-base font-bold text-white mb-2">Send a Direct Message</h3>

                  {error && (
                    <div className="rounded-lg border border-pink-500/30 bg-pink-500/10 p-3 text-xs text-pink-200 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="name" className="text-xs font-medium text-zinc-300 block">
                        Your Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Dr. Abebe / Sarah Johnson"
                        className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-pink-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="email" className="text-xs font-medium text-zinc-300 block">
                        Your Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@domain.com"
                        className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-pink-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="subject" className="text-xs font-medium text-zinc-300 block">
                      Subject
                    </label>
                    <input
                      id="subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Collaboration / Project / Question"
                      className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-pink-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="message" className="text-xs font-medium text-zinc-300 block">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your note, inquiry, or proposal here..."
                      className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-pink-500 resize-none"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-[11px] text-zinc-500">
                      Stored locally in browser storage (use email/Telegram for direct delivery).
                    </span>
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-lg bg-pink-500 text-black font-bold text-xs hover:bg-pink-400 transition-colors shadow-sm shadow-pink-500/25 inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Dispatch Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
