import { Link, NavLink } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Bars3Icon, XMarkIcon, UserCircleIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation, initReactI18next } from 'react-i18next';
import i18n from 'i18next';

// Initialize i18n


// Flag image URLs (using high-quality SVG flags from countryflags.io)
const FLAGS = {
  en: 'https://flagcdn.com/w320/us.png',
  fr: 'https://flagcdn.com/w320/fr.png',
  ar: 'https://flagcdn.com/w320/ma.png' // Using Morocco flag for Arabic
};

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Check authentication status
    const authData = JSON.parse(localStorage.getItem('auth'));
    if (authData?.isAuthenticated && authData?.token) {
      setIsLoggedIn(true);
      setUserData(authData.user);
    }

    // Handle scroll effect
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setLanguageMenuOpen(false);
  };

  const navigation = [
    { name: t('home'), href: '/' },
    { name: t('services'), href: '/services' },
    { name: t('providers'), href: '/providers' },
    { name: t('about'), href: '/about' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('auth');
    setIsLoggedIn(false);
    setUserData(null);
    window.location.href = '/login';
  };

  const dropdownVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 }
  };

  const languageOptions = [
    { code: 'en', name: 'English', flag: FLAGS.en },
    { code: 'fr', name: 'Français', flag: FLAGS.fr },
    { code: 'ar', name: 'العربية', flag: FLAGS.ar }
  ];

  return (
<>
    <header className={` fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-white/90 backdrop-blur-sm'}`}>
      <nav className="mx-auto max-w-7xl px-6 bg-white">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
              DariServices
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  `relative px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-blue-600' : 'text-gray-600 hover:text-blue-500'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.name}
                    {isActive && (
                      <motion.span 
                        layoutId="navUnderline"
                        className="absolute left-0 bottom-0 w-full h-0.5 bg-blue-500"
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Right side controls */}
          <div className="hidden lg:flex items-center space-x-6 ">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setLanguageMenuOpen(!languageMenuOpen)}
                className="flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium text-white bg-none hover:bg-gray-100 transition-colors"
              >
                <img 
                  src={FLAGS[i18n.language] || FLAGS.en} 
                  alt="Current language" 
                  className="h-4 w-6 object-cover rounded-sm"
                />
                <span className="text-xs font-medium uppercase">{i18n.language}</span>
                <ChevronDownIcon className={`h-3 w-3 text-gray-500 transition-transform ${languageMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {languageMenuOpen && (
                  <motion.div
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    variants={dropdownVariants}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-2 w-40 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-red-500 ring-opacity-5 focus:outline-none z-50"
                    onMouseLeave={() => setLanguageMenuOpen(false)}
                  >
                    <div className="py-1">
                      {languageOptions.map((option) => (
                        <button
                          key={option.code}
                          onClick={() => changeLanguage(option.code)}
                          className={`flex items-center w-full bg-white px-4 py-2 text-sm text-left ${
                            i18n.language === option.code 
                              ? 'bg-blue-50 text-blue-600' 
                              : 'text-gray-700 hover:bg-blue-200'
                          }`}
                        >
                          <img 
                            src={option.flag} 
                            alt={option.name} 
                            className="h-4 w-6 mr-3 object-cover rounded-sm"
                          />
                          <span>{option.name}</span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Account Controls */}
            {isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setAccountMenuOpen(!accountMenuOpen)}
                  className="flex items-center bg-gradient-to-r from-blue-400 to-blue-600 space-x-1 rounded-full px-3 py-2 text-sm font-medium transition-colors hover:bg-gray-100"
                >
                  <UserCircleIcon className="h-6 w-6 text-gray-200" />
                  <span className="text-white">{userData?.name || t('account')}</span>
                  <ChevronDownIcon className={`h-4 w-4 text-white transition-transform ${accountMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {accountMenuOpen && (
                    <motion.div
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      variants={dropdownVariants}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-2 w-56 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-50"
                      onClick={() => setAccountMenuOpen(false)}
                    >
                      <div className="px-4 py-3">
                       
                        <p className="truncate text-sm text-gray-500">{userData?.email}</p>
                      </div>
                      <div className="py-1">
                        <Link
                          to="/client/dashboard"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                        >
                          {t('dashboard')}
                        </Link>
                        <Link
                          to="/client/profile"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                        >
                          {t('profileSettings')}
                        </Link>
                      </div>
                      <div className="py-1">
                        <button
                          onClick={handleLogout}
                          className="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                        >
                          {t('signOut')}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex space-x-3">
                <Link
                  to="/login"
                  className="rounded-md px-4 py-2 text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors"
                >
                  {t('login')}
                </Link>
                <Link
                  to="/register"
                  className="rounded-md bg-gradient-to-r from-blue-600 to-blue-500 px-4 py-2 text-sm font-medium text-white shadow-sm hover:from-blue-700 hover:to-blue-600 transition-all"
                >
                  {t('getStarted')}
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="sr-only">{t('openMenu')}</span>
              {mobileMenuOpen ? (
                <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden"
          >
            <div className="space-y-1 px-6 pb-3 pt-2">
              {navigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) =>
                    `block rounded-md px-3 py-2 text-base font-medium ${
                      isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </NavLink>
              ))}
            </div>
            
            {/* Language selector for mobile */}
            <div className="border-t border-gray-200 px-6 py-3">
              <h3 className="text-sm font-medium text-gray-500 mb-2">{t('language')}</h3>
              <div className="grid grid-cols-3 gap-2">
                {languageOptions.map((option) => (
                  <button
                    key={option.code}
                    onClick={() => {
                      changeLanguage(option.code);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center justify-center p-2 rounded-md ${
                      i18n.language === option.code 
                        ? 'bg-blue-50 text-blue-600' 
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <img 
                      src={option.flag} 
                      alt={option.name} 
                      className="h-4 w-6 mr-2 object-cover rounded-sm"
                    />
                    <span className="text-xs">{option.code.toUpperCase()}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-200 px-6 py-4">
              {isLoggedIn ? (
                <>
                  <div className="flex items-center space-x-3">
                    <UserCircleIcon className="h-8 w-8 text-gray-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{userData?.name}</p>
                      <p className="text-sm text-gray-500">{userData?.email}</p>
                    </div>
                  </div>
                  <div className="mt-3 space-y-2">
                    <Link
                      to="/dashboard"
                      className="block rounded-md px-3 py-2 text-base font-medium text-gray-600 hover:bg-gray-50"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {t('dashboard')}
                    </Link>
                    <Link
                      to="/profile"
                      className="block rounded-md px-3 py-2 text-base font-medium text-gray-600 hover:bg-gray-50"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {t('profile')}
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="block w-full rounded-md px-3 py-2 text-left text-base font-medium text-gray-600 hover:bg-gray-50"
                    >
                      {t('signOut')}
                    </button>
                  </div>
                </>
              ) : (
                <div className="space-y-3">
                  <Link
                    to="/login"
                    className="block w-full rounded-md bg-gray-100 px-3 py-2 text-center text-base font-medium text-gray-900 hover:bg-gray-200"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {t('login')}
                  </Link>
                  <Link
                    to="/register"
                    className="block w-full rounded-md bg-blue-600 px-3 py-2 text-center text-base font-medium text-white shadow-sm hover:bg-blue-700"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {t('getStarted')}
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
    <div className="h-20"></div> 
</>
  );
}