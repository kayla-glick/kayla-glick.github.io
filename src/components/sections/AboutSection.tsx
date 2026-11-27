import FadeInContainer from '../FadeInContainer';
import Section from '../Section';
import me from '../../assets/img/me.webp';

const OFF_THE_CLOCK = [
  "Hunting down cozy cafés and unusual coffees",
  "Eating my way through restaurants from every corner of the world",
  "Experimenting with new flavors in my own kitchen",
  "On the couch with my wonderful cats",
];

function AboutSection() {
  return (
    <Section id="about" title="A Little About Me">
      <div className="about-grid">
        <FadeInContainer className="about-copy flex-column">
          <h2 className="about-lede">
            Hi, I'm <em>Kayla</em>, a Lead Software Engineer in{' '}
            <a href="https://www.google.com/maps/place/Raleigh,+NC" target="_blank" rel="noreferrer">Raleigh, NC</a>.
          </h2>
          <p>
            For over a decade I've led and collaborated with teams to design, build, &amp; ship
            pixel-perfect web applications at scale, with a focus on UI/UX, performance, and observability.
          </p>
          <p>
            I started out in college studying 3D modeling, environment art, &amp; game development before
            falling for the web. After making the switch I picked up Ruby on Rails and have since built
            tools for medical research, made cannabis more accessible to people around the world,
            helped shape the future of software at <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>,
            reimagined travel at <a href="https://tern.travel" target="_blank" rel="noreferrer">Tern</a>,
            and now lead pharmacy platform work at <a href="https://www.gifthealth.com/" target="_blank" rel="noreferrer">Gifthealth</a>.
          </p>
          <p>
            I always enjoy meeting new people, so please feel free to <a href="mailto:kaylaglick12@gmail.com">say hello</a>.
          </p>
          <div className="about-offclock">
            <p className="serif-note">When I'm not working, you'll usually find me:</p>
            <ul className="list-unstyled mb-0">
              {OFF_THE_CLOCK.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </FadeInContainer>
        <FadeInContainer className="about-photo" delay={150}>
          <figure className="polaroid">
            <img src={me} alt="Kayla Glick" />
            <figcaption className="serif-note">Raleigh, NC</figcaption>
          </figure>
        </FadeInContainer>
      </div>
    </Section>
  )
}

export default AboutSection
