"use client";

import { FOOTER_CONTACT, FOOTER_LINKS, SOCIAL_LINKS } from "@/constants";
import { GraduationCap } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-[#111522] text-gray-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand Information */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2 mb-5">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>

              <span className="text-2xl font-bold text-white">LearnHub</span>
            </Link>

            <p className="text-sm text-gray-400 leading-relaxed max-w-md mb-6">
              Transform your future with world-class education. Access thousands
              of courses from top instructors worldwide.
            </p>

            {/* Contact Information */}
            <div className="space-y-3">
              {FOOTER_CONTACT.map((contact) => {
                const Icon = contact.icon;

                return (
                  <div
                    key={contact.label}
                    className="flex items-center gap-3 text-sm"
                  >
                    <Icon className="w-4 h-4 text-gray-400 shrink-0" />

                    {contact.href ? (
                      <a
                        href={contact.href}
                        className="text-gray-300 hover:text-white transition-colors"
                      >
                        {contact.label}
                      </a>
                    ) : (
                      <span>{contact.label}</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer Link Sections */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-white font-semibold text-base mb-5 capitalize">
                {heading}
              </h3>

              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-5">
          <p className="text-xs text-gray-500 text-center sm:text-left">
            © 2026 LearnHub. All rights reserved.{" "}
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-5">
            {SOCIAL_LINKS.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {/* <Icon className="w-5 h-5" /> */}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
