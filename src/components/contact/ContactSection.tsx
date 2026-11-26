"use client";

import React, { useState } from "react";
import { Mail, Send, CheckCircle2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../icons/TechIcons";
import ScrambleText from "@/components/originkit/ui/scrambletext";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !message) return;

    // Trigger direct client mailto link
    const mailtoUrl = `mailto:gopal.krishna10845445@gmail.com?subject=${encodeURIComponent(
      subject || `Portfolio Inquiry from ${name}`
    )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

    window.location.href = mailtoUrl;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-apple-tile-1 border-t border-apple-hairline">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Direct Outreach Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-6 h-[2px] bg-apple-blue-dark rounded-full" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-widest uppercase text-apple-blue-dark font-mono">
                <ScrambleText text="05 / CONTACT" speed={35} triggerOnView={true} />
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
              Have an idea or opportunity? Let&apos;s connect.
            </h2>

            <p className="text-apple-secondary text-base leading-relaxed">
              I&apos;m always open to discussing software engineering roles, full-stack development projects, or technical collaborations.
            </p>

            <div className="pt-4 space-y-4">
              <a
                href="mailto:gopal.krishna10845445@gmail.com"
                className="flex items-center gap-3 text-apple-secondary hover:text-white transition-colors group"
              >
                <div className="w-10 h-10 rounded-apple-md bg-white/5 flex items-center justify-center text-apple-blue-dark group-hover:bg-white/10 transition-colors">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="text-xs text-apple-muted uppercase font-medium">Direct Email</div>
                  <div className="text-sm font-medium text-white">gopal.krishna10845445@gmail.com</div>
                </div>
              </a>

              <a
                href="https://github.com/Gopalkrishna10845445"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-apple-secondary hover:text-white transition-colors group"
              >
                <div className="w-10 h-10 rounded-apple-md bg-white/5 flex items-center justify-center text-apple-blue-dark group-hover:bg-white/10 transition-colors">
                  <GithubIcon size={18} />
                </div>
                <div>
                  <div className="text-xs text-apple-muted uppercase font-medium">GitHub</div>
                  <div className="text-sm font-medium text-white">github.com/Gopalkrishna10845445</div>
                </div>
              </a>

              <a
                href="https://linkedin.com/in/gopal-krishna"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-apple-secondary hover:text-white transition-colors group"
              >
                <div className="w-10 h-10 rounded-apple-md bg-white/5 flex items-center justify-center text-apple-blue-dark group-hover:bg-white/10 transition-colors">
                  <LinkedinIcon size={18} />
                </div>
                <div>
                  <div className="text-xs text-apple-muted uppercase font-medium">LinkedIn</div>
                  <div className="text-sm font-medium text-white">linkedin.com/in/gopal-krishna</div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Minimal Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-apple-lg bg-apple-tile-2 border border-apple-hairline">
              {submitted ? (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                    <CheckCircle2 size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Message Prepared</h3>
                  <p className="text-sm text-apple-secondary max-w-sm">
                    Your email client has been opened with your inquiry. You can also reach me directly at{" "}
                    <span className="text-white font-mono">gopal.krishna10845445@gmail.com</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-5 py-2 text-xs font-medium text-apple-blue-dark hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-xs font-medium text-apple-secondary mb-2">
                        Your Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full px-4 py-2.5 rounded-apple-md bg-apple-tile-1 border border-apple-hairline focus:border-apple-blue-dark text-sm text-white placeholder-apple-muted focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-medium text-apple-secondary mb-2">
                        Your Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full px-4 py-2.5 rounded-apple-md bg-apple-tile-1 border border-apple-hairline focus:border-apple-blue-dark text-sm text-white placeholder-apple-muted focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-medium text-apple-secondary mb-2">
                      Subject
                    </label>
                    <input
                      id="subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Project Opportunity / Full-Stack Inquiry"
                      className="w-full px-4 py-2.5 rounded-apple-md bg-apple-tile-1 border border-apple-hairline focus:border-apple-blue-dark text-sm text-white placeholder-apple-muted focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-medium text-apple-secondary mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your project, team, or opportunity..."
                      className="w-full px-4 py-2.5 rounded-apple-md bg-apple-tile-1 border border-apple-hairline focus:border-apple-blue-dark text-sm text-white placeholder-apple-muted focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-apple-pill bg-apple-blue hover:bg-apple-blue-focus text-white text-sm font-medium transition-all apple-btn-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apple-blue"
                  >
                    <span>Send Message</span>
                    <Send size={15} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
