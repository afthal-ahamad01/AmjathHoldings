interface HistoryProps {
  content: string;
}

export default function History({ content }: HistoryProps) {
  if (!content) return null;

  return (
    <section className="history-section">
      <div className="history-header">
        <h2 className="history-title">Our History</h2>
        <div className="history-content">
          <p>{content}</p>
        </div>
      </div>
    </section>
  )
}