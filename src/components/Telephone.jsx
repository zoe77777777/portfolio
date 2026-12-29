export default function Telephone({ src, alt, differe = false }) {
  return (
    <img className="tel" loading={differe ? 'lazy' : 'eager'} src={src} alt={alt} width="500" height="1082" />
  )
}
