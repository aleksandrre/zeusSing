"use client";

import { useState } from "react";
import { Modal } from "./components/modal";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main className="flex flex-1 items-center justify-center">
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        className="rounded-[22px] border border-solid border-[var(--primary-button-stroke)] bg-[var(--primary-button-background)] px-[24px] py-[10px] text-[14px] font-medium text-[var(--primary-button-text)] shadow-[
          -4px_0px_12px_0px_rgba(0,0,0,0.03),
          4px_0px_12px_0px_rgba(0,0,0,0.03),
          0px_4px_12px_0px_rgba(0,0,0,0.03),
          0px_-4px_12px_0px_rgba(0,0,0,0.03)
        ] cursor-pointer transition-opacity hover:opacity-80"
      >
        Open Modal
      </button>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  );
}
