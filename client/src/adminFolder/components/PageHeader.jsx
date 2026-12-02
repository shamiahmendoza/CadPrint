
import { Download, Plus } from "lucide-react";
import Button from "./Button";

export default function PageHeader({
  title,
  subtitle,
  dateLabel,
  actionLabel,
  onDateClick,
  onActionClick,
}) {
  return (
    <div className="flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between lg:px-8">

      {/* Page Title */}
      <div>
        <h1 className="text-[22px] font-bold leading-tight text-[#25253A]">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-1 text-[11px] text-[#92929E]">
            {subtitle}
          </p>
        )}
      </div>

      {/* Page Actions */}
      <div className="flex flex-wrap items-center gap-2">

        {dateLabel && (
          <Button
            variant="outline"
            size="md"
            icon={Download}
            onClick={onDateClick}
          >
            {dateLabel}
          </Button>
        )}

        {actionLabel && (
          <Button
            variant="primary"
            size="md"
            icon={Plus}
            onClick={onActionClick}
          >
            {actionLabel}
          </Button>
        )}

      </div>
    </div>
  );
}
