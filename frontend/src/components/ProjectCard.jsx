import { useState } from 'react';
import Arrow from './Arrow';
import ProjectModal from './ProjectModal';

const placeholder = '/images/project-placeholder.svg';

export default function ProjectCard({ project }) {
  const [failedImage, setFailedImage] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const screenshot = project.screenshot && failedImage !== project.screenshot ? project.screenshot : placeholder;
  let websiteUrl;
  try {
    const url = new URL(project.websiteUrl);
    if (url.protocol === 'https:' || url.protocol === 'http:') websiteUrl = url.href;
  } catch { /* Unconfigured projects keep their link disabled. */ }

  return (
    <article className="project-card project-card--interactive">
      <button className="project-details-trigger" type="button" aria-label={`View ${project.title} details`} aria-haspopup="dialog" onClick={() => setDetailsOpen(true)} />
      <div className="project-art project-screenshot">
        <img src={screenshot} alt={screenshot === placeholder ? 'Website screenshot placeholder' : (project.screenshotAlt || `${project.title} website screenshot`)} loading="lazy" onError={() => {
          if (screenshot !== placeholder) setFailedImage(project.screenshot);
        }} />
      </div>
      <div className="project-description">
        <div><h2 className="project-title">{project.title}</h2><p>{project.description}</p></div>
        <span className="project-visit" aria-hidden="true"><Arrow diagonal /></span>
      </div>
      {detailsOpen && <ProjectModal project={project} websiteUrl={websiteUrl} onClose={() => setDetailsOpen(false)} />}
    </article>
  );
}
