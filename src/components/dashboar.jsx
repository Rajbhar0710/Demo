import { useMemo, useState } from 'react';
import { loadAdminWorkspace, updateIdeaStatus } from '../auth';
import Sidebar from '../admin/components/Sidebar';

function formatDate(value) {
  if (!value) return 'Not recorded';

  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(new Date(value));
}

function StatusBadge({ status = 'pending' }) {
  return <span className={`admin-status ${status}`}>{status}</span>;
}

export default function AdminPage({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [workspace, setWorkspace] = useState(() => loadAdminWorkspace());

  const founders = useMemo(() => (
    workspace.users
      .filter((user) => user.role !== 'admin')
      .map((user) => {
        const idea = workspace.ideas.find((item) => item.userId === user.id);
        const profile = workspace.profiles.find((item) => item.userId === user.id);
        const payment = workspace.payments.find((item) => item.userId === user.id);
        const completed = [idea, profile, payment].filter(Boolean).length;

        return {
          ...user,
          idea,
          profile,
          payment,
          progress: Math.round((completed / 3) * 100),
          status: payment ? 'paid' : idea ? 'active' : 'new'
        };
      })
  ), [workspace]);

  const ideas = useMemo(() => (
    workspace.ideas.map((idea) => {
      const founder = workspace.users.find((user) => user.id === idea.userId);
      return {
        ...idea,
        founderName: founder?.name || 'Unknown founder',
        founderEmail: founder?.email || 'No email'
      };
    })
  ), [workspace]);

  const stats = [
    ['Total Founders', founders.length],
    ['Ideas Submitted', workspace.ideas.length],
    ['Paid Sprints', workspace.payments.length],
    ['Pending Reviews', workspace.ideas.filter((idea) => (idea.status || 'pending') === 'pending').length]
  ];

  const filteredIdeas = ideas.filter((idea) => {
    const query = search.trim().toLowerCase();
    const status = idea.status || 'pending';
    const matchesSearch = !query
      || idea.title.toLowerCase().includes(query)
      || idea.founderName.toLowerCase().includes(query)
      || idea.founderEmail.toLowerCase().includes(query);
    const matchesStatus = statusFilter === 'all' || status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const filteredFounders = founders.filter((founder) => {
    const query = search.trim().toLowerCase();
    return !query
      || founder.name.toLowerCase().includes(query)
      || founder.email.toLowerCase().includes(query);
  });

  const pendingIdeas = ideas.filter((idea) => (idea.status || 'pending') === 'pending');
  const approvedIdeas = ideas.filter((idea) => idea.status === 'approved');
  const headerMetrics = [
    ['Founders', founders.length],
    ['In review', pendingIdeas.length],
    ['Paid sprints', workspace.payments.length]
  ];

  function handleStatusChange(ideaId, status) {
    updateIdeaStatus(ideaId, status);
    setWorkspace(loadAdminWorkspace());
  }

  function switchTab(tab) {
    setActiveTab(tab);
    setSearch('');
  }

  return (
    <main className="admin-page">
      <section className="section admin-header">
        <div className="admin-header-copy">
          <p className="auth-tag">Launchpad Admin</p>
          <h1>Control room</h1>
          <p>Review submissions, track founder progress, and keep sprint operations moving from one focused workspace.</p>
        </div>
        <div className="admin-header-actions">
          <div className="admin-header-metrics" aria-label="Admin summary">
            {headerMetrics.map(([label, value]) => (
              <span key={label}>
                <strong>{value}</strong>
                {label}
              </span>
            ))}
          </div>
          <button className="btn secondary" type="button" onClick={() => onNavigate('dashboard')}>
            Founder dashboard
          </button>
        </div>
      </section>

      <section className={`section admin-shell ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <Sidebar
          activeTab={activeTab}
          collapsed={sidebarCollapsed}
          onSelect={switchTab}
          onToggleCollapse={() => setSidebarCollapsed((value) => !value)}
          onFounderDashboard={() => onNavigate('dashboard')}
        />

        <div className="admin-content">
          {activeTab === 'overview' && (
            <section className="admin-stack">
              <div className="admin-section-heading">
                <span>Dashboard</span>
                <h2>Platform operations overview</h2>
              </div>

              <div className="admin-stat-grid">
                {stats.map(([label, value]) => (
                  <article className="admin-stat" key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </article>
                ))}
              </div>

              <article className="admin-panel">
                <div className="admin-panel-head">
                  <h2>Recent submissions</h2>
                  <button type="button" onClick={() => switchTab('ideas')}>View all</button>
                </div>
                <div className="admin-list">
                  {ideas.slice(0, 5).map((idea) => (
                    <div className="admin-list-row" key={idea.id}>
                      <div>
                        <strong>{idea.title}</strong>
                        <span>{idea.founderName} - {formatDate(idea.createdAt)}</span>
                      </div>
                      <StatusBadge status={idea.status || 'pending'} />
                    </div>
                  ))}
                  {ideas.length === 0 && <p className="admin-empty">No ideas have been submitted yet.</p>}
                </div>
              </article>
            </section>
          )}

          {activeTab === 'ideas' && (
            <section className="admin-stack">
              <div className="admin-section-heading">
                <span>Idea submissions</span>
                <h2>Access approvals</h2>
              </div>

              <div className="admin-controls">
                <input
                  type="search"
                  placeholder="Search founder, email, or idea"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
                <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                  <option value="all">All statuses</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              <div className="admin-card-list">
                {filteredIdeas.map((idea) => (
                  <article className="admin-panel admin-idea-card" key={idea.id}>
                    <div>
                      <div className="admin-card-meta">
                        <strong>{idea.founderName}</strong>
                        <span>{idea.founderEmail}</span>
                        <span>{formatDate(idea.createdAt)}</span>
                      </div>
                      <h2>{idea.title}</h2>
                      <p>{idea.problem}</p>
                      <div className="admin-detail-grid">
                        <span><strong>Audience</strong>{idea.audience}</span>
                        <span><strong>Stage</strong>{idea.stage}</span>
                        <span><strong>Goals</strong>{idea.goals}</span>
                      </div>
                    </div>
                    <div className="admin-review-actions">
                      <StatusBadge status={idea.status || 'pending'} />
                      <button type="button" onClick={() => handleStatusChange(idea.id, 'pending')}>Pending</button>
                      <button type="button" onClick={() => handleStatusChange(idea.id, 'approved')}>Approve</button>
                      <button type="button" onClick={() => handleStatusChange(idea.id, 'rejected')}>Reject</button>
                    </div>
                  </article>
                ))}
                {filteredIdeas.length === 0 && <p className="admin-empty">No ideas match your filters.</p>}
              </div>
            </section>
          )}

          {activeTab === 'founders' && (
            <section className="admin-stack">
              <div className="admin-section-heading">
                <span>Founders</span>
                <h2>Founder management</h2>
              </div>

              <div className="admin-controls single">
                <input
                  type="search"
                  placeholder="Search founders"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>

              <div className="admin-card-list">
                {filteredFounders.map((founder) => (
                  <article className="admin-panel admin-founder-card" key={founder.id}>
                    <div className="profile-avatar" aria-hidden="true">{founder.name.slice(0, 1)}</div>
                    <div className="admin-founder-main">
                      <strong>{founder.name}</strong>
                      <span>{founder.email}</span>
                      <div className="progress-meter" aria-label={`${founder.name} progress`}>
                        <span style={{ width: `${founder.progress}%` }} />
                      </div>
                    </div>
                    <div className="admin-founder-facts">
                      <span><strong>{founder.progress}%</strong> Complete</span>
                      <span><strong>{founder.payment?.plan || 'No plan'}</strong> {founder.status}</span>
                    </div>
                  </article>
                ))}
                {filteredFounders.length === 0 && <p className="admin-empty">No founders match your search.</p>}
              </div>
            </section>
          )}

          {activeTab === 'sprint' && (
            <section className="admin-stack">
              <div className="admin-section-heading">
                <span>Sprint tracking</span>
                <h2>Founder progress</h2>
              </div>

              <div className="admin-sprint-grid">
                {founders.map((founder) => (
                  <article className="admin-panel admin-progress-card" key={founder.id}>
                    <div className="admin-progress-top">
                      <div className="profile-avatar" aria-hidden="true">{founder.name.slice(0, 1)}</div>
                      <div>
                        <strong>{founder.name}</strong>
                        <span>{founder.idea ? founder.idea.title : 'No idea submitted'}</span>
                      </div>
                    </div>
                    <div className="admin-progress-body">
                      <div className="admin-progress-label">
                        <span>Sprint completion</span>
                        <strong>{founder.progress}%</strong>
                      </div>
                      <div className="progress-meter" aria-label={`${founder.name} sprint progress`}>
                        <span style={{ width: `${founder.progress}%` }} />
                      </div>
                    </div>
                    <div className="admin-progress-steps">
                      <span className={founder.idea ? 'complete' : ''}>Idea</span>
                      <span className={founder.profile ? 'complete' : ''}>Profile</span>
                      <span className={founder.payment ? 'complete' : ''}>Payment</span>
                    </div>
                  </article>
                ))}
                {founders.length === 0 && <p className="admin-empty">No founder progress is available yet.</p>}
              </div>
            </section>
          )}

          {activeTab === 'access' && (
            <section className="admin-stack">
              <div className="admin-section-heading">
                <span>Founder Access Program</span>
                <h2>Access approval queue</h2>
              </div>

              <div className="admin-access-summary">
                <article>
                  <span>Pending</span>
                  <strong>{pendingIdeas.length}</strong>
                </article>
                <article>
                  <span>Approved</span>
                  <strong>{approvedIdeas.length}</strong>
                </article>
                <article>
                  <span>Total requests</span>
                  <strong>{ideas.length}</strong>
                </article>
              </div>

              <article className="admin-panel admin-access-panel">
                <div className="admin-access-list">
                  {pendingIdeas.map((idea) => (
                    <div className="admin-access-row" key={idea.id}>
                      <div className="admin-access-main">
                        <div className="profile-avatar" aria-hidden="true">{idea.founderName.slice(0, 1)}</div>
                        <div>
                          <div className="admin-card-meta">
                            <strong>{idea.founderName}</strong>
                            <span>{idea.founderEmail}</span>
                            <span>{formatDate(idea.createdAt)}</span>
                          </div>
                          <h3>{idea.title}</h3>
                          <p>{idea.problem}</p>
                          <div className="admin-progress-steps">
                            <span>{idea.stage}</span>
                            <span>{idea.audience}</span>
                            <span>Pending review</span>
                          </div>
                        </div>
                      </div>
                      <div className="admin-review-actions">
                        <button type="button" onClick={() => handleStatusChange(idea.id, 'approved')}>Approve</button>
                        <button type="button" onClick={() => handleStatusChange(idea.id, 'rejected')}>Reject</button>
                      </div>
                    </div>
                  ))}
                  {pendingIdeas.length === 0 && (
                    <p className="admin-empty">No pending access approvals. New founder requests will appear here.</p>
                  )}
                </div>
              </article>
            </section>
          )}

          {activeTab === 'payments' && (
            <section className="admin-stack">
              <div className="admin-section-heading">
                <span>Payments</span>
                <h2>Sprint payment status</h2>
              </div>

              <div className="admin-payment-list">
                {workspace.payments.map((payment) => {
                  const founder = workspace.users.find((user) => user.id === payment.userId);
                  return (
                    <article className="admin-panel admin-payment-card" key={payment.id}>
                      <div className="admin-payment-founder">
                        <div className="profile-avatar" aria-hidden="true">
                          {(founder?.name || payment.payerName || 'P').slice(0, 1)}
                        </div>
                        <div>
                          <strong>{founder?.name || payment.payerName}</strong>
                          <span>{payment.email || founder?.email || 'No email recorded'}</span>
                        </div>
                      </div>
                      <div className="admin-payment-detail">
                        <span>Plan</span>
                        <strong>{payment.plan}</strong>
                      </div>
                      <div className="admin-payment-detail">
                        <span>Amount</span>
                        <strong>{payment.amount}</strong>
                      </div>
                      <div className="admin-payment-detail">
                        <span>Receipt</span>
                        <strong>{payment.receiptId || 'Not issued'}</strong>
                      </div>
                      <StatusBadge status={(payment.status || 'approved').toLowerCase()} />
                    </article>
                  );
                })}
                {workspace.payments.length === 0 && <p className="admin-empty">No payments have been recorded yet.</p>}
              </div>
            </section>
          )}

          {activeTab === 'shortlisted' && (
            <section className="admin-stack">
              <div className="admin-section-heading">
                <span>Shortlisted startups</span>
                <h2>Approved startup list</h2>
              </div>

              <div className="admin-card-list">
                {approvedIdeas.map((idea) => (
                  <article className="admin-panel admin-list-row" key={idea.id}>
                    <div>
                      <strong>{idea.title}</strong>
                      <span>{idea.founderName} - {idea.stage}</span>
                    </div>
                    <StatusBadge status="approved" />
                  </article>
                ))}
                {approvedIdeas.length === 0 && <p className="admin-empty">No startups are shortlisted yet.</p>}
              </div>
            </section>
          )}

          {activeTab === 'settings' && (
            <section className="admin-stack">
              <div className="admin-section-heading">
                <span>Settings</span>
                <h2>Operational preferences</h2>
              </div>

              <article className="admin-panel admin-settings-panel">
                <label>
                  <span>
                    <strong>Founder idea submissions</strong>
                    <small>Allow new founders to submit and update startup ideas.</small>
                  </span>
                  <input type="checkbox" defaultChecked />
                </label>
                <label>
                  <span>
                    <strong>Payment receipts</strong>
                    <small>Show receipt identifiers and payment status in admin views.</small>
                  </span>
                  <input type="checkbox" defaultChecked />
                </label>
                <label>
                  <span>
                    <strong>Sprint progress tracking</strong>
                    <small>Calculate completion from idea, profile, and payment milestones.</small>
                  </span>
                  <input type="checkbox" defaultChecked />
                </label>
              </article>
            </section>
          )}
        </div>
      </section>
    </main>
  );
}
