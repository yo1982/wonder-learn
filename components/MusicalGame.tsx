import React, { useEffect, useState } from 'react';
import Button from './Button';
import { Music4 } from 'lucide-react';

const MusicalGame: React.FC = () => {
  const [activeNote, setActiveNote] = useState<string | null>(null);
  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);

  useEffect(() => {
    // Init audio context on mount (suspended until user interaction usually)
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    setAudioCtx(ctx);
    return () => {
      ctx.close();
    };
  }, []);

  const notes = [
    { name: 'C', freq: 261.63, color: 'bg-red-400 border-red-600 hover:bg-red-500' },
    { name: 'D', freq: 293.66, color: 'bg-orange-400 border-orange-600 hover:bg-orange-500' },
    { name: 'E', freq: 329.63, color: 'bg-yellow-400 border-yellow-600 hover:bg-yellow-500' },
    { name: 'F', freq: 349.23, color: 'bg-green-400 border-green-600 hover:bg-green-500' },
    { name: 'G', freq: 392.00, color: 'bg-teal-400 border-teal-600 hover:bg-teal-500' },
    { name: 'A', freq: 440.00, color: 'bg-blue-400 border-blue-600 hover:bg-blue-500' },
    { name: 'B', freq: 493.88, color: 'bg-purple-400 border-purple-600 hover:bg-purple-500' },
    { name: 'C2', freq: 523.25, color: 'bg-pink-400 border-pink-600 hover:bg-pink-500' },
  ];

  const playNote = (freq: number, name: string) => {
    if (!audioCtx) return;
    
    // Resume context if needed
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    
    gain.gain.setValueAtTime(0.5, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 1);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 1);

    setActiveNote(name);
    setTimeout(() => setActiveNote(null), 200);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border-4 border-cyan-300 p-8 min-h-[400px] flex flex-col items-center">
      <div className="flex items-center justify-center text-cyan-700 mb-8">
        <Music4 className="w-8 h-8 mr-2" />
        <h2 className="text-2xl font-bold">Musical Piano</h2>
      </div>

      <div className="flex justify-center gap-2 sm:gap-4 flex-wrap">
        {notes.map((note) => (
          <button
            key={note.name}
            onMouseDown={() => playNote(note.freq, note.name)}
            className={`
              w-12 h-32 sm:w-16 sm:h-48 rounded-b-xl border-b-8 transition-all transform active:scale-95 active:brightness-90
              ${note.color}
              ${activeNote === note.name ? 'scale-95 brightness-110 shadow-inner' : 'shadow-lg'}
            `}
          >
            <span className="text-white font-bold text-xl mt-auto block pb-4">{note.name.replace('2','')}</span>
          </button>
        ))}
      </div>

      <div className="mt-8 text-center text-gray-500">
        <p>Tap the keys to make music!</p>
      </div>
    </div>
  );
};

export default MusicalGame;