export default function AdminPage() {
  return (
    <div className="min-h-screen bg-brand-background p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-brand-muted mb-8">GAMEVERSE Administration Panel</p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: 'Users', value: '—', desc: 'Total registered' },
            { title: 'Tournaments', value: '—', desc: 'Active' },
            { title: 'Reports', value: '—', desc: 'Pending' },
            { title: 'Posts', value: '—', desc: 'Today' },
          ].map((stat) => (
            <div key={stat.title} className="card">
              <p className="text-sm text-brand-muted">{stat.title}</p>
              <p className="text-3xl font-bold mt-1">{stat.value}</p>
              <p className="text-xs text-brand-muted mt-1">{stat.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="card">
            <h2 className="font-semibold mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <button className="btn-outline w-full text-left text-sm">Manage Users</button>
              <button className="btn-outline w-full text-left text-sm">Manage Tournaments</button>
              <button className="btn-outline w-full text-left text-sm">Review Reports</button>
              <button className="btn-outline w-full text-left text-sm">Manage Achievements</button>
              <button className="btn-outline w-full text-left text-sm">Platform Announcements</button>
            </div>
          </div>
          <div className="card">
            <h2 className="font-semibold mb-4">Roles</h2>
            <ul className="space-y-2 text-sm text-brand-muted">
              <li>• Super Admin — full access</li>
              <li>• Admin — manage content & users</li>
              <li>• Moderator — moderate posts & reports</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
