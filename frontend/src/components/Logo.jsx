export default function Logo() {
  return (
    <span className="logo">
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
        <path
          d="M5 9a4 4 0 0 1 4-4h9.2a4 4 0 0 1 2.8 1.2l6 6A4 4 0 0 1 28 14.8V23a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9z"
          className="logo-tag"
        />
        <circle cx="12" cy="12" r="2.6" className="logo-hole" />
      </svg>
      <span>Lost &amp; Found</span>
    </span>
  );
}
