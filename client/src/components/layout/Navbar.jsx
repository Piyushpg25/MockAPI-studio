
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { Menu, ChevronRight, UserRound } from "lucide-react";

const pageTitles = {
  "/dashboard": "Overview",
  "/dashboard/endpoints": "Endpoints",
  "/dashboard/collections": "Collections",
};

export default function Navbar({ onMenuClick }) {
  const user = useSelector((state) => state.auth.user);
  const location = useLocation();

  const pageTitle = pageTitles[location.pathname] || "Workspace";

  const userInitial = user?.name
    ? user.name.charAt(0).toUpperCase()
    : "D";

  return (
    <header className="sticky top-0 z-30 flex h-(--header-height) shrink-0 items-center justify-between border-b border-mist bg-paper px-4 sm:px-6 lg:px-8">

      {/* Left Section */}
      <div className="flex min-w-0 items-center gap-3">

        {/* Mobile Menu */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-stone transition-colors hover:bg-ivory hover:text-obsidian lg:hidden"
        >
          <Menu size={21} />
        </button>

        {/* Breadcrumb */}
        <div className="flex min-w-0 items-center gap-2">
          <span className="hidden text-sm text-stone sm:block">
            Workspace
          </span>

          <ChevronRight
            size={15}
            className="hidden shrink-0 text-stone sm:block"
          />

          <h2 className="truncate font-display text-base font-semibold text-obsidian">
            {pageTitle}
          </h2>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex shrink-0 items-center gap-3 sm:gap-4">

        {/* User Profile */}
        <div className="flex items-center gap-3 border-l border-mist pl-3 sm:pl-4">

          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-graphite text-sm font-semibold text-acid">
            {user ? userInitial : <UserRound size={17} />}
          </div>

          <div className="hidden min-w-0 sm:block">
            <p className="max-w-36 truncate text-sm font-semibold text-obsidian">
              {user?.name || "Developer"}
            </p>

            <p className="max-w-36 truncate text-xs text-stone">
              {user?.email || "Workspace account"}
            </p>
          </div>

        </div>
      </div>
    </header>
  );
}
