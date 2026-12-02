
import { useState } from "react";
import logo from "../assets/images/cadprint-logo.png"
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  Printer,
  CreditCard,
  Package,
  Truck,
  ShoppingCart,
  CalendarDays,
  Clock,
  Wallet,
  Receipt,
  BookOpen,
  ChartNoAxesColumn,
  Bell,
  ShieldCheck,
  History,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";

const navigation = [
  {
    section: "OVERVIEW",
    items: [
      { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    ],
  },
  {
    section: "PRINTING OPERATIONS",
    items: [
      { name: "Orders", icon: ClipboardList, path: "/orders" },
      { name: "Customers", icon: Users, path: "/customers" },
      { name: "Printing Services", icon: Printer, path: "/printing-services" },
      { name: "Payments & Refunds", icon: CreditCard, path: "/payments" },
    ],
  },
  {
    section: "INVENTORY & PURCHASING",
    items: [
      { name: "Inventory", icon: Package, path: "/inventory" },
      { name: "Suppliers", icon: Truck, path: "/suppliers" },
      { name: "Purchase Orders", icon: ShoppingCart, path: "/purchase-orders" },
    ],
  },
  {
    section: "EMPLOYEE MANAGEMENT",
    items: [
      { name: "Employees", icon: Users, path: "/employees" },
      { name: "Attendance", icon: Clock, path: "/attendance" },
      { name: "Work Schedules", icon: CalendarDays, path: "/work-schedules" },
      { name: "Payroll", icon: Wallet, path: "/payroll" },
    ],
  },
  {
    section: "FINANCE",
    items: [
      { name: "Cash Management", icon: BookOpen, path: "/cash-management" },
      { name: "Expenses", icon: Receipt, path: "/expenses" },
      { name: "Check Ledger", icon: ClipboardList, path: "/check-ledger" },
    ],
  },
  {
    section: "SYSTEM MANAGEMENT",
    items: [
      { name: "Reports", icon: ChartNoAxesColumn, path: "/reports" },
      { name: "Notifications", icon: Bell, path: "/notifications", badge: 0},
      { name: "User Management", icon: ShieldCheck, path: "/user-management" },
      { name: "Activity Logs", icon: History, path: "/activity-logs" },
      { name: "Settings", icon: Settings, path: "/settings" },
    ],
  },
];

export default function Sidebar({
  activeItem = "Dashboard",
  adminName = "Admin Name",
  adminRole = "Administrator",
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed left-4 top-4 z-40 rounded-lg bg-[#292968] p-2 text-white shadow-lg lg:hidden"
        aria-label="Open navigation"
      >
        <Menu size={22} />
      </button>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed left-0 top-0 z-50 flex h-screen w-[260px]
          flex-col bg-[#292968] text-white
          transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-4 pb-5 pt-5">
          <div className="flex items-center gap-3">
            <img
              src={logo} alt="CADPRINT Logo"
              className="h-[62px] w-[62px] rounded-md object-contain"
            />

            <div>
              <p className="text-[10px] font-bold tracking-wider">
                ADMIN
              </p>
              <p className="text-[10px] font-bold tracking-wider">
                WORKSPACE
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="text-white lg:hidden"
            aria-label="Close navigation"
          >
            <X size={21} />
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="sidebar-scrollbar-hidden flex-1 overflow-y-auto px-2 pb-4">
          {navigation.map((group) => (
            <div key={group.section} className="mb-4">
              <p className="mb-2 px-3 text-[9px] font-semibold tracking-wider text-[#A9A9CC]">
                {group.section}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeItem === item.name;

                  return (
                    <a
                      key={item.name}
                      href={item.path}
                      onClick={() => setIsOpen(false)}
                      className={`
                        flex min-h-[34px] items-center gap-3
                        rounded-md px-3 py-2 text-[12px]
                        font-medium transition-all
                        ${
                          isActive
                            ? "bg-[#FFD43B] text-[#292968]"
                            : "text-[#E0E0F0] hover:bg-[#393979] hover:text-white"
                        }
                      `}
                    >
                      <Icon size={15} strokeWidth={1.8} />

                      <span className="flex-1">{item.name}</span>

                      {item.badge && (
                        <span className="flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#49498B] px-1 text-[10px] font-bold text-white">
                          {item.badge}
                        </span>
                      )}
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Admin Profile */}
        <div className="border-t border-white/10 p-3">
          <div className="flex items-center gap-3 rounded-lg bg-[#353575] px-3 py-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F7D34B] text-sm font-bold text-[#292968]">
              {adminName.charAt(0).toUpperCase()}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-semibold">
                {adminName}
              </p>
              <p className="text-[10px] text-[#BDBDDA]">
                {adminRole}
              </p>
            </div>

            <button
              onClick={() => console.log("Logout clicked")}
              className="text-[#D8D8EA] hover:text-[#FFD43B]"
              aria-label="Logout"
            >
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
