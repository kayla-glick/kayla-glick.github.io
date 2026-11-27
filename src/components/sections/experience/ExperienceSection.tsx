import Section from "../../Section";
import Item from "./Item";
import { ROLES } from "../../../data";

function ExperienceSection() {
  return (
    <Section id="experience" title="Where I've Worked">
      <div className="ledger">
        {ROLES.map((role) => (
          <Item role={role} key={`${role.company}-${role.dates}`} />
        ))}
      </div>
    </Section>
  )
}

export default ExperienceSection
