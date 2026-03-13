'use client';

import Link from 'next/link';
import { Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-gray-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">FounderIQ</span>
            </div>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed">
              AI-powered startup idea validation. Turn your ideas into validated
              opportunities with comprehensive market analysis.
            </p>
          </div>

          {/* About links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">Features</a></li>
              <li><a href="#how-it-works" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">How It Works</a></li>
              <li><Link href="/dashboard" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">Dashboard</Link></li>
              <li><Link href="/history" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">History</Link></li>
            </ul>
          </div>

          {/* Contact links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">About</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">Contact</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">&copy; {new Date().getFullYear()} FounderIQ. All rights reserved.</p>
          <div className="flex items-center gap-1 text-xs text-gray-600">
            <Sparkles className="w-3 h-3" />
            <span>Powered by Gemini AI</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
