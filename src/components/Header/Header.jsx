import React, { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom';

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`sticky top-0 z-50 transition-all duration-300 ${
            scrolled ? 'bg-white/95 backdrop-blur-lg shadow-lg' : 'bg-white'
        }`}>
            <nav className="border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16 sm:h-20">
                        {/* Logo */}
                        <Link to="/" className="flex items-center space-x-2 group">
                            <div className="w-10 h-10 bg-gradient-to-br from-orange-600 to-orange-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                                <span className="text-white font-bold text-xl">L</span>
                            </div>
                            <span className="text-xl font-bold text-gray-900">Logo</span>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center space-x-1">
                            <NavLink
                                to="/"
                                className={({isActive}) =>
                                    `px-4 py-2 rounded-lg font-medium transition-all ${
                                        isActive 
                                            ? 'text-orange-600 bg-orange-50' 
                                            : 'text-gray-700 hover:text-orange-600 hover:bg-gray-50'
                                    }`
                                }
                            >
                                Home
                            </NavLink>
                            <NavLink
                                to="/about"
                                className={({isActive}) =>
                                    `px-4 py-2 rounded-lg font-medium transition-all ${
                                        isActive 
                                            ? 'text-orange-600 bg-orange-50' 
                                            : 'text-gray-700 hover:text-orange-600 hover:bg-gray-50'
                                    }`
                                }
                            >
                                About
                            </NavLink>
                            <NavLink
                                to="/features"
                                className={({isActive}) =>
                                    `px-4 py-2 rounded-lg font-medium transition-all ${
                                        isActive 
                                            ? 'text-orange-600 bg-orange-50' 
                                            : 'text-gray-700 hover:text-orange-600 hover:bg-gray-50'
                                    }`
                                }
                            >
                                Features
                            </NavLink>
                            <NavLink
                                to="/contact"
                                className={({isActive}) =>
                                    `px-4 py-2 rounded-lg font-medium transition-all ${
                                        isActive 
                                            ? 'text-orange-600 bg-orange-50' 
                                            : 'text-gray-700 hover:text-orange-600 hover:bg-gray-50'
                                    }`
                                }
                            >
                                Contact
                            </NavLink>
                            <NavLink
                                to="/contact"
                                className={({isActive}) =>
                                    `px-4 py-2 rounded-lg font-medium transition-all ${
                                        isActive 
                                            ? 'text-orange-600 bg-orange-50' 
                                            : 'text-gray-700 hover:text-orange-600 hover:bg-gray-50'
                                    }`
                                }
                            >
                                Github
                            </NavLink>
                        </div>

                        {/* Desktop CTA Buttons */}
                        <div className="hidden lg:flex items-center space-x-4">
                            <Link
                                to="#"
                                className="px-4 py-2 text-gray-700 font-medium hover:text-orange-600 transition-colors"
                            >
                                Log in
                            </Link>
                            <Link
                                to="#"
                                className="px-6 py-2.5 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-semibold rounded-lg hover:from-orange-700 hover:to-orange-600 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
                            >
                                Get Started
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
                        >
                            {!mobileMenuOpen ? (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            ) : (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            )}
                        </button>
                    </div>

                    {/* Mobile Menu */}
                    {mobileMenuOpen && (
                        <div className="lg:hidden py-4 border-t border-gray-100 animate-fadeIn">
                            <div className="flex flex-col space-y-2">
                                <NavLink
                                    to="/"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={({isActive}) =>
                                        `px-4 py-3 rounded-lg font-medium transition-all ${
                                            isActive 
                                                ? 'text-orange-600 bg-orange-50' 
                                                : 'text-gray-700 hover:bg-gray-50'
                                        }`
                                    }
                                >
                                    Home
                                </NavLink>
                                <NavLink
                                    to="/about"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={({isActive}) =>
                                        `px-4 py-3 rounded-lg font-medium transition-all ${
                                            isActive 
                                                ? 'text-orange-600 bg-orange-50' 
                                                : 'text-gray-700 hover:bg-gray-50'
                                        }`
                                    }
                                >
                                    About
                                </NavLink>
                                <NavLink
                                    to="/features"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={({isActive}) =>
                                        `px-4 py-3 rounded-lg font-medium transition-all ${
                                            isActive 
                                                ? 'text-orange-600 bg-orange-50' 
                                                : 'text-gray-700 hover:bg-gray-50'
                                        }`
                                    }
                                >
                                    Features
                                </NavLink>
                                <NavLink
                                    to="/contact"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={({isActive}) =>
                                        `px-4 py-3 rounded-lg font-medium transition-all ${
                                            isActive 
                                                ? 'text-orange-600 bg-orange-50' 
                                                : 'text-gray-700 hover:bg-gray-50'
                                        }`
                                    }
                                >
                                    Contact
                                </NavLink>
                               <NavLink
    to="/github"
    onClick={() => setMobileMenuOpen(false)}
    className={({isActive}) =>
        `px-4 py-3 rounded-lg font-medium transition-all ${
            isActive 
                ? 'text-orange-600 bg-orange-50' 
                : 'text-gray-700 hover:bg-gray-50'
        }`
    }
>
    GitHub
</NavLink>
                                <div className="pt-4 space-y-2">
                                    <Link
                                        to="#"
                                        className="block px-4 py-3 text-center font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-all"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        to="#"
                                        className="block px-4 py-3 text-center font-semibold text-white bg-gradient-to-r from-orange-600 to-orange-500 rounded-lg hover:from-orange-700 hover:to-orange-600 shadow-lg transition-all"
                                    >
                                        Get Started
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </nav>
        </header>
    );
}