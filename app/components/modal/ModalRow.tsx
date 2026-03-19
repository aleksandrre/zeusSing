import { Checkbox, RoundButton } from "../ui";

interface ModalRowProps {
    columns: string[];
    isChecked?: boolean;
    onToggleCheck?: () => void;
}

export default function ModalRow({
    columns,
    isChecked = false,
    onToggleCheck,
}: ModalRowProps) {
    return (
        <div className="w-full max-w-[1152px] min-w-[320px] px-[24px]">
            <div className="flex h-[48px] w-full items-center">
                <div
                    className="flex flex-1 items-center gap-[24px] h-full rounded-[6px] bg-[var(--modal-body-in-the-body-background)] px-[12px]"
                    style={{
                        boxShadow:
                            "-2px -2px 6px 0px rgba(0,0,0,0.04), 2px 2px 6px 0px rgba(0,0,0,0.04)",
                    }}
                >
                    {/* Checkbox */}
                    <Checkbox variant={isChecked ? "checked" : "unchecked"} onClick={onToggleCheck} />

                    {/* Column values */}
                    <div className="flex flex-1 items-center min-w-[272px] h-[48px]">
                        {columns.map((col, index) => (
                            <div
                                key={index}
                                className="flex flex-1 items-center h-full min-w-[96px] pl-[6px]"
                            >
                                <span className="flex-1 truncate text-[12px] font-normal leading-normal text-[var(--secondary-button-text)]">
                                    {col}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Action button */}
                    <div className="flex w-[192px] shrink-0 items-center justify-end">
                        <RoundButton
                            label="Button"
                            variant="secondary"
                            className="w-full max-w-[144px] min-w-[144px]"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
