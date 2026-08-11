import React from "react";
import { Link } from "react-router-dom";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { TEAM } from "../../utils/constants";

const Footer = () => {
  return (
    <footer className="border-t border-vault-border bg-vault-surface/40 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-vault-primary to-vault-accent flex items-center justify-center text-sm">
                📚
              </div>
              <span className="font-mono font-bold text-white">
                Knowledge<span className="gradient-text">Vault</span>
              </span>
            </div>
            <p className="text-sm text-vault-muted max-w-sm leading-relaxed">
              An AI-powered smart digital library where you can discover, read, and download books —
              with personalized recommendations built for readers who love knowledge.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-3 font-mono">Quick Links</h4>
            <ul className="space-y-2 text-sm text-vault-muted">
              <li><Link to="/books" className="hover:text-vault-primary transition-colors">Browse Books</Link></li>
              <li><Link to="/dashboard" className="hover:text-vault-primary transition-colors">Dashboard</Link></li>
              <li><Link to="/subscription" className="hover:text-vault-primary transition-colors">Premium Plan</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-3 font-mono">Built By</h4>
            <ul className="space-y-2 text-sm text-vault-muted">
              {TEAM.map((member) => (
                <li key={member.name} className="flex flex-col">
                  <span className="text-vault-text">{member.name}</span>
                  <span className="text-xs text-vault-muted/70">{member.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-vault-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-vault-muted font-mono">
            © {new Date().getFullYear()} Knowledge Vault. All rights reserved.
          </p>
          <div className="flex gap-3">
            <a href="#" className="p-2 rounded-lg bg-vault-card border border-vault-border text-vault-muted hover:text-vault-primary hover:border-vault-primary transition-all">
              <FiGithub size={16} />
            </a>
            <a href="#" className="p-2 rounded-lg bg-vault-card border border-vault-border text-vault-muted hover:text-vault-primary hover:border-vault-primary transition-all">
              <FiLinkedin size={16} />
            </a>
            <a href="#" className="p-2 rounded-lg bg-vault-card border border-vault-border text-vault-muted hover:text-vault-primary hover:border-vault-primary transition-all">
              <FiMail size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
