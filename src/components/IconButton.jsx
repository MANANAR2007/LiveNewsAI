export default function IconButton({
  label,
  children,
  active = false,
  className = '',
  ...props
}) {
  return (
    <button
      aria-label={label}
      title={label}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition duration-200 ${
        active
          ? 'border-teal-300 bg-teal-300 text-zinc-950'
          : 'border-white/10 bg-white/[0.04] text-zinc-200 hover:border-teal-300/70 hover:bg-teal-300/10 hover:text-white'
      } ${className}`}
      type="button"
      {...props}
    >
      {children}
    </button>
  );
}
