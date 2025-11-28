import React, { useState, useEffect } from 'react';
import '../styles/header.css';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const navLinks = [
        { name: 'ホーム', href: '#home' },
        { name: '当院について', href: '#about' }, // 院長から
        { name: '診療案内', href: '#services' }, // 診療について
        { name: 'スタッフ紹介', href: '#staff' }, // スタッフ紹介
        { name: 'アクセス', href: '#access' }, // アクセス
        { name: '訪問リハビリ', href: '#rehab' }, // 訪問リハビリ
    ];

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container header-container">
                <div className="logo">
                    <a href="#home">
                        <span className="logo-text">Sitadago Clinic</span>
                        <span className="logo-sub">三条しただ郷クリニック</span>
                    </a>
                </div>

                <nav className={`nav ${isMobileMenuOpen ? 'open' : ''}`}>
                    <ul className="nav-list">
                        {navLinks.map((link) => (
                            <li key={link.name} className="nav-item">
                                <a
                                    href={link.href}
                                    className="nav-link"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <button
                    className="mobile-menu-toggle"
                    onClick={toggleMobileMenu}
                    aria-label="Toggle menu"
                >
                    <span className="hamburger"></span>
                </button>
            </div>
        </header>
    );
};

export default Header;
