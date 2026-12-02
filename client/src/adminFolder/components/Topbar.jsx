
import { useState } from "react";
import {
  Search,
  Bell,
  ChevronDown,
  Command,
  LogOut,
  UserRound,
  Settings,
} from "lucide-react";

export default function Topbar({
  breadcrumb = "Admin account",
  adminName = "Symmon Saputil",
  branch = "Main branch",
  adminRole = "Admin",
}) {
  const [search, setSearch] = useState("");
  const [showProfile, setShowProfile] = useState(false);

  return (
    <header className="relative z-30 flex h-[58px] w-full items-center justify-between border-b border-[#E9E9EF] bg-white px-5 lg:px-6">

      {/* Left: Breadcrumb */}
      <div className="flex min-w-0 items-center gap-2 text-[11px]">
        <span className="text-[#92929E]">Workspace</span>

        <span className="text-[#C5C5CF]">/</span>

        <span className="truncate font-semibold text-[#292968]">
          {breadcrumb}
        </span>
      </div>

      {/* Right: Search, Notifications and Profile */}
      <div className="flex items-center gap-4">

        {/* Search */}
        <div className="hidden h-[34px] w-[220px] items-center gap-2 rounded-md border border-[#EEEEF2] bg-[#F8F8FA] px-3 md:flex lg:w-[260px]">
          <Search size={14} className="shrink-0 text-[#92929E]" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search anything..."
            className="min-w-0 flex-1 bg-transparent text-[10px] text-[#292968] outline-none placeholder:text-[#A0A0AB]"
          />

          <div className="flex shrink-0 items-center gap-1 text-[9px] text-[#A0A0AB]">
            <Command size={10} />
            <span>K</span>
          </div>
        </div>

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-8 w-8 items-center justify-center rounded-md text-[#292968] transition hover:bg-[#F5F5FA]"
        >
          <Bell size={16} strokeWidth={1.8} />

          <span className="absolute right-[7px] top-[5px] h-[6px] w-[6px] rounded-full border border-white bg-[#F5B82E]" />
        </button>

        {/* Admin Badge */}
        <span className="hidden rounded-sm bg-[#F0EFF8] px-2.5 py-1.5 text-[10px] font-semibold text-[#292968] sm:block">
          {adminRole}
        </span>

        {/* Profile */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-3 rounded-md px-1 py-1 transition hover:bg-[#F8F8FA]"
          >
            <div className="hidden text-left sm:block">
              <p className="text-[10px] font-semibold leading-4 text-[#292968]">
                {adminName}
              </p>

              <p className="text-[9px] leading-3 text-[#A0A0AB]">
                {branch}
              </p>
            </div>

            <ChevronDown
              size={14}
              className={`text-[#77778A] transition-transform ${
                showProfile ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Profile Dropdown */}
          {showProfile && (
            <div className="absolute right-0 top-11 w-44 rounded-lg border border-[#EEEEF2] bg-white p-2 shadow-lg">
              <div className="border-b border-[#EEEEF2] px-3 py-2">
                <p className="text-[11px] font-semibold text-[#292968]">
                  {adminName}
                </p>
                <p className="text-[10px] text-[#9999A8]">
                  {adminRole}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowProfile(false)}
                className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-[11px] text-[#55556D] hover:bg-[#F5F5FA]"
              >
                <UserRound size={14} />
                My Account
              </button>

              <button
                type="button"
                onClick={() => setShowProfile(false)}
                className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-[11px] text-[#55556D] hover:bg-[#F5F5FA]"
              >
                <Settings size={14} />
                Settings
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowProfile(false);
                  console.log("Logout clicked");
                }}
                className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-[11px] text-red-500 hover:bg-red-50"
              >
                <LogOut size={14} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
