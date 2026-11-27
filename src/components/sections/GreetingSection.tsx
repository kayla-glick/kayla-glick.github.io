import { Button } from 'react-bootstrap';

import Section from '../Section';
import SocialLinks from '../SocialLinks';

function GreetingSection() {
  return (
    <Section id="greeting" className="on-cover">
      <p className="greeting-eyebrow serif-note">Hello from Raleigh, North Carolina</p>
      <h1 className="greeting-name">
        <span>Kayla</span>
        <span><em>Glick</em></span>
      </h1>
      <ul className="greeting-roles list-unstyled">
        <li>Lead Software Engineer at <a href="https://www.gifthealth.com/" target="_blank" rel="noreferrer">Gifthealth</a></li>
        <li>Maintainer of <a href="https://wowsims.com" target="_blank" rel="noreferrer">WoWSims</a></li>
      </ul>
      <p className="greeting-tagline">
        Pixel-perfect websites for your picture-perfect business
      </p>
      <div className="greeting-actions">
        <Button href="mailto:kaylaglick12@gmail.com" variant="primary" size="lg">Get in touch</Button>
        <SocialLinks />
      </div>
      <a href="#about" className="greeting-scroll" aria-label="Scroll to About">
        <span className="serif-note">scroll</span>
        <span className="greeting-scroll-line" aria-hidden="true" />
      </a>
    </Section>
  )
}

export default GreetingSection
