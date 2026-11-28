export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-blue-900">
      <main className="max-w-7xl mx-auto p-8">
        {children}
      </main>
    </div>
  )
}
