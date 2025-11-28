import React from 'react';
import '../styles/footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-logo">
                        <h3>Sitadago Clinic</h3>
                        <p>三条しただ郷クリニック</p>
                    </div>

                    <div className="footer-links">
                        <h4>クイックリンク</h4>
                        <ul>
                            <li><a href="#home">ホーム</a></li>
                            <li><a href="#about">当院について</a></li>
                            <li><a href="#services">診療案内</a></li>
                            <li><a href="#staff">スタッフ紹介</a></li>
                            <li><a href="#access">アクセス</a></li>
                        </ul>
                    </div>

                    <div className="footer-contact">
                        <h4>お問い合わせ</h4>
                        <p>〒955-0151</p>
                        <p>三条市荻堀1182-1</p>
                        <p>下田保健センター内</p>
                        <p className="footer-phone">0256-46-8717</p>
                    </div>
                </div>

                <div className="footer-bottom text-center">
                    <p>&copy; {new Date().getFullYear()} Sitadago Clinic. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
