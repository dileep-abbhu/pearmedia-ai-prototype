import React, { useState } from 'react';
import { enhancePrompt, generateImage } from '../api';

export default function TextWorkflow() {
  const [input, setInput] = useState('');
  const [enhancedPrompt, setEnhancedPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1: Input, 2: Approve, 3: Result

  const handleEnhance = async () => {
    setLoading(true);
    try {
      const enhanced = await enhancePrompt(input);
      setEnhancedPrompt(enhanced);
      setStep(2);
    } catch (error) {
      alert("Error enhancing prompt.");
    }
    setLoading(false);
  };

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const url = await generateImage(enhancedPrompt);
      setImageUrl(url);
      setStep(3);
    } catch (error) {
      alert("Error generating image.");
    }
    setLoading(false);
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm border">
      <h2 className="text-xl font-bold mb-4">Text to Image Studio</h2>
      
      {step === 1 && (
        <div className="flex flex-col gap-4">
          <textarea 
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            rows="3"
            placeholder="Enter a simple idea (e.g., 'A cat in space')..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={handleEnhance} disabled={!input || loading} className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50">
            {loading ? 'Analyzing Tone & Intent...' : 'Enhance Prompt'}
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="flex flex-col gap-4">
          <label className="text-sm font-semibold text-gray-600">Review & Edit Enhanced Prompt:</label>
          <textarea 
            className="w-full p-3 border border-green-400 rounded-lg"
            rows="5"
            value={enhancedPrompt}
            onChange={(e) => setEnhancedPrompt(e.target.value)}
          />
          <button onClick={handleGenerate} disabled={loading} className="bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 disabled:opacity-50">
            {loading ? 'Generating Image...' : 'Approve & Generate Image'}
          </button>
        </div>
      )}

      {step === 3 && imageUrl && (
        <div className="flex flex-col items-center gap-4">
          <img src={imageUrl} alt="Generated AI" className="w-full max-w-md rounded-lg shadow-md" />
          <button onClick={() => setStep(1)} className="text-blue-600 underline">Start Over</button>
        </div>
      )}
    </div>
  );
}