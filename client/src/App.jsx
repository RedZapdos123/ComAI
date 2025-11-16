import { useState } from 'react';
import SafeText from './components/SafeText.jsx';
import Companion from './components/Companion.jsx';
import StoryShield from './components/StoryShield.jsx';

export default function App() {
  const [activeTab, setActiveTab] = useState('safetext');

  return (
    <div className="min-h-screen bg-[#DAE0E6]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#EDEFF1] shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#FFB000] to-[#FF8B35] rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-xl font-bold text-[#1C1C1C]">SafeMate</span>
            </div>
            
            {/* User Section */}
            <div className="flex items-center gap-3">
              <span className="hidden md:block text-sm text-[#7C7C7C]">AI Safety Tools</span>
              <div className="avatar" title="Created by Mridankan Mandal">MM</div>
            </div>
          </div>
          
          {/* Tab Navigation */}
          <div className="flex border-b border-[#EDEFF1]">
            <button
              onClick={() => setActiveTab('safetext')}
              className={`px-6 py-3 font-bold text-sm ${
                activeTab === 'safetext'
                  ? 'border-b-2 border-[#FFB000] text-[#FFB000]'
                  : 'text-[#7C7C7C] hover:border-b-2 hover:border-[#EDEFF1]'
              } transition-all`}
            >
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                SafeText AI
              </div>
            </button>
            <button
              onClick={() => setActiveTab('companion')}
              className={`px-6 py-3 font-bold text-sm ${
                activeTab === 'companion'
                  ? 'border-b-2 border-[#FFB000] text-[#FFB000]'
                  : 'text-[#7C7C7C] hover:border-b-2 hover:border-[#EDEFF1]'
              } transition-all`}
            >
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                AI Companion
              </div>
            </button>
            <button
              onClick={() => setActiveTab('story')}
              className={`px-6 py-3 font-bold text-sm ${
                activeTab === 'story'
                  ? 'border-b-2 border-[#FFB000] text-[#FFB000]'
                  : 'text-[#7C7C7C] hover:border-b-2 hover:border-[#EDEFF1]'
              } transition-all`}
            >
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                StoryShield
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content - Reddit Style */}
      <main className="max-w-5xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-4">
            {activeTab === 'safetext' && (
              <div className="card p-0 overflow-hidden">
                <div className="bg-gradient-to-r from-[#FFB000] to-[#FFC933] p-4">
                  <h2 className="text-white font-bold text-lg flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
                      <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" />
                    </svg>
                    SafeText AI - Transform Offensive Language
                  </h2>
                  <p className="text-white/90 text-sm mt-1">Rewrite offensive text into respectful communication</p>
                </div>
                <div className="p-4">
                  <SafeText />
                </div>
              </div>
            )}

            {activeTab === 'companion' && (
              <div className="card p-0 overflow-hidden">
                <div className="bg-gradient-to-r from-[#FFC933] to-[#FFB000] p-4">
                  <h2 className="text-white font-bold text-lg flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                    </svg>
                    AI Companion - Emotional Support
                  </h2>
                  <p className="text-white/90 text-sm mt-1">Chat with an empathetic AI for support and mindfulness</p>
                </div>
                <div className="p-4">
                  <Companion />
                </div>
              </div>
            )}

            {activeTab === 'story' && (
              <div className="card p-0 overflow-hidden">
                <div className="bg-gradient-to-r from-[#FFB000] to-[#FF8B35] p-4">
                  <h2 className="text-white font-bold text-lg flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                    </svg>
                    StoryShield - Interactive Safety Stories
                  </h2>
                  <p className="text-white/90 text-sm mt-1">Learn online safety through engaging interactive narratives</p>
                </div>
                <div className="p-4">
                  <StoryShield />
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            {/* About Card */}
            <div className="card p-4">
              <h3 className="font-bold text-sm text-[#1C1C1C] mb-3 flex items-center gap-2">
                <svg className="w-4 h-4 text-[#FFB000]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                About SafeMate
              </h3>
              <p className="text-xs text-[#7C7C7C] leading-relaxed mb-3">
                AI-powered tools for online safety, empathy, and respectful communication. Built to help create kinder digital spaces.
              </p>
              <p className="text-xs text-[#FFB000] font-semibold mb-3">
                🎨 Created by Mridankan Mandal
              </p>
              <div className="flex items-center gap-4 text-xs text-[#7C7C7C]">
                <div>
                  <div className="font-bold text-[#1C1C1C]">3</div>
                  <div>Tools</div>
                </div>
                <div>
                  <div className="font-bold text-[#1C1C1C]">100%</div>
                  <div>AI-Powered</div>
                </div>
              </div>
            </div>

            {/* Features Card */}
            <div className="card p-4">
              <h3 className="font-bold text-sm text-[#1C1C1C] mb-3">Features</h3>
              <div className="space-y-2 text-xs">
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-[#FFB000] rounded-full mt-1.5"></div>
                  <span className="text-[#7C7C7C]">Real-time text transformation</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-[#FFC933] rounded-full mt-1.5"></div>
                  <span className="text-[#7C7C7C]">Empathetic AI support</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-[#FFB000] rounded-full mt-1.5"></div>
                  <span className="text-[#7C7C7C]">Interactive safety stories</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-[#FF8B35] rounded-full mt-1.5"></div>
                  <span className="text-[#7C7C7C]">No registration required</span>
                </div>
              </div>
            </div>

            {/* Stats Card */}
            <div className="card p-4 bg-gradient-to-br from-[#FFB000]/10 to-[#FF8B35]/10">
              <h3 className="font-bold text-sm text-[#1C1C1C] mb-3">Powered By</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#7C7C7C]">AI Model</span>
                  <span className="font-bold text-[#FFB000]">Gemini 2.0</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#7C7C7C]">Stack</span>
                  <span className="font-bold text-[#FF8B35]">MERN</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-[#EDEFF1] mt-12 py-6">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-xs text-[#7C7C7C]">
            SafeMate: 2025 • Creating safer, kinder digital spaces with AI
          </p>
          <p className="text-xs text-[#FFB000] mt-1 font-medium">
            Created by Mridankan Mandal
          </p>
        </div>
      </footer>
    </div>
  );
}
