import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-indigo-900 mb-4">PropTech OS</h1>
        <p className="text-gray-600 mb-8">Real Estate Property Management Platform</p>
        <div className="flex gap-4 justify-center">
          <Link href="/dashboard" className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
            Go to Dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}
