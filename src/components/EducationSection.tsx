import { education } from '../content'

export function EducationSection() {
  return <section className="education-section" aria-labelledby="education-title"><div className="container education-inner"><h2 id="education-title" className="m3-eyebrow">06 / EDUCATION</h2><div><h3>{education.degree}</h3><p>{education.institution}</p><span>{education.graduation}</span></div></div></section>
}
