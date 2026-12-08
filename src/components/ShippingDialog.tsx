import { CloseButton, Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { useState } from "react";
import { Button } from "./Button";

// A dialog from an installed package (Headless UI); its close button comes from the package too.
export function ShippingDialog() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>Shipping info</Button>
      <Dialog open={open} onClose={() => setOpen(false)} className="relative z-10">
        <div className="fixed inset-0 flex items-center justify-center bg-ink/40 p-4">
          <DialogPanel className="max-w-sm rounded-card bg-surface p-6 text-ink">
            <DialogTitle className="text-lg font-semibold">Shipping</DialogTitle>
            <p className="mt-2 text-sm">Orders ship within two working days.</p>
            <CloseButton className="mt-4 rounded-md bg-primary px-4 py-2 text-surface">Close</CloseButton>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
}
