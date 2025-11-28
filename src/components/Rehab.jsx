import React from 'react';
import '../styles/rehab.css';

const Rehab = () => {
    return (
        <section id="rehab" className="section rehab-section">
            <div className="container">
                <div className="section-header text-center">
                    <h2 className="section-title">ウェルビー訪問リハビリステーション</h2>
                    <span className="section-subtitle">Visiting Rehabilitation</span>
                </div>

                <div className="rehab-content">
                    <div className="rehab-card">
                        <h3>What is Visiting Rehab?</h3>
                        <p>
                            理学療法士等が、実際の生活の場に訪問して行うリハビリテーションです。<br />
                            ご本人とご家族が、ご自宅での日常生活を安心して円滑に行えるように支援いたします。
                        </p>
                        <ul className="rehab-features">
                            <li>✅ 自宅での生活動作の練習</li>
                            <li>✅ 趣味や生きがいのある生活の支援</li>
                            <li>✅ 家族への介助方法の指導</li>
                        </ul>
                    </div>

                    <div className="rehab-manager">
                        <div className="manager-info">
                            <h4>管理者挨拶</h4>
                            <p className="manager-name">管理者兼理学療法士 長井達也</p>
                            <p className="manager-message">
                                「いつまでも外仕事ができるように支援します」<br />
                                リハビリというしんどいイメージを抱かれがちですが、私とリハビリして頂ければ笑顔で楽しく運動や体操も出来ると思います。
                                当たり前の生活を当たり前に行えるよう支援していく事が私の役割です。
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Rehab;
