import React from 'react';
import '../styles/about.css';

const About = () => {
    return (
        <section id="about" className="section about-section">
            <div className="container">
                <div className="section-header text-center">
                    <h2 className="section-title">院長から</h2>
                    <span className="section-subtitle">Director's Message</span>
                </div>

                <div className="about-content">
                    <div className="about-text">
                        <h3>Welcome to Sitadago Clinic</h3>
                        <p>
                            三条しただ郷クリニック郷院長の池上敬一です。<br />
                            2019年7月1日に無医地区となっていた下田地区・荻堀に開院した内科・外科のクリニックです。
                        </p>
                        <p>
                            当クリニックは、臓器別診療ではなく<strong>「全人的かつ家庭的な診療」</strong>を行っています。
                        </p>

                        <div className="philosophy-grid">
                            <div className="philosophy-card">
                                <h4>全人的診療</h4>
                                <p>
                                    頭が痛い、お腹が痛い、熱がある...すべての症状を一括して診療します。
                                    専門診療が必要な場合は、連携医療機関へスムーズに紹介いたします。
                                </p>
                            </div>
                            <div className="philosophy-card">
                                <h4>家庭的診療</h4>
                                <p>
                                    子供からお年寄りまで、家族全員の健康をサポートします。
                                    ご家族の都合に合わせた診療プランを一緒に考えます。
                                </p>
                            </div>
                        </div>

                        <p>
                            困ったとき、困る以前の相談、いくつもの診療科にかかっている、どこを受診したら良いのかわからない...
                            こんなときはいつでも郷クリをご利用ください。
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
