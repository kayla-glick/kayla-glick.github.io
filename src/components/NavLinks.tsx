import { Button, Nav } from "react-bootstrap";

type NavLinksProps = {
  className?: string
  onNavigate?: () => void
}

const LINKS = [
  { href: "#about", text: "About" },
  { href: "#experience", text: "Experience" },
  { href: "#portfolio", text: "Projects" },
  { href: "#contact", text: "Contact" },
];

function NavLinks({ className, onNavigate }: NavLinksProps) {
  return (
    <Nav className={className}>
      {LINKS.map(({ href, text }) => (
        <Nav.Link href={href} key={href} onClick={onNavigate}>{text}</Nav.Link>
      ))}
      <Nav.Item>
        <Button
          href="/Kayla Glick Resume.pdf"
          target="_blank"
          variant="primary"
          className="resume-button"
        >
          Resume
        </Button>
      </Nav.Item>
    </Nav>
  );
}

export default NavLinks;
