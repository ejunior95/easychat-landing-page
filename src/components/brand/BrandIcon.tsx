import type { SimpleIcon } from "simple-icons";

/** Logo de tecnologia do simple-icons (CC0) em uma cor só (`currentColor`), decorativo. */
export const BrandIcon = ({ icon, className }: { icon: SimpleIcon; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d={icon.path} />
  </svg>
);
