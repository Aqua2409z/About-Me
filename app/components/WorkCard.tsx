'use client';
import Image from 'next/image';
import { useCursor } from './Cursor';

export type Project = {
  n: string;
  tag: string;
  title: string;
  year: string;
  /** SVG inline visual (left mock projects) */
  visual?: React.ReactNode;
  /** Image-based visual: path under /public (e.g. "/projects/ai-study-hub.webp") */
  image?: { src: string; alt: string };
  /** Optional link */
  link?: string;
};

export default function WorkCard({ project }: { project: Project }) {
  const cursor = useCursor();
  const content = (
    <>
      <div className="work__visual">
        <span className="work__visual-tag">{project.n} · {project.tag}</span>
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(max-width: 900px) 92vw, (max-width: 1139px) 72vw, 820px"
            style={{ objectFit: 'cover' }}
          />
        ) : project.visual}
        <div className="work__visual-overlay" />
      </div>
      <div className="work__meta">
        <h3>{project.title}</h3>
        <span className="year">{project.year}</span>
      </div>
    </>
  );

  return (
    <article
      className="work__card"
      onMouseEnter={() => cursor?.set('view')}
      onMouseLeave={() => cursor?.set('default')}
    >
      {project.link ? (
        <a href={project.link} target="_blank" rel="noopener noreferrer" style={{ display: 'contents' }}>
          {content}
        </a>
      ) : content}
    </article>
  );
}
