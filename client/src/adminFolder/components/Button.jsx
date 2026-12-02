
import { LoaderCircle } from "lucide-react";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  icon: Icon,
  onClick,
  type = "button",
  disabled = false,
  loading = false,
  className = "",
}) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50";

  const variants = {
    primary:
      "bg-[#FFD43B] text-[#292968] hover:bg-[#F2C52D]",
    secondary:
      "bg-[#292968] text-white hover:bg-[#393979]",
    outline:
      "border border-[#E5E5EC] bg-white text-[#292968] hover:bg-[#F8F8FA]",
    ghost:
      "bg-transparent text-[#292968] hover:bg-[#F0EFF8]",
    danger:
      "bg-red-500 text-white hover:bg-red-600",
  };

  const sizes = {
    sm: "h-8 px-3 text-[11px]",
    md: "h-9 px-4 text-xs",
    lg: "h-11 px-5 text-sm",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        ${baseStyles}
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
    >
      {loading ? (
        <LoaderCircle size={15} className="animate-spin" />
      ) : (
        Icon && <Icon size={14} strokeWidth={2} />
      )}

      {children}
    </button>
  );
}
