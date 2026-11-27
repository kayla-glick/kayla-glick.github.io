import { useState } from "react";
import { Navbar, Offcanvas } from "react-bootstrap";

import NavLinks from "./NavLinks";

function MobileNavigation() {
  const [show, setShow] = useState(false);

  return (
    <>
      <Navbar.Toggle
        className={`d-flex d-lg-none ${show ? '' : 'collapsed'}`}
        aria-controls="site-navbar-offcanvas"
        aria-expanded={show}
        aria-label={show ? "Close navigation" : "Open navigation"}
        onClick={() => setShow(!show)}
      >
        <span className="toggler-bar"></span>
        <span className="toggler-bar"></span>
        <span className="toggler-bar"></span>
      </Navbar.Toggle>
      <Offcanvas
        id="site-navbar-offcanvas"
        placement="end"
        show={show}
        onHide={() => setShow(false)}
      >
        <Offcanvas.Body>
          <p className="eyebrow offcanvas-label">Menu</p>
          <Navbar variant="dark">
            <NavLinks onNavigate={() => setShow(false)} />
          </Navbar>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}

export default MobileNavigation;
