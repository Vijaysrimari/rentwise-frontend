function PageHeader({ title, subtitle }) {
  return (
    <header className="mb-6 fade-up">
      <h1 className="text-2xl font-semibold text-brand-900 sm:text-3xl">{title}</h1>
      {subtitle ? <p className="mt-1 text-sm text-slate-600 sm:text-base">{subtitle}</p> : null}
    </header>
  )
}

export default PageHeader
