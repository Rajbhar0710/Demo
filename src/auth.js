const STORAGE_KEY = 'launchpad-admin-workspace';

const seed = {
  users: [
    { id: 'u1', name: 'Asha Rao', email: 'asha@example.com', role: 'founder' },
    { id: 'u2', name: 'Vikram Shah', email: 'vikram@example.com', role: 'founder' },
    { id: 'u3', name: 'Priya Nair', email: 'priya@example.com', role: 'founder' },
    { id: 'u4', name: 'Admin User', email: 'admin@example.com', role: 'admin' }
  ],
  ideas: [
    {
      id: 'i1',
      userId: 'u1',
      title: 'CarbonLens',
      problem: 'SMBs cannot measure their carbon footprint without expensive consultants.',
      audience: 'Mid-size manufacturers',
      stage: 'Prototype',
      goals: 'Onboard 10 pilot customers in 90 days',
      status: 'pending',
      createdAt: '2026-04-12'
    },
    {
      id: 'i2',
      userId: 'u2',
      title: 'TutorLoop',
      problem: 'Tier-2 city students lack affordable 1:1 mentoring.',
      audience: 'Class 9-12 students',
      stage: 'MVP',
      goals: 'Hit 500 paid learners',
      status: 'approved',
      createdAt: '2026-03-28'
    },
    {
      id: 'i3',
      userId: 'u3',
      title: 'ClinicQueue',
      problem: 'Small clinics waste 2+ hrs/day on walk-in queue management.',
      audience: 'Independent clinics',
      stage: 'Idea',
      goals: 'Validate with 25 clinics',
      status: 'pending',
      createdAt: '2026-05-02'
    }
  ],
  profiles: [
    { id: 'p1', userId: 'u1' },
    { id: 'p2', userId: 'u2' }
  ],
  payments: [
    {
      id: 'pay1',
      userId: 'u2',
      plan: 'Sprint Pro',
      amount: '₹14,999',
      receiptId: 'RCPT-2041',
      status: 'approved',
      payerName: 'Vikram Shah',
      email: 'vikram@example.com'
    }
  ]
};

function read() {
  if (typeof window === 'undefined') return seed;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw);
  } catch {
    return seed;
  }
}

function write(workspace) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
}

export function loadAdminWorkspace() {
  return read();
}

export function updateIdeaStatus(ideaId, status) {
  const workspace = read();
  workspace.ideas = workspace.ideas.map((idea) =>
    idea.id === ideaId ? { ...idea, status } : idea
  );
  write(workspace);
  return workspace;
}
