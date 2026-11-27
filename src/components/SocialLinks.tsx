import GitHubIcon from '../assets/img/icons/github.svg?react';
import LinkedinIcon from '../assets/img/icons/linkedin.svg?react';
import EnvelopeIcon from '../assets/img/icons/envelope.svg?react';

const LINKS = [
  { href: "https://github.com/kayla-glick", label: "GitHub", Icon: GitHubIcon, external: true },
  { href: "https://linkedin.com/in/kayla-glick", label: "LinkedIn", Icon: LinkedinIcon, external: true },
  { href: "mailto:kaylaglick12@gmail.com", label: "Email", Icon: EnvelopeIcon, external: false },
];

function SocialLinks() {
  return (
    <ul className="social-links list-unstyled mb-0">
      {LINKS.map(({ href, label, Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            <Icon fill="currentColor" height="28" width="28" />
          </a>
        </li>
      ))}
    </ul>
  )
}

export default SocialLinks;
