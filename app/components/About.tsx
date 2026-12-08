'use client';
import { useRef } from 'react';
import { useScrollAnimation, type ScrollAnimation } from '../shared/useScrollAnimation';

const animateIntro: ScrollAnimation<HTMLHeadingElement> = (el, { gsap }) => {
  gsap.from(el, {
    y: 20, duration: 0.8, ease: 'expo.out',
    scrollTrigger: { trigger: el, start: 'top 85%' },
  });
};

export default function About() {
  const statementRef = useRef<HTMLHeadingElement>(null);
  useScrollAnimation(statementRef, animateIntro);

  return (
    <section className="section intro" id="about">
      <div className="eyebrow">Introduction · 02</div>

      <h2 className="intro__statement" ref={statementRef}>
        Sinh viên <span className="em">năm 3</span> ngành thiết kế — làm việc với con chữ, hệ thống, và những ý tưởng chưa hoàn chỉnh.
      </h2>

      <div className="intro__grid">
        <div className="intro__label">
          Practice<br />
          Est. 2024<br />
          Student / Freelance<br />
          HCMC, Vietnam
        </div>
        <div className="intro__body">
          <p>Mình là <em>Anh Khoa</em>, sinh viên năm 3 ngành Thiết kế Đồ họa / UI-UX. Mình đang khám phá giao điểm giữa <em>brand identity</em>, giao diện số và typography — tìm cách làm thiết kế vừa có hệ thống chặt chẽ vừa giữ được cảm xúc.</p>
          <p>Gần nhất mình phụ trách UI cho <em>AI Study Hub</em> (MindSpace) — nền tảng học tập cho sinh viên tích hợp quản lý tài liệu, trợ lý AI, quiz &amp; flashcard, cùng SWP TEAM 4. Ngoài ra mình nhận các brief freelance nhỏ (brand identity, poster, UI mockup) và đang tìm cơ hội <em>thực tập</em> tại các studio thiết kế hoặc đội product design.</p>
          <p>Ngoài giờ học mình đọc sách về typography, chơi với Figma, và viết blog nhỏ về design process.</p>
        </div>
      </div>
    </section>
  );
}
