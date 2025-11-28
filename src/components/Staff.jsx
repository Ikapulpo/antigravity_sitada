import React from 'react';
import './Staff.css';
import doctorPlaceholder from '../assets/doctor_placeholder.png';
import watanabe from '../assets/staff/watanabe.png';
import kato from '../assets/staff/kato.png';
import kitamura from '../assets/staff/kitamura.png';
import yamada from '../assets/staff/yamada.png';
import watabe from '../assets/staff/watabe.png';
import egawa from '../assets/staff/egawa.png';
import fujizuka from '../assets/staff/fujizuka.png';
import yakubo from '../assets/staff/yakubo.png';
import iizuka from '../assets/staff/iizuka.png';
import nurseS from '../assets/staff/nurse_s.png';

const Staff = () => {
    const staffMembers = [
        {
            role: 'Medical Clerks (事務)',
            members: [
                { name: '渡辺弘子', image: watanabe, message: '何でも話せる受付でありたいと思い、声を掛けさせていただいております。' },
                { name: '加藤寛子', image: kato, message: '受付＝クリニックの最初の顔として身の引き締まる思いで勤務しております。' },
                { name: '北村裕美', image: kitamura, message: '地域の皆様が健やかな生活を送れますようにお役に立てるようがんばります。' },
                { name: '山田由美子', image: yamada, message: 'いつも明るく患者様のお話に耳を向けていくことができるよう日々の仕事に邁進していきたいと思います。' }
            ]
        },
        {
            role: 'Nurses (看護師)',
            members: [
                { name: '五十嵐幸江', image: nurseS, message: '帰りの玄関で靴を履きながら、ほんの少しでも気持ちが楽になって頂けるようなそんなクリニックでありたいと思ってます。' },
                { name: '渡部加代', image: watabe, message: '安心して治療が受けられるように、心配なことは少しでも軽くしてお帰りいただけるようにお声掛けしたいと思います。' },
                { name: '河崎悠希', image: nurseS, message: '地域で生活する患者様とそのご家族に寄り添った看護を提供できるよう頑張っていきたいと思っています。' },
                { name: '江川葉子', image: egawa, message: '患者様、ご家族様の想いを大切にしながら、住み慣れたご自宅で安心して過ごせるお手伝いをさせていただきたいと思っています。' }
            ]
        },
        {
            role: 'Medical Assistant (医師補助)',
            members: [
                { name: '藤塚百合子', image: fujizuka, message: '院長と看護師、院長と事務、看護師と事務等あらゆる方向の橋渡し役として頑張っていきたいと思います。' }
            ]
        },
        {
            role: 'Pharmacist (薬剤師)',
            members: [
                { name: '弥久保真樹子', image: yakubo, message: '薬だけでなく、サプリメントや健康食品も薬剤師の専門分野です。些細なことでも構いませんので、お声掛けください。' }
            ]
        },
        {
            role: 'Counselor (相談員)',
            members: [
                { name: '飯塚行幸', image: iizuka, message: '痛みや苦痛で来院される患者様に少しでも笑顔になっていただけるようお声をかけさせていただきたいと思います。' }
            ]
        }
    ];

    return (
        <section id="staff" className="staff">
            <div className="container">
                <h2>スタッフ紹介</h2>

                <div className="director-section">
                    <div className="staff-card director">
                        <div className="staff-image-container">
                            <img src={doctorPlaceholder} alt="院長" className="staff-image" />
                        </div>
                        <div className="staff-info">
                            <h3>院長</h3>
                            <p className="staff-message">
                                当クリニックでは、患者様一人ひとりに寄り添った診療を心がけています。<br />
                                地域の皆様の健康を守るため、スタッフ一同尽力してまいります。<br />
                                何かご不安なことがあれば、お気軽にご相談ください。
                            </p>
                        </div>
                    </div>
                </div>

                <div className="staff-list">
                    {staffMembers.map((group, index) => (
                        <div key={index} className="staff-group">
                            <h3 className="group-role">{group.role}</h3>
                            <div className="staff-grid">
                                {group.members.map((member, mIndex) => (
                                    <div key={mIndex} className="staff-card">
                                        <div className="staff-image-container">
                                            <img src={member.image} alt={member.name} className="staff-image" />
                                        </div>
                                        <div className="staff-info">
                                            <h3>{member.name}</h3>
                                            <p className="staff-message">{member.message}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Staff;
