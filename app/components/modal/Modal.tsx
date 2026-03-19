"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ModalHeaderTitle from "./ModalHeaderTitle";
import ModalTabBar from "./ModalTabBar";
import ModalRow from "./ModalRow";
import ModalFooter from "./ModalFooter";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const TABS = [
    "Tab Name",
    "Tab Name",
    "Tab Name",
    "Tab Name",
    "Tab Name",
    "Tab Name",
];

// ─── Per-tab row data (different count per tab) ───
interface RowData {
    id: string; // "tabIndex-rowIndex" to keep unique keys
    columns: string[];
}

const TAB_ROWS: RowData[][] = [
    Array.from({ length: 9 }, (_, i) => ({
        id: `0-${i}`,
        columns: ["Tab Name", "Tab Name", "Tab Name", "Tab Name", "Tab Name", "Tab Name"],
    })),
    Array.from({ length: 5 }, (_, i) => ({
        id: `1-${i}`,
        columns: ["Tab Name", "Tab Name", "Tab Name", "Tab Name", "Tab Name", "Tab Name"],
    })),
    Array.from({ length: 3 }, (_, i) => ({
        id: `2-${i}`,
        columns: ["Tab Name", "Tab Name", "Tab Name", "Tab Name", "Tab Name", "Tab Name"],
    })),
    Array.from({ length: 10 }, (_, i) => ({
        id: `3-${i}`,
        columns: ["Tab Name", "Tab Name", "Tab Name", "Tab Name", "Tab Name", "Tab Name"],
    })),
    Array.from({ length: 6 }, (_, i) => ({
        id: `4-${i}`,
        columns: ["Tab Name", "Tab Name", "Tab Name", "Tab Name", "Tab Name", "Tab Name"],
    })),
    Array.from({ length: 4 }, (_, i) => ({
        id: `5-${i}`,
        columns: ["Tab Name", "Tab Name", "Tab Name", "Tab Name", "Tab Name", "Tab Name"],
    })),
];

export default function Modal({ isOpen, onClose }: ModalProps) {
    const overlayRef = useRef<HTMLDivElement>(null);

    // ─── State ───
    const [toggle1, setToggle1] = useState(true);
    const [toggle2, setToggle2] = useState(true);
    const [activeTab, setActiveTab] = useState(0);
    // Per-tab checked state: Map<tabIndex, Set<rowId>>
    const [checkedByTab, setCheckedByTab] = useState<Map<number, Set<string>>>(() => {
        const map = new Map<number, Set<string>>();
        TAB_ROWS.forEach((rows, tabIdx) => {
            // First row of each tab starts unchecked, rest checked
            map.set(tabIdx, new Set(rows.filter((_, i) => i !== 0).map((r) => r.id)));
        });
        return map;
    });

    // Current tab's rows & checked set
    const currentRows = TAB_ROWS[activeTab];
    const currentChecked = checkedByTab.get(activeTab) ?? new Set<string>();

    // ─── Derived select-all state ───
    const selectAllVariant = useMemo(() => {
        if (currentChecked.size === 0) return "unchecked" as const;
        if (currentChecked.size === currentRows.length) return "checked" as const;
        return "mixed" as const;
    }, [currentChecked, currentRows]);

    const handleToggleRow = useCallback(
        (id: string) => {
            setCheckedByTab((prev) => {
                const next = new Map(prev);
                const set = new Set(next.get(activeTab) ?? []);
                if (set.has(id)) set.delete(id);
                else set.add(id);
                next.set(activeTab, set);
                return next;
            });
        },
        [activeTab],
    );

    const handleSelectAll = useCallback(() => {
        setCheckedByTab((prev) => {
            const next = new Map(prev);
            const current = next.get(activeTab) ?? new Set<string>();
            if (current.size > 0) {
                next.set(activeTab, new Set());
            } else {
                next.set(activeTab, new Set(currentRows.map((r) => r.id)));
            }
            return next;
        });
    }, [activeTab, currentRows]);

    // Close on Escape key
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [isOpen, onClose]);

    // Close on overlay click
    const handleOverlayClick = (e: React.MouseEvent) => {
        if (e.target === overlayRef.current) onClose();
    };

    if (!isOpen) return null;

    return (
        <div
            ref={overlayRef}
            onClick={handleOverlayClick}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-[24px]"
        >
            {/* Modal container */}
            <div className="flex h-[90vh] w-full max-w-[1152px] min-w-[320px] flex-col rounded-[12px] bg-[var(--modal-body-background)]">
                {/* ─── Header ─── */}
                <div
                    className="flex w-full shrink-0 flex-col items-center gap-[24px] rounded-t-[12px] bg-[var(--modal-header-background)] px-[24px] pt-[24px]"
                    style={{
                        boxShadow: "0px 4px 6px 0px rgba(0,0,0,0.06)",
                    }}
                >
                    <ModalHeaderTitle
                        title="Header Name H1"
                        description="Modal Explanation"
                        onClose={onClose}
                        toggle1={toggle1}
                        toggle2={toggle2}
                        onToggle1={() => setToggle1((v) => !v)}
                        onToggle2={() => setToggle2((v) => !v)}
                    />
                    <ModalTabBar
                        tabs={TABS}
                        activeTabIndex={activeTab}
                        onTabChange={setActiveTab}
                        selectAllVariant={selectAllVariant}
                        onSelectAll={handleSelectAll}
                    />
                </div>

                {/* ─── Body (scrollable) ─── */}
                <div className="modal-body-scroll flex flex-1 flex-col gap-[12px] overflow-y-auto py-[12px]">
                    {currentRows.map((row) => (
                        <ModalRow
                            key={row.id}
                            columns={row.columns}
                            isChecked={currentChecked.has(row.id)}
                            onToggleCheck={() => handleToggleRow(row.id)}
                        />
                    ))}
                </div>

                {/* ─── Footer ─── */}
                <ModalFooter onSecondaryClick={onClose} />
            </div>
        </div>
    );
}
