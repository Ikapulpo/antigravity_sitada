import React from 'react';
import '../styles/access.css';

const Access = () => {
    return (
        <section id="access" className="section access-section">
            <div className="container">
                <div className="section-header text-center">
                    <h2 className="section-title">アクセス</h2>
                    <span className="section-subtitle">Access</span>
                </div>

                <div className="access-content">
                    <div className="access-info">
                        <h3>三条しただ郷クリニック</h3>
                        <p className="address">
                            〒955-0151<br />
                            三条市荻堀1182-1 下田保健センター内
                        </p>
                        <p className="phone">TEL: 0256-46-8717</p>

                        <div className="hours-table">
                            <table>
                                <thead>
                                    <tr>
                                        <th>診療時間</th>
                                        <th>月</th>
                                        <th>火</th>
                                        <th>水</th>
                                        <th>木</th>
                                        <th>金</th>
                                        <th>土</th>
                                        <th>日</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>8:30-12:00</td>
                                        <td>●</td>
                                        <td>●</td>
                                        <td>●</td>
                                        <td>●</td>
                                        <td>-</td>
                                        <td>▲</td>
                                        <td>-</td>
                                    </tr>
                                    <tr>
                                        <td>14:00-17:00</td>
                                        <td>●</td>
                                        <td>●</td>
                                        <td>●</td>
                                        <td>●</td>
                                        <td>-</td>
                                        <td>-</td>
                                        <td>-</td>
                                    </tr>
                                </tbody>
                            </table>
                            <p className="note">▲：月一回土曜日（午前のみ）<br />休診日：金・土・日・祝日・年末年始・8月夏期休診</p>
                        </div>

                        <div className="directions">
                            <h4>お車でお越しの方</h4>
                            <p>
                                三条市方面から289号線で荻堀方面へ。<br />
                                「漢学の里」の案内が見えたら、その下方の「三条しただ郷クリニック」の案内に従って右折してください。
                            </p>
                        </div>
                    </div>

                    <div className="access-map">
                        <iframe
                            src="https://maps.google.com/maps?q=%E4%B8%89%E6%9D%A1%E3%81%97%E3%81%9F%E3%81%A0%E9%83%B7%E3%82%AF%E3%83%AA%E3%83%8B%E3%83%83%E3%82%AF&hl=ja&z=16&output=embed"
                            width="100%"
                            height="450"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            title="Clinic Map"
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Access;
