import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';
import logo from '../../assets/logo.png';
import logoWhite from '../../assets/footer-logo.png';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.scrollY > 80;
    }
    return false;
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);




  // On load (unscrolled), we want white text & white/gold logo because it sits on the dark hero.
  // After 80px scroll, we want light mode to show navy text & navy/gold logo on white bg.
  const textClass = isScrolled 
    ? 'text-navy hover:text-navy-light' 
    : 'text-white hover:text-gold';

  return (
    <header
      className={`sticky top-0 left-0 w-full z-50 transition-all duration-200 ease-in-out ${
        isScrolled
          ? 'bg-white  shadow-[0_1px_0_var(--border)]'
          : 'bg-navy'
      }`}
    >
      <nav aria-label="Global" className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8">
        {/* Logo */}
        <div className="flex lg:flex-1">
          <Link to="/" className="-m-1.5 p-1.5">
            <img
              src={isScrolled ? logo : logoWhite}
              alt="Five Loop Logo"
              className="h-20 w-auto transition-all duration-200"
            />
          </Link>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="flex lg:hidden items-center gap-4">
          {/* Dark Mode Toggle for Mobile */}
          

          <button
            type="button"
            command="show-modal"
            commandfor="mobile-menu"
            className={`-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 cursor-pointer ${
              isScrolled ? 'text-navy' : 'text-white'
            }`}
          >
            <span className="sr-only">Open main menu</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-6">
              <path d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Navigation Links */}
        <div className="hidden lg:flex lg:gap-x-12 items-center">
          <NavLink 
            to="/services" 
            className={({ isActive }) => 
              `text-sm/6 font-semibold transition-colors duration-200 ${
                isActive 
                  ? 'text-gold' 
                  : (isScrolled ? 'text-navy hover:text-navy-light' : 'text-white hover:text-gold')
              }`
            }
          >
            Services
          </NavLink>
          <NavLink 
            to="/case-studies" 
            className={({ isActive }) => 
              `text-sm/6 font-semibold transition-colors duration-200 ${
                isActive 
                  ? 'text-gold' 
                  : (isScrolled ? 'text-navy hover:text-navy-light' : 'text-white hover:text-gold')
              }`
            }
          >
            Case Studies
          </NavLink>
          <NavLink 
            to="/blogs" 
            className={({ isActive }) => 
              `text-sm/6 font-semibold transition-colors duration-200 ${
                isActive 
                  ? 'text-gold' 
                  : (isScrolled ? 'text-navy hover:text-navy-light' : 'text-white hover:text-gold')
              }`
            }
          >
            Blogs
          </NavLink>
          <NavLink 
            to="/about" 
            className={({ isActive }) => 
              `text-sm/6 font-semibold transition-colors duration-200 ${
                isActive 
                  ? 'text-gold' 
                  : (isScrolled ? 'text-navy hover:text-navy-light' : 'text-white hover:text-gold')
              }`
            }
          >
            About
          </NavLink>
          <NavLink 
            to="/contact" 
            className={({ isActive }) => 
              `text-sm/6 font-semibold transition-colors duration-200 ${
                isActive 
                  ? 'text-gold' 
                  : (isScrolled ? 'text-navy hover:text-navy-light' : 'text-white hover:text-gold')
              }`
            }
          >
            Contact us
          </NavLink>
        </div>

        {/* Dark Mode Toggle & Action Button */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-end items-center gap-6">
        

        <Link to="/contact" className={`border-2 ${isScrolled ? 'border-navy' : 'border-white'} rounded-full px-4 py-2 text-sm/6 font-semibold transition-colors duration-200 ${textClass}`}> 
       Start a Project <span aria-hidden="true">&rarr;</span>
      </Link> 
        
        </div>
      </nav>

      {/* Mobile Drawer (Dialog) */}
      <el-dialog>
        <dialog id="mobile-menu" className="backdrop:bg-transparent lg:hidden">
          <div tabIndex="0" className="fixed inset-0 focus:outline-none">
            <el-dialog-panel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10 dark:bg-gray-900 dark:sm:ring-gray-100/10">
              <div className="flex items-center justify-between">
                <Link to="/" className="-m-1.5 p-1.5">
                  <span className="sr-only">Five Loop</span>
                  <img
                    src={logo}
                    alt="Five Loop Logo"
                    className="h-10 w-auto transition-all duration-200 dark:hidden"
                  />
                  <img
                    src={logoWhite}
                    alt="Five Loop Logo"
                    className="h-10 w-auto transition-all duration-200 hidden dark:block"
                  />
                </Link>
                <button
                  type="button"
                  command="close"
                  commandfor="mobile-menu"
                  className="-m-2.5 rounded-md p-2.5 text-gray-700 dark:text-gray-400 cursor-pointer"
                >
                  <span className="sr-only">Close menu</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-6">
                    <path d="M6 18 18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>

              <div className="mt-6 flow-root">
                <div className="-my-6 divide-y divide-gray-500/10 dark:divide-white/10">
                  <div className="space-y-2 py-6">
                    <NavLink
                      to="/services"
                      className={({ isActive }) => 
                        `-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold ${
                          isActive 
                            ? 'text-gold' 
                            : 'text-gray-900 hover:bg-gray-50 dark:text-white dark:hover:bg-white/5'
                        }`
                      }
                    >
                      Services
                    </NavLink>
                    <NavLink
                      to="/case-studies"
                      className={({ isActive }) => 
                        `-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold ${
                          isActive 
                            ? 'text-gold' 
                            : 'text-gray-900 hover:bg-gray-50 dark:text-white dark:hover:bg-white/5'
                        }`
                      }
                    >
                      Case Studies
                    </NavLink>
                    <NavLink
                      to="/blogs"
                      className={({ isActive }) => 
                        `-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold ${
                          isActive 
                            ? 'text-gold' 
                            : 'text-gray-900 hover:bg-gray-50 dark:text-white dark:hover:bg-white/5'
                        }`
                      }
                    >
                      Blogs
                    </NavLink>
                    <NavLink
                      to="/about"
                      className={({ isActive }) => 
                        `-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold ${
                          isActive 
                            ? 'text-gold' 
                            : 'text-gray-900 hover:bg-gray-50 dark:text-white dark:hover:bg-white/5'
                        }`
                      }
                    >
                      About
                    </NavLink>
                    <NavLink
                      to="/contact"
                      className={({ isActive }) => 
                        `-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold ${
                          isActive 
                            ? 'text-gold' 
                            : 'text-gray-900 hover:bg-gray-50 dark:text-white dark:hover:bg-white/5'
                        }`
                      }
                    >
                      Contact us
                    </NavLink>
                  </div>
                  <div className="py-6">
                    <Link
                      to="/contact"
                      className="-mx-3 block rounded-lg px-3 py-2.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50 dark:text-white dark:hover:bg-white/5"
                    >
                      Start a Project
                    </Link>
                  </div>
                </div>
              </div>
            </el-dialog-panel>
          </div>
        </dialog>
      </el-dialog>
    </header>
  );
};

export default Header;