import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center max-w-4xl mx-auto">
          {/* Name with Star */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-blue-500 bg-clip-text text-transparent">
              Gamaliel Rei
            </h1>
            <span className="text-5xl">⭐</span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-blue-500 bg-clip-text text-transparent mb-6">
            V. Quintos
          </h2>

          {/* Subtitle */}
          <div className="mb-8">
            <h3 className="text-xl md:text-2xl text-gray-300 mb-2">
              Information Technology Student
            </h3>
            <p className="text-gray-400">
              at St. Paul University Philippines
            </p>
            <p className="text-sm text-gray-500 mt-2">📍 Philippines</p>
          </div>

          {/* Bio */}
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            21 years of age, pursuing BSIT in St. Paul University Philippines. Friendly,
            cooperative, fast learning and hardworking
          </p>

          {/* Social Links */}
          <div className="flex flex-wrap gap-4 justify-center mb-12">
            <Button 
              variant="outline" 
              className="border-gray-600 text-gray-300 hover:bg-gray-800"
              asChild
            >
              <a href="#" className="flex items-center gap-2">
                <span>🔗</span> GitHub
              </a>
            </Button>
            <Button 
              variant="outline" 
              className="border-gray-600 text-gray-300 hover:bg-gray-800"
              asChild
            >
              <a href="#" className="flex items-center gap-2">
                <span>💼</span> LinkedIn
              </a>
            </Button>
            <Button 
              variant="outline" 
              className="border-gray-600 text-gray-300 hover:bg-gray-800"
              asChild
            >
              <a href="#" className="flex items-center gap-2">
                <span>✉️</span> Email
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* About Me */}
            <div className="border border-gray-700 rounded-lg p-8 bg-gray-900/50 backdrop-blur">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="text-2xl">❤️</span>
                <span>About Me</span>
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-white mb-3">Hobbies & Interests</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Playing guitar', 'Chess', 'Table tennis', 'Cycling'].map((hobby) => (
                      <span 
                        key={hobby}
                        className="px-3 py-1 bg-gray-800 border border-gray-700 rounded-full text-sm text-gray-300"
                      >
                        {hobby}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-white mb-2">Favorite Food</h3>
                  <p className="text-gray-400">Burger</p>
                </div>
              </div>
            </div>

            {/* Elevator Pitch */}
            <div className="border border-gray-700 rounded-lg p-8 bg-gray-900/50 backdrop-blur">
              <h2 className="text-2xl font-bold mb-6">Elevator Pitch</h2>
              <p className="text-gray-300 leading-relaxed">
                A friendly IT guy who is passionate about technology and eager to learn 
                and grow in the field. I'm always looking for new opportunities to develop 
                my skills and contribute to innovative projects.
              </p>
              
              <div className="mt-8 pt-8 border-t border-gray-700">
                <h3 className="font-semibold text-white mb-4">Core Skills</h3>
                <div className="space-y-2">
                  {[
                    'Full Stack Development',
                    'Problem Solving',
                    'Team Collaboration',
                    'Continuous Learning'
                  ].map((skill) => (
                    <div key={skill} className="flex items-center gap-2 text-gray-300">
                      <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Digital Twin AI Assistant Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto border-2 border-blue-500/30 rounded-lg p-8 bg-gradient-to-br from-blue-900/20 to-purple-900/20 backdrop-blur">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">🤖</span>
            <h2 className="text-2xl font-bold text-blue-400">Gamaliel's AI Assistant</h2>
          </div>
          <p className="text-gray-300 mb-4">
            Powered by Digital Twin Technology - RAG System with Groq LLM
          </p>
          <p className="text-gray-400 text-sm mb-6">
            Chat with an AI trained on my professional profile for interview prep and personal insights.
          </p>
          <Link href="/about">
            <Button className="bg-blue-600 hover:bg-blue-700">
              Chat with Digital Twin →
            </Button>
          </Link>
        </div>
      </div>

      {/* Experience Section Preview */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Recent Work</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Digital Twin MCP Server',
                description: 'AI-powered interview preparation system using RAG technology',
                tech: ['Next.js', 'TypeScript', 'Groq API', 'Vercel']
              },
              {
                title: 'Person Search Application',
                description: 'Full-stack web application for searching and managing user data',
                tech: ['React', 'Node.js', 'TypeScript', 'Tailwind CSS']
              },
              {
                title: 'RAG System Implementation',
                description: 'Vector database integration with semantic search capabilities',
                tech: ['Python', 'Upstash Vector', 'LLMs']
              },
              {
                title: 'MCP Protocol Integration',
                description: 'Model Context Protocol implementation for AI agent development',
                tech: ['JSON-RPC', 'TypeScript', 'AI Integration']
              }
            ].map((project, idx) => (
              <div 
                key={idx}
                className="border border-gray-700 rounded-lg p-6 bg-gray-900/50 hover:bg-gray-800/50 transition-colors"
              >
                <h3 className="font-bold text-lg mb-2 text-white">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span 
                      key={t}
                      className="px-2 py-1 text-xs bg-blue-900/30 border border-blue-700/50 rounded text-blue-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-blue-500/30 rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-4">Ready to Chat?</h2>
          <p className="text-gray-300 mb-6">
            Experience the Digital Twin AI - powered by advanced RAG technology for intelligent conversations about my background and expertise.
          </p>
          <Link href="/about">
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
              Start Interview Prep
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
