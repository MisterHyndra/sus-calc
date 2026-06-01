/**
 * Componente de exibição do escore SUS de um respondente.
 *
 * Props:
 *  - score      {number} — escore calculado (0–100)
 *  - label      {string} — classificação qualitativa (ex.: "Bom")
 *  - color      {string} — cor hexadecimal sem # (ex.: "1E8449")
 *  - systemName {string} — nome do sistema avaliado
 */
export default function ScoreCard({ score, label, color, systemName }) {
  return (
    <div
      className="score-card"
      style={{ backgroundColor: `#${color}` }}
      role="status"
      aria-live="polite"
    >
      <p className="score-card-system">
        {systemName ? `Sistema avaliado: ${systemName}` : 'Sistema avaliado não informado'}
      </p>
      <strong className="score-card-value">{score.toFixed(1)}</strong>
      <p className="score-card-label">Classificação: {label}</p>
    </div>
  );
}
