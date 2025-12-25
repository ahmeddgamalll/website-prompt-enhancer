'use client';

import React, { useState } from 'react';
import { Sparkles, ArrowRight, Loader2, Copy, Check } from 'lucide-react';

export default function HeroSection() {
  const [idea, setIdea] = useState('');
  const [improvedPrompt, setImprovedPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const enhancePrompt = async () => {
    if (!idea.trim()) return;

    setIsLoading(true);
    setImprovedPrompt('');

    try {
      const response = await fetch('/api/enhance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ idea })
      });

      const data = await response.json();

      if (data.error) {
        setImprovedPrompt('Sorry, something went wrong. Please try again.');
        return;
      }

      setImprovedPrompt(data.enhanced);
    } catch (error) {
      console.error('Error:', error);
      setImprovedPrompt('Sorry, something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(improvedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-4xl mx-auto px-6 py-20">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            AI-Powered Prompt Enhancement
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Turn Your Rough Idea Into a
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600"> Perfect Website Prompt</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Just describe what you want to build. Our AI will transform it into a clear, actionable prompt ready for development.
          </p>
        </div>

        {/* Main Input Section */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 mb-8">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            What website do you want to build?
          </label>
          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="e.g., A website for my coffee shop where customers can see our menu and order online..."
            className="w-full h-32 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none resize-none text-gray-800 placeholder-gray-400"
          />

          <button
            onClick={enhancePrompt}
            disabled={!idea.trim() || isLoading}
            className="mt-4 w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-4 rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Enhancing your idea...
              </>
            ) : (
              <>
                Enhance My Prompt
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>

        {/* Result Section */}
        {improvedPrompt && (
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl border-2 border-indigo-200 p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-600" />
                Your Enhanced Prompt
              </h3>
              <button
                onClick={copyToClipboard}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-green-600" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <div className="bg-white rounded-xl p-6 text-gray-800 leading-relaxed border border-indigo-100">
              {improvedPrompt}
            </div>
            <p className="mt-4 text-sm text-gray-600 text-center">
              ✨ This prompt is now ready to use with Stunning AI or any website builder
            </p>
          </div>
        )}

        {/* Features */}
        <div className="mt-16 grid md:grid-cols-3 gap-6 text-center">
          <div className="p-6">
            <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-6 h-6 text-indigo-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">AI-Powered</h3>
            <p className="text-gray-600 text-sm">Advanced AI understands your vision and enhances it</p>
          </div>
          <div className="p-6">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <ArrowRight className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Instant Results</h3>
            <p className="text-gray-600 text-sm">Get professional prompts in seconds</p>
          </div>
          <div className="p-6">
            <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Copy className="w-6 h-6 text-indigo-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Ready to Use</h3>
            <p className="text-gray-600 text-sm">Copy and paste directly into any builder</p>
          </div>
        </div>
      </div>
    </div>
  );
}
