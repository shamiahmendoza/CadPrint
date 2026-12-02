
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import PageHeader from "../components/PageHeader";

export default function AdminLayout({
  children,
  activeItem = "Dashboard",
  breadcrumb = "Admin account",

  // Page heading properties
  pageTitle,
  pageSubtitle,
  dateLabel,
  actionLabel,
  onDateClick,
  onActionClick,
}) {
  return (
    <div className="min-h-screen bg-[#F5F5FA]">

      {/* Sidebar */}
      <Sidebar
        activeItem={activeItem}
        adminName="Symmon Saputil"
        adminRole="Administrator"
      />

      {/* Main Workspace */}
      <div className="min-h-screen lg:ml-[260px]">

        <div className="sticky top-0 z-30 bg-[#F5F5FA]">
          {/* Top Navigation */}
          <Topbar
            breadcrumb={breadcrumb}
            adminName="Symmon Saputil"
            branch="Main branch"
            adminRole="Admin"
          />

          {/* Reusable Page Header */}
          {pageTitle && (
            <PageHeader
              title={pageTitle}
              subtitle={pageSubtitle}
              dateLabel={dateLabel}
              actionLabel={actionLabel}
              onDateClick={onDateClick}
              onActionClick={onActionClick}
            />
          )}
        </div>

        {/* Page Content */}
        <main className="min-h-[calc(100vh-58px)]">
          {children}
        </main>

      </div>
    </div>
  );
}
