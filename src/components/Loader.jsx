export default function Loader({ fading }) {
  return (
    <div className={`loader-overlay ${fading ? 'fade-out' : ''}`}>
      <div className="loader-core">
        <div className="loader-ring"></div>
        <div className="loader-ring ring-2"></div>
        <div className="loader-glow"></div>
        <img src="/icon.png" alt="Ghulam Mustafa Logo" className="loader-mark" />
      </div>
      <div className="loader-label">Loading portfolio…</div>
    </div>
  )
}