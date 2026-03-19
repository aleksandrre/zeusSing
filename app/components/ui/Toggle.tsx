interface ToggleProps {
    isOn?: boolean;
    className?: string;
    onToggle?: () => void;
}

export default function Toggle({ isOn = true, className = "", onToggle }: ToggleProps) {
    return (
        <button
            type="button"
            onClick={onToggle}
            className={`flex w-[72px] items-center justify-center cursor-pointer ${className}`}
            role="switch"
            aria-checked={isOn}
        >
            <div
                className={`flex h-[24px] flex-1 items-center rounded-[22px] border-[0.5px] border-solid px-[2px] py-[6px] ${isOn
                        ? "border-[var(--primary-button-stroke)] bg-[var(--primary-button-background)]"
                        : "border-[var(--neutral-button-text)] bg-[var(--secondary-button-background)]"
                    }`}
            >
                {/* Circle */}
                <div
                    className={`size-[18px] shrink-0 rounded-full ${isOn ? "bg-[var(--primary-button-stroke)]" : "bg-[var(--neutral-button-text)]"
                        }`}
                />

                {/* Label */}
                <span
                    className={`flex-1 text-center text-[12px] font-medium leading-none ${isOn
                            ? "text-[var(--primary-button-text)]"
                            : "text-[var(--neutral-button-text)]"
                        }`}
                >
                    {isOn ? "On" : "Off"}
                </span>
            </div>
        </button>
    );
}
