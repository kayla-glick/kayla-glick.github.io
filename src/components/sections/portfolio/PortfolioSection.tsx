import Section from '../../Section';
import Item from './Item';
import { PROJECTS } from '../../../data';

function PortfolioSection() {
  return (
    <Section id="portfolio" title="Featured Projects">
      <div className="portfolio-list">
        {PROJECTS.map((project) => (
          <Item project={project} key={project.name} />
        ))}
      </div>
    </Section>
  )
}

export default PortfolioSection
