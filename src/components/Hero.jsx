import React from 'react';
import '../styles/hero.css';
import heroBg from '../assets/hero-bg.png';

const Hero = () => {
    return (
        <section id="home" className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
            <div className="hero-overlay"></div>
            <div className="container hero-content">
                <h1 className="hero-title">
                    <span className="hero-subtitle">地域とともに</span>
                    三条しただ郷クリニック
                </h1>
                <p className="hero-text">
                    自然豊かな下田で、<br />
                    心温まる全人的医療を。
                </p>
                <div className="hero-actions">
                    <a href="#access" className="btn btn-primary">アクセス</a>
                    <a href="#services" className="btn btn-outline">診療案内</a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
