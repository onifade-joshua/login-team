export default function TeamsLogo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="22.5" cy="8.5" r="4" fill="#5059C9" />
      <path d="M15.5 20C15.5 17.239 17.739 15 20.5 15H24C26.761 15 29 17.239 29 20V26.5H15.5V20Z" fill="#5059C9" />
      <circle cx="14" cy="10" r="5" fill="#7B83EB" />
      <rect x="5" y="18.5" width="18" height="13" rx="3" fill="#7B83EB" />
      <path d="M23 18.5H15.5V26.5H23C24.381 26.5 25.5 25.381 25.5 24V21C25.5 19.619 24.381 18.5 23 18.5Z" fill="#5059C9" />
    </svg>
  );
}
