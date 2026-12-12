import Brand, { ProfileIcon } from '../components/Brand.jsx'
import Icon from '../components/Icons.jsx'

const mainLinks = [
  ['Overview', 'dashboard'],
  ['Jobs', 'jobs'],
  ['Learning', 'book'],
  ['Resources', 'folder'],
  ['AI Career Coach', 'coach'],
]
const accountLinks = [['Profile', 'person'], ['Subscription', 'card']]

function NavItems({ items, mobile }) {
  return items.map(([label, icon]) => {
    const text = mobile && label === 'AI Career Coach' ? 'Coach' : label

    return label === 'Overview'
      ? <a className="dashboard-nav-item current" href="#overview" key={label} aria-current="page"><Icon name={icon} />{text}</a>
      : <span className="dashboard-nav-item" key={label} aria-disabled="true"><Icon name={icon} />{text}</span>
  })
}

export default function DashboardLayout({ profile, children }) {
  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar">
        <Brand />
        <nav aria-label="Main navigation">
          <p className="nav-label">Main</p>
          <NavItems items={mainLinks} />
          <p className="nav-label account-label">Account</p>
          <NavItems items={accountLinks} />
        </nav>
        <div className="sidebar-profile">
          <span className="avatar">{profile.initials}</span>
          <span><strong>{profile.name}</strong><br />{profile.role}</span>
          <span className="plan-tag">{profile.plan}</span>
        </div>
      </aside>
      <header className="dashboard-topbar">
        <div className="dashboard-mobile-brand"><Brand /></div>
        <div className="dashboard-search"><Icon name="search" /><span>Search jobs, skills, or curriculum...</span></div>
        <div className="topbar-account">
          <span className="notification"><Icon name="bell" /></span>
          <div className="desktop-account">
            <span className="avatar">{profile.initials}</span>
            <span><strong>{profile.name}</strong><br /><span className="small-text">{profile.plan} Member</span></span>
          </div>
          <div className="mobile-account"><ProfileIcon /></div>
        </div>
      </header>
      <main className="dashboard-main" id="overview">{children}</main>
      <nav className="dashboard-bottom-nav" aria-label="Mobile navigation"><NavItems items={mainLinks} mobile /></nav>
    </div>
  )
}
