import FadeInContainer from '../FadeInContainer';
import Section from '../Section';
import SocialLinks from '../SocialLinks';

const EMAIL = "kaylaglick12@gmail.com";

function ContactSection() {
  return (
    <Section id="contact" title="Get in Touch">
      <FadeInContainer className="contact-body flex-column">
        <p className="contact-intro">
          Whether you have a project in mind or would simply like to connect, I'd love to hear from you.
        </p>
        <a href={`mailto:${EMAIL}`} className="contact-email">
          {EMAIL.split('@')[0]}<wbr />@{EMAIL.split('@')[1]}
        </a>
        <SocialLinks />
      </FadeInContainer>
      <footer id="site-footer">
        <span>Designed &amp; built by Kayla Glick</span>
        <span>&copy; {new Date().getFullYear()}</span>
      </footer>
    </Section>
  )
}

export default ContactSection
