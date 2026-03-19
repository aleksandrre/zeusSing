interface CloseButtonProps {
    onClick?: () => void;
    className?: string;
}

export default function CloseButton({ onClick, className = "" }: CloseButtonProps) {
    return (
        <button
            onClick={onClick}
            className={`flex size-[34px] shrink-0 items-start justify-center rounded-[6px] bg-[var(--secondary-button-background)] shadow-[
        -2px_0px_18px_0px_rgba(0,0,0,0.02),
        2px_0px_18px_0px_rgba(0,0,0,0.02),
        0px_2px_18px_0px_rgba(0,0,0,0.02),
        0px_-2px_18px_0px_rgba(0,0,0,0.02)
      ] cursor-pointer transition-opacity hover:opacity-80 ${className}`}
            aria-label="Close"
            type="button"
        >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="2" height="16" rx="1" transform="matrix(-0.707822 0.706391 -0.707822 -0.706391 14.3665 12.9508)" fill="var(--neutral-button-text)" />
                <rect width="16" height="2" rx="1" transform="matrix(-0.707822 0.706391 -0.707822 -0.706391 14.3665 3.05126)" fill="var(--neutral-button-text)" />
            </svg>

        </button>
    );
}
