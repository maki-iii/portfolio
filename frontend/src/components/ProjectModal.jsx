import { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { LuX } from 'react-icons/lu';
import Arrow from './Arrow';

export default function ProjectModal({ project, websiteUrl, onClose }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    const trigger = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, []);

  return createPortal(
    <dialog ref={dialogRef} className="project-modal" aria-labelledby={titleId}
      onCancel={event => { event.preventDefault(); onClose(); }}
      onKeyDown={event => event.stopPropagation()}
      onTouchStart={event => event.stopPropagation()}
      onTouchEnd={event => event.stopPropagation()}
      onClick={event => {
        event.stopPropagation();
        if (event.target === event.currentTarget) onClose();
      }}>
      <div className="project-modal-panel">
        <button className="project-modal-close" type="button" aria-label="Close project details" onClick={onClose} autoFocus><LuX size={22} aria-hidden="true" /></button>
        <p className="eyebrow">Project details</p>
        <h2 id={titleId}>{project.title}</h2>
        <section><h3>Description</h3><p>{project.description || 'Description coming soon.'}</p></section>
        <section><h3>Objective</h3><p>{project.objective || 'Objective coming soon.'}</p></section>
        <section><h3>Tech stack</h3>
          {project.techStack?.length ? <ul className="project-tech-stack">{project.techStack.map(technology => <li key={technology}>{technology}</li>)}</ul> : <p>Tech stack coming soon.</p>}
        </section>
        {websiteUrl && <a className="button project-modal-visit" href={websiteUrl} target="_blank" rel="noopener noreferrer">Visit app <Arrow diagonal /><span className="sr-only"> (opens in a new tab)</span></a>}
      </div>
    </dialog>,
    document.body,
  );
}
