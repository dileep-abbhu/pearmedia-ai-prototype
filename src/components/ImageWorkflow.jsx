import React, { useState } from 'react';
import { analyzeImage, generateImage } from '../api';

export default function ImageWorkflow() {
  const [imagePreview, setImagePreview] = useState('');
  const [analysis, setAnalysis] = useState('');
  const [variationUrl, setVariationUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(''); // Text feedback for user

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result); // Base64 string
      };
      reader.readAsDataURL(file);
    }
  };

  const processImage = async () => {
    setLoading(true);
    try {
      // Step 1: Vision Analysis
      setStatus('Analyzing objects, theme, and style...');
      const imageDescription = await analyzeImage(imagePreview);
      setAnalysis(imageDescription);

      // Step 2: Generation based on analysis
      setStatus('Generating variation...');
      // We append an instruction to create a variation
      const variationPrompt = `Create a new, highly detailed image based on this exact description and style: ${imageDescription}`;
      const url = await generateImage(variationPrompt);
      setVariationUrl(url);
      
    } catch (error) {
      alert("Error processing image. Check console.");
      console.error(error);
    }
    setLoading(false);
    setStatus('');
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm border">
      <h2 className="text-xl font-bold mb-4">Image Style Lab</h2>
      
      {!variationUrl ? (
        <div className="flex flex-col gap-4">
          <input type="file" accept="image/*" onChange={handleImageUpload} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100" />
          
          {imagePreview && (
            <img src={imagePreview} alt="Preview" className="w-48 h-48 object-cover rounded-lg shadow-sm border mx-auto" />
          )}

          <button onClick={processImage} disabled={!imagePreview || loading} className="bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 disabled:opacity-50">
            {loading ? status : 'Analyze & Generate Variation'}
          </button>
        </div>
      ) : (
        <div className="flex flex-col md:flex-row gap-6 items-center">
          <div className="flex-1">
             <h3 className="font-semibold mb-2 text-center">Original Upload</h3>
             <img src={imagePreview} alt="Original" className="w-full rounded-lg shadow-md" />
          </div>
          <div className="flex-1">
             <h3 className="font-semibold mb-2 text-center">AI Variation</h3>
             <img src={variationUrl} alt="Variation" className="w-full rounded-lg shadow-md border-4 border-purple-400" />
          </div>
        </div>
      )}
      
      {analysis && variationUrl && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg text-sm text-gray-700">
          <strong>AI Analysis Extracted:</strong> {analysis}
        </div>
      )}
    </div>
  );
}