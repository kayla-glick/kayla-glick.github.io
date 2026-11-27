import { Badge } from "react-bootstrap";

import LinkIcon from "../assets/img/icons/link.svg?react";
import { Link } from "../types";

type PortfolioItemFooterProps = {
  links?: Link[]
  badges: string[]
}

function PortfolioItemFooter({links, badges}: PortfolioItemFooterProps) {
  return (
    <>
      {links && (
        <ul className="item-links list-unstyled">
          {links.map((link) => (
            <li key={link.url}>
              <a href={link.url} target="_blank" rel="noreferrer" className="item-link">
                <LinkIcon fill="currentColor" width="12" height="12" aria-hidden="true" />
                {link.text}
              </a>
            </li>
          ))}
        </ul>
      )}
      {badges && (
        <ul className="item-tags list-unstyled mb-0">
          {badges.map((badge) => (
            <li key={badge}>
              <Badge bg="">{badge}</Badge>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export default PortfolioItemFooter
