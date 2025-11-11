export default function Footer() {
  const currentYear = new Date().getFullYear()
  return (
    <footer className="border-t border-gray-800 bg-slate-900/50 backdrop-blur py-8 text-center text-sm text-gray-400">
      <div className="container mx-auto px-4">
        <p className="mb-4">
          Gamaliel Rei V. Quintos | Digital Twin Portfolio & AI Interview Prep
        </p>
        <p className="text-xs text-gray-500 mb-4">
          Powered by RAG Technology, Next.js, and Groq LLM
        </p>
        <div className="flex justify-center gap-6 mb-4">
          <a href="#" className="hover:text-white transition-colors">GitHub</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-white transition-colors">Email</a>
        </div>
        <p>&copy; {currentYear} Gamaliel Rei V. Quintos. All rights reserved.</p>
      </div>
    </footer>
  )
}

