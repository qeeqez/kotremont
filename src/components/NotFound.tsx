import { Link } from '@tanstack/react-router'

export function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4 p-8 text-center bg-gray-50">
      <h1 className="text-4xl font-black text-gray-900">404</h1>
      <p className="text-xl text-gray-600">Страница не найдена</p>
      <Link
        to="/"
        className="px-6 py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors font-medium"
      >
        Вернуться на главную
      </Link>
    </div>
  )
}
