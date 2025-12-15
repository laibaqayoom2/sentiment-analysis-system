import React, { useState } from 'react';
import { Smile, Frown, Meh, TrendingUp, Send, AlertCircle } from 'lucide-react';

export default function SentimentAnalysis() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);

  const analyzeSentiment = async () => {
    if (!text.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://127.0.0.1:5000/api/sentiment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: text  // Correct format for Flask API
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Analysis failed');
      }

      const data = await response.json();

      setResult(data);
      setHistory(prev => [{
        text: text,
        sentiment: data.sentiment,
        confidence: data.confidence,
        timestamp: new Date().toLocaleTimeString(),
        emoji: data.emoji
      }, ...prev].slice(0, 5));

    } catch (error) {
      console.error('Error:', error);
      setError(error.message);
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const getSentimentIcon = (sentiment) => {
    switch (sentiment?.toLowerCase()) {
      case 'positive': return <Smile className="w-12 h-12 text-green-500" />;
      case 'negative': return <Frown className="w-12 h-12 text-red-500" />;
      case 'neutral': return <Meh className="w-12 h-12 text-gray-500" />;
      default: return null;
    }
  };

  const getSentimentColor = (sentiment) => {
    switch (sentiment?.toLowerCase()) {
      case 'positive': return 'bg-green-100 border-green-300 text-green-800';
      case 'negative': return 'bg-red-100 border-red-300 text-red-800';
      case 'neutral': return 'bg-gray-100 border-gray-300 text-gray-800';
      default: return 'bg-gray-100 border-gray-300 text-gray-800';
    }
  };

  const examples = [
    "I absolutely love this product! It exceeded all my expectations.",
    "This is the worst experience I've ever had. Very disappointed.",
    "The service was okay, nothing special but not terrible either.",
    "Amazing customer support and fast delivery. Highly recommended!"
  ];

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      analyzeSentiment();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-3">
            <TrendingUp className="w-10 h-10 text-purple-600" />
            <h1 className="text-4xl font-bold text-gray-800">Sentiment Analysis System</h1>
          </div>
          <p className="text-gray-600">Analyze text sentiment using advanced NLP & Machine Learning</p>
          <p className="text-sm text-gray-500 mt-2">Powered by NLTK VADER</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Input Section */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Enter Text to Analyze</h2>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type or paste your text here... (Ctrl+Enter to analyze)"
                className="w-full h-40 p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                maxLength={5000}
              />
              <div className="flex justify-between items-center mt-2">
                <span className="text-xs text-gray-500">
                  {text.length}/5000 characters
                </span>
                <span className="text-xs text-gray-500">
                  Press Ctrl+Enter to analyze
                </span>
              </div>
              
              <button
                onClick={analyzeSentiment}
                disabled={loading || !text.trim()}
                className="w-full mt-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Analyze Sentiment
                  </>
                )}
              </button>

              {/* Error Message */}
              {error && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-red-800">Error</p>
                    <p className="text-sm text-red-600">{error}</p>
                  </div>
                </div>
              )}

              {/* Example Texts */}
              <div className="mt-6">
                <p className="text-sm font-semibold text-gray-700 mb-3">Try these examples:</p>
                <div className="space-y-2">
                  {examples.map((example, idx) => (
                    <button
                      key={idx}
                      onClick={() => setText(example)}
                      className="w-full text-left p-3 text-sm bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors text-gray-700"
                    >
                      {example}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Result */}
            {result && (
              <div className={`bg-white rounded-2xl shadow-xl p-6 border-2 ${getSentimentColor(result.sentiment)}`}>
                <div className="flex items-center gap-4 mb-4">
                  {getSentimentIcon(result.sentiment)}
                  <div>
                    <h3 className="text-2xl font-bold capitalize flex items-center gap-2">
                      {result.sentiment}
                      {result.emoji && <span className="text-3xl">{result.emoji}</span>}
                    </h3>
                    <p className="text-sm opacity-75">Confidence: {result.confidence}%</p>
                    {result.intensity && (
                      <p className="text-xs opacity-60 capitalize mt-1">
                        Intensity: {result.intensity}
                      </p>
                    )}
                  </div>
                </div>
                
                {/* Confidence Bar */}
                <div className="mt-4">
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-3 rounded-full transition-all duration-500 ${
                        result.sentiment === 'positive' ? 'bg-green-500' :
                        result.sentiment === 'negative' ? 'bg-red-500' : 'bg-gray-500'
                      }`}
                      style={{ width: `${result.confidence}%` }}
                    ></div>
                  </div>
                </div>

                {/* Detailed Scores */}
                {result.detailed_scores && (
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    <div className="bg-green-50 p-2 rounded text-center">
                      <p className="text-xs text-green-600 font-semibold">Positive</p>
                      <p className="text-lg font-bold text-green-700">
                        {result.detailed_scores.positive}%
                      </p>
                    </div>
                    <div className="bg-red-50 p-2 rounded text-center">
                      <p className="text-xs text-red-600 font-semibold">Negative</p>
                      <p className="text-lg font-bold text-red-700">
                        {result.detailed_scores.negative}%
                      </p>
                    </div>
                    <div className="bg-gray-50 p-2 rounded text-center">
                      <p className="text-xs text-gray-600 font-semibold">Neutral</p>
                      <p className="text-lg font-bold text-gray-700">
                        {result.detailed_scores.neutral}%
                      </p>
                    </div>
                  </div>
                )}

                <p className="mt-4 text-sm leading-relaxed">{result.explanation}</p>

                {result.compound_score && (
                  <p className="mt-2 text-xs text-gray-600">
                    Compound Score: {result.compound_score}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* History Sidebar */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800">Recent Analyses</h2>
              {history.length > 0 && (
                <button
                  onClick={() => setHistory([])}
                  className="text-xs text-red-500 hover:text-red-700"
                >
                  Clear
                </button>
              )}
            </div>
            
            {history.length === 0 ? (
              <div className="text-center py-8">
                <Meh className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500 text-sm">No analyses yet</p>
                <p className="text-gray-400 text-xs mt-1">Start analyzing text to see history</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {history.map((item, idx) => (
                  <div 
                    key={idx} 
                    className="p-3 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => setText(item.text)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-xs font-bold uppercase px-2 py-1 rounded flex items-center gap-1 ${
                        item.sentiment === 'positive' ? 'bg-green-100 text-green-700' :
                        item.sentiment === 'negative' ? 'bg-red-100 text-red-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {item.emoji && <span>{item.emoji}</span>}
                        {item.sentiment}
                      </span>
                      <span className="text-xs text-gray-500">{item.timestamp}</span>
                    </div>
                    <p className="text-sm text-gray-700 line-clamp-2">{item.text}</p>
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-xs text-gray-500">
                        Confidence: {item.confidence}%
                      </p>
                      <p className="text-xs text-purple-600 hover:text-purple-800">
                        Click to reanalyze
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Stats */}
        {history.length > 0 && (
          <div className="mt-6 grid grid-cols-4 gap-4">
            <div className="bg-white rounded-xl shadow-lg p-4 text-center">
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-2xl font-bold text-purple-600">
                {history.length}
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-4 text-center">
              <p className="text-sm text-gray-600">Positive</p>
              <p className="text-2xl font-bold text-green-600">
                {history.filter(h => h.sentiment === 'positive').length}
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-4 text-center">
              <p className="text-sm text-gray-600">Negative</p>
              <p className="text-2xl font-bold text-red-600">
                {history.filter(h => h.sentiment === 'negative').length}
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-4 text-center">
              <p className="text-sm text-gray-600">Neutral</p>
              <p className="text-2xl font-bold text-gray-600">
                {history.filter(h => h.sentiment === 'neutral').length}
              </p>
            </div>
          </div>
        )}

        {/* Footer Info */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-600">
              API Status: Connected to localhost:5000
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}