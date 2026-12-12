import Brand, { ProfileIcon } from '../components/Brand.jsx'
import Icon from '../components/Icons.jsx'

const promos = {
  login: {
    label: 'Career Acceleration Platform',
    heading: 'Turn your learning into a career plan.',
    copy: 'Track applications, prepare for interviews, and get guidance in one place.',
    footer: 'Secure authentication',
  },
  signup: {
    label: 'Developer Career Platform',
    icon: 'terminal',
    heading: <>Build the skills.<br />Track the journey.<br /><em>Land the role.</em></>,
    copy: 'Join aspiring developers preparing for software engineering roles.',
    footer: 'Guided roadmaps, application tracking, and career readiness.',
  },
  recovery: {
    label: 'Career Account Security',
    heading: 'Never lose track of your progress.',
    copy: 'Your learning roadmap and tracked jobs will be waiting right where you left them.',
    footer: 'CareerForge Account Recovery',
  },
  verify: {
    label: 'Identity Verification',
    icon: 'shield',
    heading: 'Secure access to your career hub.',
    copy: 'Quick verification to keep your applications and roadmap protected.',
    footer: 'CareerForge Identity Verification',
  },
}

export default function AuthLayout({ variant, title, onBack, children }) {
  const promo = promos[variant]

  return (
    <div className={`auth-layout auth-${variant}`}>
      <aside className="auth-promo">
        <span className="promo-label"><span />{promo.label}</span>
        <div className="promo-content">
          {promo.icon && <span className="promo-icon"><Icon name={promo.icon} /></span>}
          <h2>{promo.heading}</h2>
          <p>{promo.copy}</p>
        </div>
        <span className="promo-foot"><Icon name="shield" />{promo.footer}</span>
      </aside>
      <div className="mobile-auth-header">
        {onBack
          ? <button type="button" className="icon-button" onClick={onBack} aria-label="Go back"><Icon name="back" /></button>
          : <span className="size-10" aria-hidden="true" />}
        <span>{title}</span>
        <ProfileIcon />
      </div>
      <main className="auth-main">
        <div className="auth-inner">
          <div className="auth-brand"><Brand /></div>
          {children}
        </div>
      </main>
    </div>
  )
}
