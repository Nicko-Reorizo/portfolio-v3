import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Clipboard,
  Mail,
} from 'lucide-react'

export function Github({ size = 24, strokeWidth = 1.7, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M15.5 22v-3.13a2.73 2.73 0 0 0-.76-2.12c2.5-.28 5.13-1.23 5.13-5.56a4.36 4.36 0 0 0-1.16-3.03 4.05 4.05 0 0 0-.11-2.99s-.96-.31-3.12 1.16a10.8 10.8 0 0 0-5.69 0C7.63 4.86 6.67 5.17 6.67 5.17a4.05 4.05 0 0 0-.11 2.99 4.36 4.36 0 0 0-1.16 3.03c0 4.32 2.62 5.28 5.12 5.56a2.73 2.73 0 0 0-.76 2.12V22" />
      <path d="M8.5 20.4c-2 .62-3.62-.36-4.5-1.66" />
    </svg>
  )
}

export function Linkedin({ size = 24, strokeWidth = 1.7, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M6 9v9" /><path d="M6 5.5v.01" /><path d="M10 18v-5a4 4 0 0 1 8 0v5" /><path d="M10 9v9" /><rect x="3" y="3" width="18" height="18" rx="2" />
    </svg>
  )
}

export { ArrowDownRight, ArrowUpRight, Check, Clipboard, Mail }
