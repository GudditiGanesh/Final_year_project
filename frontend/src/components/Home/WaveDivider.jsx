export default function WaveDivider({ flip = false }) {
  return (
    <div className={`-mt-1 ${flip ? "rotate-180" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 1440 80" className="w-full h-12 md:h-16" preserveAspectRatio="none">
        <path
          d="M0,32 C240,80 480,0 720,24 C960,48 1200,80 1440,32 L1440,80 L0,80 Z"
          className="fill-canvas"
        />
      </svg>
    </div>
  );
}
