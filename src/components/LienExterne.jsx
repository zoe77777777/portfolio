export default function LienExterne({ href, className, children }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener">
      {children}
    </a>
  )
}
