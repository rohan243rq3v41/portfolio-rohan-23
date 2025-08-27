export function Badge({ children, className }) {
  return (
    <span className={`inline-block px-3 py-1 text-sm rounded-full bg-purple-100 text-purple-700 ${className}`}>
      {children}
    </span>
  );
}
