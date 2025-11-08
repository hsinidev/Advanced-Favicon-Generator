
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900/50 border-t border-gray-800 mt-12">
      <div className="container mx-auto px-4 py-6 text-center text-gray-400">
        <p className="mb-2">
          Powered by <a href="https://github.com/hsinidev" target="_blank" rel="noopener noreferrer" className="font-bold" style={{ color: '#FFD700' }}>HSINI MOHAMED</a>
        </p>
        <p className="text-sm">
          <a href="https://doodax.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">doodax.com</a>
          <span className="mx-2">&bull;</span>
          <a href="mailto:hsini.web@gmail.com" className="hover:text-white transition-colors">hsini.web@gmail.com</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
