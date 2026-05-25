const adminSections = [
  {
    label: 'Main',
    items: [
      { tab: 'overview', label: 'Dashboard', icon: 'DB' },
      { tab: 'founders', label: 'Founders', icon: 'FD' },
      { tab: 'ideas', label: 'Idea submissions', icon: 'IS' }
    ]
  },
  {
    label: 'Operations',
    items: [
      { tab: 'sprint', label: 'Sprint tracking', icon: 'SP' },
      { tab: 'access', label: 'Founder Access Program', icon: 'FA' },
      { tab: 'payments', label: 'Payments', icon: 'PY' },
      { tab: 'shortlisted', label: 'Shortlisted startups', icon: 'SS' }
    ]
  },
  {
    label: 'System',
    items: [
      { tab: 'settings', label: 'Settings', icon: 'ST' }
    ]
  }
];

function SectionLabel({ children, collapsed }) {
  return (
    <div className="admin-sidebar-section-label">
      {collapsed ? <span aria-hidden="true" /> : children}
    </div>
  );
}

function SidebarButton({ item, active, collapsed, onSelect }) {
  return (
    <button
      className={active ? 'active' : ''}
      type="button"
      title={collapsed ? item.label : undefined}
      onClick={() => onSelect(item.tab)}
    >
      <span className="admin-sidebar-icon" aria-hidden="true">{item.icon}</span>
      {!collapsed && <span>{item.label}</span>}
    </button>
  );
}

export { adminSections };

export default function Sidebar({
  activeTab,
  collapsed,
  onSelect,
  onToggleCollapse,
  onFounderDashboard
}) {
  return (
    <aside className={`admin-sidebar ${collapsed ? 'collapsed' : ''}`} aria-label="Admin sections">
      <div className="admin-sidebar-brand">
        <div className="admin-sidebar-mark" aria-hidden="true">L</div>
        {!collapsed && (
          <div>
            <strong>LaunchPad</strong>
            <span>Admin Control</span>
          </div>
        )}
      </div>

      <nav className="admin-side-nav" aria-label="Admin sections">
        {adminSections.map((section) => (
          <div className="admin-nav-group" key={section.label}>
            <SectionLabel collapsed={collapsed}>{section.label}</SectionLabel>
            <div className="admin-nav-list">
              {section.items.map((item) => (
                <SidebarButton
                  key={item.tab}
                  item={item}
                  active={activeTab === item.tab}
                  collapsed={collapsed}
                  onSelect={onSelect}
                />
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="admin-sidebar-footer">
        <button
          className="admin-sidebar-collapse"
          type="button"
          onClick={onToggleCollapse}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <span aria-hidden="true">{collapsed ? '>' : '<'}</span>
          {!collapsed && 'Collapse'}
        </button>

        <div className="admin-sidebar-user" title={collapsed ? 'Admin user' : undefined}>
          <div className="admin-sidebar-avatar" aria-hidden="true">A</div>
          {!collapsed && (
            <div>
              <strong>Admin user</strong>
              <span>All access</span>
            </div>
          )}
        </div>

        {!collapsed && (
          <button className="admin-sidebar-secondary" type="button" onClick={onFounderDashboard}>
            Founder dashboard
          </button>
        )}
      </div>
    </aside>
  );
}
