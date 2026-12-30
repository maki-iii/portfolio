
import { useState } from 'react';
import Arrow from './Arrow';
import ProjectModal from './ProjectModal';

const placeholder = '/images/project-placeholder.svg';

export default function ProjectCard({ project }) {
  const [failedImage, setFailedImage] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const screenshot =
    project.screenshot && failedImage !== project.screenshot
      ? project.screenshot
      : placeholder;

  let websiteUrl;

  try {
    const url = new URL(project.websiteUrl);
    if (url.protocol === 'https:' || url.protocol === 'http:') {
      websiteUrl = url.href;
    }
  } catch {
    // Unconfigured projects keep their link disabled.
  }

  return (
    <article
      className="project-card project-card--interactive"
      style={{
        height: '400px',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      <button
        className="project-details-trigger"
        type="button"
        aria-label={`View ${project.title} details`}
        aria-haspopup="dialog"
        onClick={() => setDetailsOpen(true)}
      />

      <div
        className="project-art project-screenshot"
        style={{
          height: '220px',
          flexShrink: 0,
          overflow: 'hidden',
        }}
      >
        <img
          src={screenshot}
          alt={
            screenshot === placeholder
              ? 'Website screenshot placeholder'
              : project.screenshotAlt || `${project.title} website screenshot`
          }
          loading="lazy"
          onError={() => {
            if (screenshot !== placeholder) {
              setFailedImage(project.screenshot);
            }
          }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      <div
        className="project-description"
        style={{
          flex: 1,
          minHeight: 0,
          overflow: 'hidden',
        }}
      >
        <div style={{ minWidth: 0, overflow: 'hidden' }}>
          <h2 className="project-title">{project.title}</h2>

          <p
            style={{
              display: '-webkit-box',
              WebkitBoxOrient: 'vertical',
              WebkitLineClamp: 3,
              lineClamp: 3,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {project.description}
          </p>
        </div>

        <span className="project-visit" aria-hidden="true">
          <Arrow diagonal />
        </span>
      </div>

      {detailsOpen && (
        <ProjectModal
          project={project}
          websiteUrl={websiteUrl}
          onClose={() => setDetailsOpen(false)}
        />
      )}
    </article>
  );
}
