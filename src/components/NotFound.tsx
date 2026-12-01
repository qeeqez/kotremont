import {Link} from "@tanstack/react-router";

export function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4 p-8 text-center bg-background">
      <h1 className="text-4xl font-black text-surface-dark">404</h1>
      <p className="text-xl text-border-dark">Страница не найдена</p>
      <Link to="/" className="px-6 py-3 text-white bg-primary rounded-lg hover:bg-primary-hover transition-colors font-medium">
        Вернуться на главную
      </Link>
    </div>
  );
}
