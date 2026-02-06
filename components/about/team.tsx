/* eslint-disable @next/next/no-img-element */
interface TeamMember {
  id: string;
  name: string;
  position: string;
  bio: string;
  image: string;
}

interface TeamProps {
  members: TeamMember[];
}

export default function Team({ members }: TeamProps) {
  if (members.length === 0) {
    return null;
  }

  return (
    <section className="team-section">
      <div className="team-header">
        <h2 className="team-title">Our Leadership Team</h2>
        <p className="team-subtitle">The passionate people behind our success</p>
      </div>

      <div className="team-grid">
        {members.map((member) => (
          <div key={member.id} className="team-card">
            <div className="team-image">
              <img
                src={member.image || "/placeholder.svg"}
                alt={member.name}
                className="member-image"
              />
            </div>
            <div className="team-content">
              <h3 className="member-name">{member.name}</h3>
              <p className="member-position">{member.position}</p>
              <p className="member-bio">{member.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}