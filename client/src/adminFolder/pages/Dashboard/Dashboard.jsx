
import { useState } from "react";
import { CalendarDays } from "lucide-react";
import AdminLayout from "../../layouts/AdminLayout";

export default function Dashboard() {
  const [dateRange] = useState("Nov 1 – 19, 2026");

  const handleCreateOrder = () => {
    console.log("Create order clicked");

    // Later: Navigate to the Create Order page.
  };

  const handleDateClick = () => {
    console.log("Date range clicked");

    // Later: Open a date range picker.
  };

  return (
    <AdminLayout
      activeItem="Dashboard"
      breadcrumb="Admin account"

      pageTitle="Dashboard"
      pageSubtitle="Thursday, 19 November 2026 · Here's how your business is doing."

      dateLabel={dateRange}
      actionLabel="Create order"

      onDateClick={handleDateClick}
      onActionClick={handleCreateOrder}
    >
      {/* Dashboard Content */}
      <div className="p-6 lg:p-8">

        {/* Add dashboard cards and charts here */}

      </div>

    </AdminLayout>
  );
}
