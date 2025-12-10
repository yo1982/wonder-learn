import React, { useState } from 'react';
import { generateSongLyrics } from '../services/geminiService';
import Button from './Button';
import { Music, Mic2, Loader2, PlayCircle } from 'lucide-react';

const SongMaker: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', topic: '', style: 'Pop' });
  const [lyrics, setLyrics] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleCompose = async () => {
    if (!formData.name || !formData.topic) return;
    setIsLoading(true);
    setLyrics('');
    try {
      const result = await generateSongLyrics(formData.name, formData.topic, formData.style);
      setLyrics(result || "Could not write a song.");
    } catch (e) {
      alert("Oops! Song machine broken.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border-4 border-green-300 min-h-[500px]">
      <div className="bg-green-300 p-4 flex items-center justify-center text-green-900">
        <Music className="w-8 h-8 mr-2" />
        <h2 className="text-2xl font-bold">Super Song Maker</h2>
      </div>

      <div className="p-8">
        {!lyrics ? (
          <div className="space-y-6">
            <div>
              <label className="block text-green-700 font-bold mb-2 text-lg">Who is this song for?</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full p-4 text-lg border-2 border-green-200 rounded-2xl focus:border-green-400 outline-none bg-green-50"
                placeholder="Name"
              />
            </div>
            
            <div>
              <label className="block text-green-700 font-bold mb-2 text-lg">What is it about?</label>
              <input 
                type="text" 
                value={formData.topic}
                onChange={e => setFormData({...formData, topic: e.target.value})}
                className="w-full p-4 text-lg border-2 border-green-200 rounded-2xl focus:border-green-400 outline-none bg-green-50"
                placeholder="e.g. My favorite Dinosaur"
              />
            </div>

            <div>
              <label className="block text-green-700 font-bold mb-2 text-lg">Style</label>
              <div className="flex gap-2">
                {['Pop', 'Rap', 'Lullaby'].map(s => (
                  <button
                    key={s}
                    onClick={() => setFormData({...formData, style: s})}
                    className={`flex-1 py-3 rounded-xl font-bold border-b-4 transition-all ${
                      formData.style === s 
                      ? 'bg-green-500 text-white border-green-700 transform scale-105' 
                      : 'bg-gray-100 text-gray-500 border-gray-300'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <Button 
              onClick={handleCompose} 
              variant="success" 
              size="lg" 
              className="w-full mt-4"
              disabled={!formData.name || !formData.topic || isLoading}
              icon={isLoading ? <Loader2 className="animate-spin"/> : <Mic2 />}
            >
              {isLoading ? "Composing..." : "Make My Song!"}
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            <h3 className="text-center text-2xl font-bold text-green-600">🎵 {formData.topic} Song 🎵</h3>
            <div className="bg-green-50 p-6 rounded-2xl border-2 border-green-100 max-h-[400px] overflow-y-auto text-center">
              <p className="text-xl leading-relaxed text-gray-800 font-medium whitespace-pre-wrap font-comic">
                {lyrics}
              </p>
            </div>
            <div className="flex justify-center">
              <Button onClick={() => setLyrics('')} variant="success" size="lg" icon={<PlayCircle />}>
                Write Another
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SongMaker;