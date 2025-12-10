import React, { useState } from 'react';
import { generateStory, speakText } from '../services/geminiService';
import Button from './Button';
import { BookOpen, Volume2, Wand2, Loader2, RotateCcw } from 'lucide-react';

const StoryMaker: React.FC = () => {
  const [step, setStep] = useState<'input' | 'generating' | 'reading'>('input');
  const [formData, setFormData] = useState({ name: '', age: '5', topic: '' });
  const [story, setStory] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);

  const handleGenerate = async () => {
    if (!formData.name || !formData.topic) return;
    setStep('generating');
    try {
      const result = await generateStory(formData.name, formData.age, formData.topic);
      setStory(result || "Could not write a story.");
      setStep('reading');
    } catch (e) {
      alert("Oops! Something went wrong.");
      setStep('input');
    }
  };

  const handleSpeak = async () => {
    if (isPlaying || !story) return;
    setIsPlaying(true);
    try {
      const audioBuffer = await speakText(story);
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const source = audioCtx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioCtx.destination);
      source.onended = () => setIsPlaying(false);
      source.start();
    } catch (e) {
      console.error(e);
      setIsPlaying(false);
    }
  };

  const reset = () => {
    setStory('');
    setFormData({ ...formData, topic: '' });
    setStep('input');
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border-4 border-purple-300 min-h-[500px]">
      <div className="bg-purple-300 p-4 flex items-center justify-center text-purple-900">
        <BookOpen className="w-8 h-8 mr-2" />
        <h2 className="text-2xl font-bold">Magic Story Maker</h2>
      </div>

      <div className="p-8">
        {step === 'input' && (
          <div className="space-y-6">
            <div>
              <label className="block text-purple-700 font-bold mb-2 text-lg">What is your name?</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full p-4 text-lg border-2 border-purple-200 rounded-2xl focus:border-purple-400 outline-none bg-purple-50"
                placeholder="e.g. Maya"
              />
            </div>
            
            <div>
              <label className="block text-purple-700 font-bold mb-2 text-lg">How old are you?</label>
              <select 
                value={formData.age}
                onChange={e => setFormData({...formData, age: e.target.value})}
                className="w-full p-4 text-lg border-2 border-purple-200 rounded-2xl focus:border-purple-400 outline-none bg-purple-50"
              >
                {[4,5,6,7,8,9,10,11,12].map(age => (
                  <option key={age} value={age}>{age} years old</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-purple-700 font-bold mb-2 text-lg">What should the story be about?</label>
              <input 
                type="text" 
                value={formData.topic}
                onChange={e => setFormData({...formData, topic: e.target.value})}
                className="w-full p-4 text-lg border-2 border-purple-200 rounded-2xl focus:border-purple-400 outline-none bg-purple-50"
                placeholder="e.g. A space cat who loves pizza"
              />
            </div>

            <Button 
              onClick={handleGenerate} 
              variant="secondary" 
              size="lg" 
              className="w-full"
              disabled={!formData.name || !formData.topic}
              icon={<Wand2 />}
            >
              Write My Story!
            </Button>
          </div>
        )}

        {step === 'generating' && (
          <div className="flex flex-col items-center justify-center h-64 space-y-4">
            <Loader2 className="w-16 h-16 text-purple-400 animate-spin" />
            <p className="text-xl text-purple-600 font-bold animate-bounce">Writing magic words...</p>
          </div>
        )}

        {step === 'reading' && (
          <div className="space-y-6">
            <div className="bg-purple-50 p-6 rounded-2xl border-2 border-purple-100 max-h-[400px] overflow-y-auto">
              <p className="text-xl leading-relaxed text-gray-800 font-medium whitespace-pre-wrap">
                {story}
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={handleSpeak} 
                variant="secondary" 
                size="lg"
                disabled={isPlaying}
                icon={isPlaying ? <Loader2 className="animate-spin"/> : <Volume2 />}
              >
                {isPlaying ? "Reading..." : "Read to Me"}
              </Button>
              
              <Button 
                onClick={reset} 
                variant="primary" 
                size="lg"
                icon={<RotateCcw />}
              >
                Make Another
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StoryMaker;