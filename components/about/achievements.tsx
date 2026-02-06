interface AchievementsProps {
  content: string;
}

export default function Achievements({ content }: AchievementsProps) {
  if (!content) return null;

  return (
    <section className="achievements-section">
      <div className="achievements-header">
        <h2 className="achievements-title">Achievements & Awards</h2>
        <div className="achievements-content">
          <p>{content}</p>
        </div>
      </div>
    </section>
  )
}