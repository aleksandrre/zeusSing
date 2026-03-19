interface CheckboxProps {
    variant?: "unchecked" | "checked" | "mixed";
    className?: string;
    onClick?: () => void;
}

export default function Checkbox({
    variant = "unchecked",
    className = "",
    onClick,
}: CheckboxProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`relative size-[24px] shrink-0 cursor-pointer ${className}`}
            role="checkbox"
            aria-checked={variant === "mixed" ? "mixed" : variant === "checked"}
        >
            {/* Box background */}
            <div className="absolute inset-0 rounded-[6px] border-[0.3px] border-solid border-[var(--neutral-button-text)] bg-[var(--secondary-button-background)]" />

            {/* Checkmark icon */}
            {variant === "checked" && (
                <svg
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                    width="10"
                    height="9"
                    viewBox="0 0 10 9"
                    fill="none"
                >
                    <path
                        d="M1 4.5L3.5 7L9 1"
                        stroke="#16DB2A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            )}

            {/* Mixed/minus icon */}
            {variant === "mixed" && (
                <svg
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                    width="8"
                    height="2"
                    viewBox="0 0 8 2"
                    fill="none"
                >
                    <rect width="8" height="4" rx="1" fill="#16DB2A" />
                </svg>
            )}
        </button>
    );
}
