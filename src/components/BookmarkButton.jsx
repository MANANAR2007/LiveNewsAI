import IconButton from './IconButton.jsx';

export default function BookmarkButton({ active, onToggle }) {
  return (
    <IconButton
      active={active}
      label={active ? 'Remove bookmark' : 'Add bookmark'}
      onClick={onToggle}
    >
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        fill={active ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
      </svg>
    </IconButton>
  );
}
