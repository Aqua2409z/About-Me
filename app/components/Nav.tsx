import MagneticButton from '../shared/MagneticButton';
import SectionLink from '../shared/section-link';

export default function Nav() {
  return (
    <nav className="nav">
      <SectionLink section="top" className="nav__brand">
        KHOA
        <span>STUDIO / 2026</span>
      </SectionLink>
      <ul className="nav__links">
        <li>
          <MagneticButton>
            <SectionLink section="work">Work</SectionLink>
          </MagneticButton>
        </li>
        <li>
          <MagneticButton>
            <SectionLink section="about">About</SectionLink>
          </MagneticButton>
        </li>
        <li>
          <MagneticButton>
            <SectionLink section="contact">Contact</SectionLink>
          </MagneticButton>
        </li>
      </ul>
    </nav>
  );
}
