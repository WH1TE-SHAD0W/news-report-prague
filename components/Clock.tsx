/** A station clock. The second hand and the swept half minute are turned by Stage. */
export function Clock() {
  const ticks = Array.from({ length: 12 }, (_, i) => <path key={i} d="M50 7V15" transform={`rotate(${i * 30} 50 50)`} />);
  return (
    <div className="clock" aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <circle className="clock__face" cx="50" cy="50" r="47" />
        <circle className="clock__swept" cx="50" cy="50" r="19" pathLength={60} strokeDasharray="0 60" transform="rotate(102 50 50)" />
        <g className="clock__ticks">{ticks}</g>
        <path className="clock__hour" d="M50 54V27" transform="rotate(219.7 50 50)" />
        <path className="clock__minute" d="M50 56V14" transform="rotate(117.2 50 50)" />
        <path className="clock__second" d="M50 60V11" transform="rotate(192 50 50)" />
        <circle className="clock__pin" cx="50" cy="50" r="4" />
      </svg>
      <span className="clock__text">7:19</span>
    </div>
  );
}
