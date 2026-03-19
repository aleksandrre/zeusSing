interface RoundButtonProps {
    label: string;
    variant?: "primary" | "secondary";
    size?: "small" | "medium";
    className?: string;
    onClick?: () => void;
}

export default function RoundButton({
    label,
    variant = "secondary",
    size = "small",
    className = "",
    onClick,
}: RoundButtonProps) {
    const isPrimary = variant === "primary";
    const heightClass = size === "medium" ? "h-[36px]" : "h-[24px]";

    return (
        <button
            type="button"
            onClick={onClick}
            className={`
        flex items-center justify-center rounded-[22px] p-[6px]
        shadow-[0px_-4px_12px_0px_rgba(0,0,0,0.03),0px_4px_12px_0px_rgba(0,0,0,0.03),-4px_0px_12px_0px_rgba(0,0,0,0.03),4px_0px_12px_0px_rgba(0,0,0,0.03)]
        cursor-pointer transition-opacity hover:opacity-80
        ${heightClass}
        ${isPrimary
                    ? "border border-solid border-[var(--primary-button-stroke)] bg-[var(--primary-button-background)]"
                    : "bg-[var(--secondary-button-background)]"
                }
        ${className}
      `}
        >
            <span
                className={`flex-1 text-center text-[12px] font-medium leading-none ${isPrimary
                        ? "text-[var(--primary-button-text)]"
                        : "text-[var(--secondary-button-text)]"
                    }`}
            >
                {label}
            </span>
        </button>
    );
}
