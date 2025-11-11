'use client'

import { useState } from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function AboutPage() {
  const [messages, setMessages] = useState<Array<{ role: string; content: string }>>([
    { role: 'assistant', content: 'Hi! I\'m Gam\'s AI Digital Twin. Ask me anything about my background, skills, projects, or interview preparation!' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const response = await fetch('/api/mcp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jsonrpc: '2.0',
          method: 'query_digital_twin',
          params: { question: userMessage },
          id: Date.now()
        })
      });

      const data = await response.json();
      const assistantMessage = data.result?.answer || 'I couldn\'t process that. Please try again.';
      setMessages(prev => [...prev, { role: 'assistant', content: assistantMessage }]);
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'Sorry, I encountered an error. Please try again.' 
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-white mb-2">
              🤖 Gam's AI Digital Twin
            </h1>
          </div>

          {/* Chat Container */}
          <Card className="border-gray-700 bg-gray-900/50 backdrop-blur h-[500px] flex flex-col mb-6">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((msg, idx) => (
                <div 
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-xs px-4 py-3 rounded-lg ${
                      msg.role === 'user'
                        ? 'bg-blue-600 text-white rounded-br-none'
                        : 'bg-gray-800 text-gray-200 rounded-bl-none border border-gray-700'
                    }`}
                  >
                    <p className="text-sm">{msg.content}</p>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-gray-800 text-gray-200 px-4 py-3 rounded-lg border border-gray-700 rounded-bl-none">
                    <div className="flex gap-2">
                      <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-100"></div>
                      <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-200"></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="border-t border-gray-700 p-4">
              <form onSubmit={handleSendMessage} className="flex gap-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me about my background, skills, or interview prep..."
                  disabled={loading}
                  className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                />
                <Button 
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Send
                </Button>
              </form>
            </div>
          </Card>

          {/* Sample Questions */}
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-gray-400 mb-3">Try asking:</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                'Tell me about your background',
                'What are your technical skills?',
                'Describe a challenging project',
                'What are your career goals?'
              ].map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setInput(q);
                    // Auto-submit
                    setTimeout(() => {
                      const form = document.querySelector('form');
                      form?.dispatchEvent(new Event('submit', { bubbles: true }));
                    }, 0);
                  }}
                  className="text-left text-sm p-3 bg-gray-800 border border-gray-700 rounded-lg text-gray-300 hover:bg-gray-700 hover:border-gray-600 transition-colors"
                >
                  💬 {q}
                </button>
              ))}
            </div>
          </div>

          {/* Info Section */}
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <Card className="border-gray-700 bg-gray-900/50 p-6">
              <h3 className="font-semibold text-white mb-3">About This AI</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>✨ Trained on Gam's professional profile</li>
                <li>📚 Uses RAG technology for accuracy</li>
                <li>⚡ Powered by Groq LLM</li>
                <li>🎯 Built for interview preparation</li>
              </ul>
            </Card>

            <Card className="border-gray-700 bg-gray-900/50 p-6">
              <h3 className="font-semibold text-white mb-3">Features</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>🤖 Intelligent Q&A system</li>
                <li>📖 Context-aware responses</li>
                <li>💼 Professional advice</li>
                <li>🎓 Interview coaching</li>
              </ul>
            </Card>
          </div>

          <div className="text-center">
            <Link href="/">
              <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                ← Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

