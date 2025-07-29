"use client";

import { CloseButton, Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useState } from "react";

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

export default function Modal({
  button,
  children,
  className = "",
  title,
}: Readonly<{
  button: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  title?: string | React.ReactNode;
}>) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Physical button put in the page */}
      <button className="cursor-pointer" onClick={() => setIsOpen(true)}>
        {button}
      </button>

      {/* Actual modal */}
      <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50">
        <DialogBackdrop className="fixed inset-0 bg-black/50" />
        <div className="fixed inset-0 flex w-screen items-center justify-center">
          <DialogPanel className={classNames("overflow-y-auto p-4 gap-4", className)}>
            <div className="sticky flex w-full items-center justify-between mb-4">
              <DialogTitle>{title}</DialogTitle>
              <CloseButton>
                <XMarkIcon className="cursor-pointer size-10" />
              </CloseButton>
            </div>
            {children}
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
}
