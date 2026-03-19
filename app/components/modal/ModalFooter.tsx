import { RoundButton } from "../ui";

interface ModalFooterProps {
    onPrimaryClick?: () => void;
    onSecondaryClick?: () => void;
    primaryLabel?: string;
    secondaryLabel?: string;
}

export default function ModalFooter({
    onPrimaryClick,
    onSecondaryClick,
    primaryLabel = "Button",
    secondaryLabel = "Button",
}: ModalFooterProps) {
    return (
        <div
            className="flex w-full max-w-[1152px] min-w-[320px] flex-wrap items-center justify-center gap-[36px] rounded-b-[12px] bg-[var(--modal-footer-background)] p-[24px]"
            style={{
                boxShadow: "0px -4px 6px 0px rgba(0,0,0,0.06)",
            }}
        >
            <RoundButton
                label={primaryLabel}
                variant="primary"
                size="medium"
                onClick={onPrimaryClick}
                className="min-w-[144px] max-w-[240px] flex-1"
            />
            <RoundButton
                label={secondaryLabel}
                variant="secondary"
                size="medium"
                onClick={onSecondaryClick}
                className="min-w-[144px] max-w-[240px] flex-1"
            />
        </div>
    );
}
