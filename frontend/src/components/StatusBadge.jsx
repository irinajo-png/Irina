export default function StatusBadge({ status }) {
  const styles = {
    Received: { bg: 'rgba(139, 90, 142, 0.1)', color: '#8b5a8e' },
    'In Progress': { bg: 'rgba(212, 165, 116, 0.2)', color: '#8b6b4d' },
    Ready: { bg: 'rgba(107, 159, 127, 0.2)', color: '#6b9f7f' },
    Delivered: { bg: 'rgba(232, 180, 168, 0.2)', color: '#b86b55' }
  };

  const style = styles[status] || { bg: '#e5dfe3', color: '#8b7f87' };

  return (
    <span
      className="px-3 py-1 text-xs font-semibold rounded-full transition-all duration-300"
      style={{ backgroundColor: style.bg, color: style.color }}
    >
      {status}
    </span>
  );
}
