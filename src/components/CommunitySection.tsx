import { communityAchievement, communityWork } from '../content'

export function CommunitySection() {
  return <section className="m3-section community-section" aria-labelledby="community-title">
    <div className="container">
      <p className="m3-eyebrow">04 / LEADERSHIP & COMMUNITY</p>
      <div className="m3-split">
        <div className="m3-intro"><h2 id="community-title">Engineering is<br />a team effort.</h2><p>Mentoring, community, and shared learning.</p></div>
        <div className="community-list">{communityWork.map(entry => <article className="community-row" key={entry.id}><time>{entry.period}</time><h3>{entry.title}</h3><p className="community-org">{entry.organization}</p>{entry.description && <p className="community-description">{entry.description}</p>}</article>)}</div>
      </div>
      <div className="community-achievement"><p>ACHIEVEMENT<br />{communityAchievement.period}</p><h3>{communityAchievement.title}</h3></div>
    </div>
  </section>
}
