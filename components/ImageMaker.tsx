import React, { useState } from 'react';
import { generateCartoonImage } from '../services/geminiService';
import Button from './Button';
import { Image as ImageIcon, Wand2, Loader2, Download, RefreshCw } from 'lucide-react';

const ImageMaker: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    setError('');
    setImageUrl('');

    try {
      const url = await generateCartoonImage(prompt);
      setImageUrl(url);
    } catch (e) {
      setError("Oops! I couldn't draw that. Try something else!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border-4 border-pink-300 min-h-[500px]">
      <div className="bg-pink-300 p-4 flex items-center justify-center text-pink-900">
        <ImageIcon className="w-8 h-8 mr-2" />
        <h2 className="text-2xl font-bold">Cartoon Creator</h2>
      </div>

      <div className="p-8 flex flex-col items-center">
        
        {/* Display Area */}
        <div className="w-full aspect-square max-w-md bg-gray-50 rounded-2xl border-4 border-dashed border-pink-200 flex items-center justify-center mb-6 overflow-hidden relative">
          {isLoading ? (
            <div className="text-center">
              <Loader2 className="w-12 h-12 text-pink-400 animate-spin mx-auto mb-2" />
              <p className="text-pink-400 font-bold">Drawing...</p>
            </div>
          ) : imageUrl ? (
            <img src={imageUrl} alt="Generated cartoon" className="w-full h-full object-cover animate-fade-in" />
          ) : error ? (
            <p className="text-red-400 font-bold text-center px-4">{error}</p>
          ) : (
            <p className="text-gray-300 font-bold text-xl">Your picture will appear here!</p>
          )}
        </div>

        {/* Controls */}
        <div className="w-full space-y-4">
          <div>
            <label className="block text-pink-700 font-bold mb-2 text-lg">What do you want to draw?</label>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                className="flex-1 p-4 text-lg border-2 border-pink-200 rounded-full focus:border-pink-400 outline-none bg-pink-50"
                placeholder="e.g. A blue dragon eating ice cream"
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="flex justify-center gap-4">
            <Button 
              onClick={handleGenerate} 
              variant="accent" 
              size="lg" 
              disabled={isLoading || !prompt}
              icon={imageUrl ? <RefreshCw /> : <Wand2 />}
            >
              {imageUrl ? "Draw New" : "Draw It!"}
            </Button>
            
            {imageUrl && (
              <a href={imageUrl} download="my-cartoon.png" className="contents">
                <Button variant="success" size="lg" icon={<Download />}>
                  Save
                </Button>
              </a>
            )}
          </div>
        </div>

        {/* Suggestions */}
        <div className="mt-8 w-full">
          <p className="text-center text-gray-400 text-sm mb-2 font-bold uppercase tracking-wider">Ideas to try</p>
          <div className="flex flex-wrap justify-center gap-2">
            {['Super Hero Dog', 'Flying Car', 'Rainbow Castle', 'Funny Robot'].map(idea => (
              <button 
                key={idea}
                onClick={() => setPrompt(idea)}
                className="px-4 py-2 bg-pink-50 text-pink-600 rounded-full text-sm font-bold hover:bg-pink-100 transition-colors"
              >
                {idea}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ImageMaker;