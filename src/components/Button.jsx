export default function Button({ children, variant = 'primary', outline = false, size = 'md', icon, ...props }) {
  const className = [
    'button',
    `button-${variant}`,
    outline ? 'outline' : '',
    `button-${size}`,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button className={className} {...props}>
      {icon && <span className="button-icon">{icon}</span>}
      <span>{children}</span>
    </button>
  )
}
