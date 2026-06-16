export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
      <div className="container mx-auto px-4 text-center">
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight text-green-400">Auravive</span>
            <span className="text-xs text-gray-500 font-medium">|</span>
            <p className="text-xs text-gray-400">Taste the Goodness of Nature</p>
          </div>
          
          <p className="text-sm text-gray-500">
            © 2026 Auravive. All rights reserved. Made for wholesome wellness.
          </p>

          <div className="mt-2 flex items-center gap-3">
            <span className="text-xs text-gray-500">Connect with us:</span>
            <a
              href="https://www.instagram.com/auravive_official/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-green-400 hover:text-green-300 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              @auravive_official
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
