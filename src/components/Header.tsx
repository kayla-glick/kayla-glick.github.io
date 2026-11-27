import { Container, Navbar } from "react-bootstrap";

import NavLinks from "./NavLinks";
import Logo from "../assets/img/logo.svg?react";

function Header() {
  return (
    <header className="fixed-top on-cover" id="site-header">
      <Navbar variant="dark" expand="lg">
        <Container fluid className="p-0">
          <Navbar.Brand href="#greeting" aria-label="Kayla Glick, back to top">
            <Logo width="2.5rem" height="2.5rem" className="site-logo" />
          </Navbar.Brand>
          <NavLinks className="d-none d-lg-flex" />
        </Container>
      </Navbar>
      <div className="scroll-progress" aria-hidden="true" />
    </header>
  );
}

export default Header;
