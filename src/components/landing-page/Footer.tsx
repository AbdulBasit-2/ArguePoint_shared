import { Link } from "react-router"

export function Footer() {
  return (
    <footer className="py-12 px-4 bg-slate-900 dark:bg-slate-950 border-t border-slate-800">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h1 className="text-white mb-4">
              <span className="text-blue-400">Argue</span>Point
            </h1>
            <p className="text-slate-400">
              Master the art of persuasive debate with AI-powered feedback.
            </p>
          </div>

          <div>
            <h4 className="text-white mb-4">Platform</h4>
            <div className="space-y-2">
              <Link to="#" className="block text-slate-400 hover:text-blue-400 transition-colors">Features</Link>
              <Link to="#" className="block text-slate-400 hover:text-blue-400 transition-colors">How It Works</Link>
              <Link to="#" className="block text-slate-400 hover:text-blue-400 transition-colors">Pricing</Link>
            </div>
          </div>

          <div>
            <h4 className="text-white mb-4">Resources</h4>
            <div className="space-y-2">
              <Link to="#" className="block text-slate-400 hover:text-blue-400 transition-colors">Blog</Link>
              <Link to="#" className="block text-slate-400 hover:text-blue-400 transition-colors">Help Center</Link>
              <Link to="#" className="block text-slate-400 hover:text-blue-400 transition-colors">Community</Link>
            </div>
          </div>

          <div>
            <h4 className="text-white mb-4">Legal</h4>
            <div className="space-y-2">
              <Link to="#" className="block text-slate-400 hover:text-blue-400 transition-colors">Privacy Policy</Link>
              <Link to="#" className="block text-slate-400 hover:text-blue-400 transition-colors">Terms of Service</Link>
              <Link to="#" className="block text-slate-400 hover:text-blue-400 transition-colors">Cookie Policy</Link>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-slate-400">
          <p>&copy; 2025 ArguePoint. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}