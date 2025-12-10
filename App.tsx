import React, { useState } from 'react';
import { AppMode } from './types';
import SmartTeacher from './components/SmartTeacher';
import StoryMaker from './components/StoryMaker';
import ImageMaker from './components/ImageMaker';
import SongMaker from './components/SongMaker';
import MusicalGame from './components/MusicalGame';
import { Bot, BookOpen, Image as ImageIcon, Music, Music4, Home, Sparkles } from 'lucide-react';

// Landing Page Component
const LandingPage: React.FC<{ onSelect: (mode: AppMode) => void }> = ({ onSelect }) => (
  <div className="flex flex-col items-center justify-center min-h-[80vh] text-center p-4">
    <div className="mb-8 relative">
      <Sparkles className="absolute -top-8 -right-8 w-12 h-12 text-yellow-400 animate-bounce-slow" />
      <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 pb-2">
        WonderLearn
      </h1>
      <p className="text-xl text-gray-600 mt-4">The Magical AI Playground</p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl w-full">
      <MenuCard 
        title="Smart Teacher" 
        desc="Ask questions & learn!" 
        icon={<Bot size={40} />} 
        color="bg-yellow-100 hover:bg-yellow-200 border-yellow-400 text-yellow-700"
        onClick={() => onSelect(AppMode.TEACHER)}
      />
      <MenuCard 
        title="Story Maker" 
        desc="Create your own tales" 
        icon={<BookOpen size={40} />} 
        color="bg-purple-100 hover:bg-purple-200 border-purple-400 text-purple-700"
        onClick={() => onSelect(AppMode.STORY)}
      />
      <MenuCard 
        title="Cartoon Art" 
        desc="Draw anything!" 
        icon={<ImageIcon size={40} />} 
        color="bg-pink-100 hover:bg-pink-200 border-pink-400 text-pink-700"
        onClick={() => onSelect(AppMode.IMAGE)}
      />
      <MenuCard 
        title="Song Maker" 
        desc="Write fun songs" 
        icon={<Music size={40} />} 
        color="bg-green-100 hover:bg-green-200 border-green-400 text-green-700"
        onClick={() => onSelect(AppMode.SONG)}
      />
      <MenuCard 
        title="Music Play" 
        desc="Play instruments" 
        icon={<Music4 size={40} />} 
        color="bg-cyan-100 hover:bg-cyan-200 border-cyan-400 text-cyan-700"
        onClick={() => onSelect(AppMode.MUSIC)}
      />
    </div>
  </div>
);

const MenuCard: React.FC<{ title: string, desc: string, icon: React.ReactNode, color: string, onClick: () => void }> = ({
  title, desc, icon, color, onClick
}) => (
  <button 
    onClick={onClick}
    className={`p-6 rounded-3xl border-b-8 transition-all transform hover:scale-105 active:scale-95 flex flex-col items-center gap-4 shadow-sm ${color}`}
  >
    <div className="bg-white p-4 rounded-full shadow-sm bg-opacity-60 backdrop-blur-sm">
      {icon}
    </div>
    <div>
      <h3 className="text-2xl font-bold">{title}</h3>
      <p className="opacity-80 font-medium">{desc}</p>
    </div>
  </button>
);

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.HOME);

  const renderContent = () => {
    switch (mode) {
      case AppMode.TEACHER: return <SmartTeacher />;
      case AppMode.STORY: return <StoryMaker />;
      case AppMode.IMAGE: return <ImageMaker />;
      case AppMode.SONG: return <SongMaker />;
      case AppMode.MUSIC: return <MusicalGame />;
      default: return <LandingPage onSelect={setMode} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f9ff] bg-[radial-gradient(#e0f2fe_1px,transparent_1px)] [background-size:20px_20px]">
      {/* Navigation */}
      <nav className="p-4 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          {mode !== AppMode.HOME ? (
            <button 
              onClick={() => setMode(AppMode.HOME)}
              className="bg-white px-6 py-2 rounded-full font-bold text-gray-600 shadow-md border-b-4 border-gray-200 active:scale-95 transition-all flex items-center gap-2"
            >
              <Home size={20} /> Back Home
            </button>
          ) : (
            <div className="w-1"></div> // Spacer
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="animate-fade-in-up">
          {renderContent()}
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center p-8 text-gray-400 font-medium">
        <p>© 2025 WonderLearn AI • Safe for Kids</p>
      </footer>
    </div>
  );
};

export default App;