import { HtmlHTMLAttributes, ReactNode } from 'react';

import { useReveal } from './FadeInContainer';

interface SectionProps extends HtmlHTMLAttributes<HTMLDivElement> {
  children?: ReactNode
  title?: string
}

function SectionTitle({ title }: { title: string }) {
  const { ref, isVisible } = useReveal<HTMLHeadingElement>();

  return (
    <h1 className={`section-title reveal-wipe ${isVisible ? 'is-visible' : ''}`} ref={ref}>
      <span className="section-title-text">{title}</span>
      <hr />
    </h1>
  )
}

function Section({children, title, ...props}: SectionProps) {
  return (
    <section {...props}>
      <div className="section-container">
        {title && <SectionTitle title={title} />}
        {children}
      </div>
    </section>
  )
}

export default Section
