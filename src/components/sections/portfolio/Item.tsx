import { MouseEvent, useState } from "react";
import { Carousel } from "react-bootstrap";

import useInteractiveContainer from "../hooks/use-interactive-container";
import FadeInContainer from '../../FadeInContainer';
import PortfolioItemFooter from "../../PortfolioItemFooter";

import type { Project } from '../../../types';

type Props = {
  project: Project
}

const pad = (n: number) => String(n).padStart(2, '0');

function Item({ project }: Props) {
  const [index, setIndex] = useState(0);
  const {
    containerRef,
    linkRef,
    handleClick,
    handleHover,
  } = useInteractiveContainer();

  const eventProps = project.link ? {
    onMouseOver: (e: MouseEvent) => handleHover(e, true),
    onMouseLeave: (e: MouseEvent) => handleHover(e, false),
    onClick: (e: MouseEvent) => handleClick(e),
  } : {}

  const hasMultipleImages = project.images.length > 1;

  return (
    <FadeInContainer className="portfolio-item">
      <div
        className={`portfolio-item-details ${project.link ? 'is-linked' : ''}`}
        ref={containerRef}
        {...eventProps}
      >
        <p className="portfolio-item-dates serif-note">{project.dates.replace(' - ', ' – ')}</p>
        <h3 className="portfolio-item-title">
          {project.link ?
            <a href={project.link} target="_blank" rel="noreferrer" ref={linkRef}>{project.name}</a>
            :
            project.name
          }
        </h3>
        {project.description.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {project.metrics && (
          <dl className="portfolio-item-metrics">
            {project.metrics.map((metric) => (
              <div className="portfolio-item-metric" key={metric.label}>
                <dt>{metric.label}</dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <PortfolioItemFooter badges={project.skills} />
      </div>
      <div className="portfolio-item-media">
        <Carousel
          className="portfolio-item-carousel"
          fade
          controls={false}
          indicators={hasMultipleImages}
          activeIndex={index}
          onSelect={setIndex}
        >
          {project.images.map((image, i) => (
            <Carousel.Item key={image}>
              <img src={image} alt={`${project.name} screenshot ${i + 1}`} className="d-block w-100" />
            </Carousel.Item>
          ))}
        </Carousel>
        {hasMultipleImages && (
          <p className="portfolio-item-counter serif-note" aria-hidden="true">
            {pad(index + 1)} <span>/ {pad(project.images.length)}</span>
          </p>
        )}
      </div>
    </FadeInContainer>
  )
}

export default Item;
