import { CloseButton, Toggle } from "../ui";
import ModalIcon from "./ModalIcon";

interface ModalHeaderTitleProps {
    title: string;
    description: string;
    onClose: () => void;
    toggle1: boolean;
    toggle2: boolean;
    onToggle1: () => void;
    onToggle2: () => void;
}

export default function ModalHeaderTitle({
    title,
    description,
    onClose,
    toggle1,
    toggle2,
    onToggle1,
    onToggle2,
}: ModalHeaderTitleProps) {
    return (
        <div className="flex w-full items-start justify-between">
            <div className="flex flex-1 items-start gap-[9px] min-h-[34px]">
                <div className="flex h-[34px] w-[24px] shrink-0 items-start justify-center pt-[2px]">
                    <ModalIcon />
                </div>

                <div className="flex flex-1 flex-col gap-[2px]">
                    <h2 className="text-[14px] font-semibold mb-[2px] leading-normal text-[var(--modal-header-text-h1)]">
                        {title}
                    </h2>
                    <p className="text-[12px] font-normal leading-normal text-[var(--modal-header-text-h2)]">
                        {description}
                    </p>
                </div>

                <div className="flex items-center gap-[126px] mr-[70px]">
                    <Toggle isOn={toggle1} onToggle={onToggle1} />
                    <Toggle isOn={toggle2} onToggle={onToggle2} />
                </div>
            </div>

            <CloseButton onClick={onClose} />
        </div>
    );
}
