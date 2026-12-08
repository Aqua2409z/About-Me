import MagneticButton from '../shared/MagneticButton';
import SectionLink from '../shared/section-link';

export default function Hero() {
  return (
    <section className="hero3d" id="top">
      <div className="hero3d__content">
        <div className="motion__pill">UI · UX · Design Student</div>
        <h1 className="motion__title">
          <span className="line">ANH </span>
          <span className="line">KHOA</span>
        </h1>
        <p className="hero3d__sub">
          Sinh viên năm 3 thiết kế <b>UI/UX</b> &amp; <b>brand identity</b>, sống ở TP.HCM.
        </p>
        <div className="hero3d__cta">
          <MagneticButton>
            <SectionLink section="work" className="btn btn--primary">
              Xem dự án <span aria-hidden="true">↓</span>
            </SectionLink>
          </MagneticButton>
          <MagneticButton>
            <SectionLink section="contact" className="btn btn--ghost">
              Liên hệ
            </SectionLink>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
