import { Link, useLocation } from 'react-router-dom';
import { DocumentDuplicateIcon, PhotoIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';

const Layout = ({ children }) => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-lg">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Link to="/" className="flex items-center py-4 group">
                <div className="flex items-center justify-center w-10 h-10 bg-blue-600 rounded-lg shadow-md group-hover:bg-blue-700 transition-colors duration-200">
                  <DocumentDuplicateIcon className="w-6 h-6 text-white" />
                </div>
                <div className="ml-3">
                  <span className="font-bold text-xl text-gray-800">PDF Tools</span>
                  <span className="text-sm text-gray-500 hidden sm:inline-block ml-2">Convert & Merge PDFs</span>
                </div>
              </Link>
            </div>
            
            <div className="flex items-center">
              {/* Desktop Navigation */}
              <div className="hidden sm:flex items-center space-x-6">
                <Link
                  to="/"
                  className={`flex items-center ${
                    location.pathname === '/'
                      ? 'text-blue-600'
                      : 'text-gray-600 hover:text-blue-600'
                  } transition-colors duration-200`}
                >
                  <DocumentDuplicateIcon className="w-5 h-5 mr-1" />
                  <span>Merge PDFs</span>
                </Link>
                
                <Link
                  to="/convert"
                  className={`flex items-center ${
                    location.pathname === '/convert'
                      ? 'text-blue-600'
                      : 'text-gray-600 hover:text-blue-600'
                  } transition-colors duration-200`}
                >
                  <PhotoIcon className="w-5 h-5 mr-1" />
                  <span>Image to PDF</span>
                </Link>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="sm:hidden p-2 rounded-md text-gray-600 hover:text-blue-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {isOpen ? (
                  <XMarkIcon className="h-6 w-6" />
                ) : (
                  <Bars3Icon className="h-6 w-6" />
                )}
              </button>

              {/* Mobile Navigation */}
              {isOpen && (
                <div className="absolute top-16 left-0 right-0 bg-white border-b border-gray-200 sm:hidden">
                  <div className="px-4 py-2 space-y-2">
                    <Link
                      to="/"
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center p-2 rounded-md ${
                        location.pathname === '/'
                          ? 'text-blue-600 bg-blue-50'
                          : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                      } transition-colors duration-200`}
                    >
                      <DocumentDuplicateIcon className="w-5 h-5 mr-2" />
                      <span>Merge PDFs</span>
                    </Link>
                    
                    <Link
                      to="/convert"
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center p-2 rounded-md ${
                        location.pathname === '/convert'
                          ? 'text-blue-600 bg-blue-50'
                          : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                      } transition-colors duration-200`}
                    >
                      <PhotoIcon className="w-5 h-5 mr-2" />
                      <span>Image to PDF</span>
                    </Link>
                  </div>
                </div>
              )}
              
              <div className="flex sm:ml-6">
                <a
                  href="https://github.com/Maity54321/AppWithCopilot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-gray-600 hover:text-gray-900 transition-colors duration-200"
                >
                  <svg className="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.48 0-.237-.009-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.907-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.89 1.527 2.334 1.085 2.902.83.091-.645.35-1.085.636-1.334-2.22-.252-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.748-1.025 2.748-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.308.678.916.678 1.846 0 1.334-.012 2.41-.012 2.737 0 .267.18.577.688.48C19.138 20.168 22 16.42 22 12c0-5.523-4.477-10-10-10z" />
                  </svg>
                  <span className="hidden sm:inline">GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8">{children}</main>
    </div>
  );
};

export default Layout;
