import Icon from './Icons.jsx'

export default function Brand() {
  return (
    <span className="brand">
      <span className="brand-mark"><Icon name="terminal" /></span>
      <span>CareerForge</span>
    </span>
  )
}

export function ProfileIcon() {
  return <span className="profile-icon" aria-hidden="true"><Icon name="person" /></span>
}
