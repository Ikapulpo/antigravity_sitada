import React from 'react';
import '../styles/services.css';

const Services = () => {
    const services = [
        {
            title: 'General Outpatient',
            jpTitle: '内科・外科（総合診療）',
            description: '何科にかかればいいのか分からない、複数の病気がある...そんな時はまずご相談ください。内科・外科問わず、幅広く対応いたします。',
            icon: '🏥'
        },
        {
            title: 'Fever & Infection',
            jpTitle: '発熱外来・感染症対策',
            description: '発熱や感染症の疑いがある方は、空間的・時間的に分離して診療を行います。来院前に必ずお電話(0256-46-8717)ください。',
            icon: '🌡️'
        },
        {
            title: 'Vaccinations & Checkups',
            jpTitle: '健診・検査と予防接種',
            description: '特定健康診査、肺炎球菌ワクチン、インフルエンザワクチンなど。予防医療にも力を入れています。',
            icon: '💉'
        },
        {
            title: 'Home Care Support',
            jpTitle: '在宅医療・往診',
            description: '通院が困難な方のために、訪問診療や往診を行っています。住み慣れた地域で安心して暮らせるようサポートします。',
            icon: '🏠'
        }
    ];

    return (
        <section id="services" className="section services-section">
            <div className="container">
                <div className="section-header text-center">
                    <h2 className="section-title">診療案内</h2>
                    <span className="section-subtitle">Our Services</span>
                </div>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <div key={index} className="service-card">
                            <div className="service-icon">{service.icon}</div>
                            <h3 className="service-title">{service.title}</h3>
                            <h4 className="service-jp-title">{service.jpTitle}</h4>
                            <p className="service-desc">{service.description}</p>
                        </div>
                    ))}
                </div>

                <div className="fees-section">
                    <h3 className="text-center">Document Fees (文書料等)</h3>
                    <div className="fees-grid">
                        <div className="fee-item">
                            <span>診断書（簡易記入）</span>
                            <span>¥1,600</span>
                        </div>
                        <div className="fee-item">
                            <span>診断書（用紙持参なし）</span>
                            <span>¥3,300</span>
                        </div>
                        <div className="fee-item">
                            <span>診断書（生命保険等）</span>
                            <span>¥6,000</span>
                        </div>
                        <div className="fee-item">
                            <span>通院証明書</span>
                            <span>¥3,800</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
