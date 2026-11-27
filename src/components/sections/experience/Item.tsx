import useInteractiveContainer from "../hooks/use-interactive-container";
import FadeInContainer from "../../FadeInContainer";
import PortfolioItemFooter from "../../PortfolioItemFooter";
import LevelUpIcon from "../../../assets/img/experience/level-up.svg?react";

import type { Role } from "../../../types";

type Props = {
  role: Role;
};

function Item({ role }: Props) {
  const { containerRef, linkRef, handleClick, handleHover } =
    useInteractiveContainer();
  const isCurrent = role.dates.includes("Present");

  return (
    <FadeInContainer className="ledger-row-wrapper">
      <article
        className={`ledger-row ${isCurrent ? 'is-current' : ''}`}
        onMouseOver={(e) => handleHover(e, true)}
        onMouseLeave={(e) => handleHover(e, false)}
        onClick={(e) => handleClick(e)}
        ref={containerRef}
      >
        <span className="ledger-bullet" aria-hidden="true" />
        <div className="ledger-meta">
          <div className="ledger-meta-sticky">
            <p className="ledger-dates serif-note">{role.dates.replace(' - ', ' – ')}</p>
            {typeof role.logo === "string" ? (
              <img
                src={role.logo}
                alt=""
                className="ledger-logo"
              />
            ) : (
              <role.logo
                viewBox="0 0 64 64"
                className="ledger-logo"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
              />
            )}
          </div>
        </div>
        <div className="ledger-body">
          <h3 className="ledger-company">
            <a href={role.link} target="_blank" rel="noreferrer" ref={linkRef}>
              {role.company}
            </a>
          </h3>
          <div className="ledger-roles">
            <p className="ledger-role">{role.name}</p>
            {role.previousRoles?.map((name) => (
              <p className="ledger-role ledger-role-previous" key={name}>
                <LevelUpIcon width="11" height="11" aria-hidden="true" />
                {name}
              </p>
            ))}
          </div>
          {role.description.map((paragraph) => (
            <p className="ledger-description" key={paragraph}>{paragraph}</p>
          ))}
          <PortfolioItemFooter links={role.projects} badges={role.skills} />
        </div>
      </article>
    </FadeInContainer>
  );
}

export default Item;
