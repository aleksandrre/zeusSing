import { Checkbox, RoundButton } from "../ui";

interface ModalTabBarProps {
    tabs: string[];
    activeTabIndex: number;
    onTabChange?: (index: number) => void;
    selectAllVariant: "unchecked" | "checked" | "mixed";
    onSelectAll: () => void;
}

export default function ModalTabBar({
    tabs,
    activeTabIndex,
    onTabChange,
    selectAllVariant,
    onSelectAll,
}: ModalTabBarProps) {
    return (
        <div className="flex w-full items-center px-[12px]">
            {/* Checkbox (select all) */}
            <div className="flex h-[48px] items-center shrink-0 border-b-[3px] border-solid border-[var(--neutral-dark)]">
                <Checkbox variant={selectAllVariant} onClick={onSelectAll} />
            </div>

            {/* Gap spacer with border */}
            <div className="w-[24px] h-[48px] border-b-[3px] border-solid border-[var(--neutral-dark)]" />

            {/* Tab items */}
            <div className="flex flex-1 items-center min-w-[272px]">
                {tabs.map((tab, index) => {
                    const isActive = index === activeTabIndex;
                    return (
                        <button
                            key={index}
                            type="button"
                            onClick={() => onTabChange?.(index)}
                            className={`
                                flex h-[48px] flex-1 items-center min-w-[96px] pl-[6px] cursor-pointer
                                border-b-[3px] border-solid
                                ${isActive ? "border-[var(--primary-button-stroke)]" : "border-[var(--neutral-dark)]"}
                            `}
                        >
                            <span
                                className={`
                  flex-1 truncate text-left text-[12px] leading-normal
                  ${isActive
                                        ? "font-semibold text-[var(--primary-button-text)]"
                                        : "font-normal text-[var(--secondary-button-text)]"
                                    }
                `}
                            >
                                {tab}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Gap spacer with border */}
            <div className="w-[24px] h-[48px] border-b-[3px] border-solid border-[var(--neutral-dark)]" />

            {/* Action button */}
            <div className="flex h-[48px] w-[192px] shrink-0 items-center justify-end border-b-[3px] border-solid border-[var(--neutral-dark)]">
                <RoundButton label="Button" variant="secondary" className="w-full max-w-[144px] min-w-[144px]" />
            </div>
        </div>
    );
}
