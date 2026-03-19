
const Header = () => {
  return (
    <header className="w-full bg-white shadow-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        {/* Logo izquierda */}
        <div className="text-xl font-semibold tracking-tight text-gray-900">
          Crypto<span className="text-indigo-600">Tracker</span>
        </div>

        {/* Menú derecha */}
        <nav className="flex items-center gap-6 text-sm font-medium text-gray-600">
          <button className="transition-colors hover:text-gray-900">
            Overview
          </button>
          <button className="text-gray-900 underline-offset-4 hover:text-indigo-600 hover:underline">
            Watchlist
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
