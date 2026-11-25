export default function ProgressBar({ value }) {
  return (
    <div className="progress" aria-label={`${value}% complete`}>
      <div className="progress-fill" style={{ width: `${value}%` }} />
    </div>
  );
}
