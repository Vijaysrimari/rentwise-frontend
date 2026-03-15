function StatCard({ label, value, icon: Icon, trend }) {
  return (
    <article className="glass-card fade-up p-5 transition hover:-translate-y-0.5 hover:shadow-soft">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        {Icon ? (
          <div className="rounded-xl bg-brand-50 p-2 text-brand-700">
            <Icon size={18} />
          </div>
        ) : null}
      </div>
      <p className="mt-4 text-3xl font-semibold text-brand-900">{value}</p>
      {trend ? <p className="mt-2 text-xs text-brand-700">{trend}</p> : null}
    </article>
  )
}

export default StatCard
