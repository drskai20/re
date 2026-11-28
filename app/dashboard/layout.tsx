import Link from 'next/link'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <Link href="/dashboard" className="font-bold text-xl text-indigo-600">
                  PropTech OS
                </Link>
              </div>
              <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-4">
                <Link href="/dashboard" className="text-sm font-medium text-gray-600 hover:text-indigo-600">
                  Dashboard
                </Link>
                <Link href="/dashboard/analytics" className="text-sm font-medium text-gray-600 hover:text-indigo-600">
                  Analytics
                </Link>
                <Link href="/dashboard/properties" className="text-sm font-medium text-gray-600 hover:text-indigo-600">
                  Properties
                </Link>
                <Link href="/dashboard/whatsapp-templates" className="text-sm font-medium text-gray-600 hover:text-indigo-600">
                  WhatsApp Templates
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  )
}