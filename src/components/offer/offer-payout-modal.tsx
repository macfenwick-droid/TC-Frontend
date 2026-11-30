"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { AlertCircle, ShieldCheck } from "lucide-react";
import { Cta } from "@/components/brand/cta";
import { PayoutMethodPicker, resolvePayoutId } from "@/components/portal/payout-method-picker";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { sellerKeys, usePayoutMethods } from "@/hooks/use-seller-data";
import { api } from "@/lib/api";
import { VENMO_RATE, money } from "@/lib/sales";
import { toast } from "@/lib/toast";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (payoutMethodId: number) => void;
  quoteTotal?: number;
};

/** "Select Payout Method" before accepting an offer, for older orders created without one. */
export function OfferPayoutModal({ open, onOpenChange, onConfirm, quoteTotal }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92dvh] overflow-y-auto rounded-[1.75rem] border-line bg-white p-6 sm:max-w-lg sm:p-8">
        <DialogTitle className="text-[1.75rem] leading-tight font-extrabold">Select Payout Method</DialogTitle>
        <DialogDescription className="-mt-2 text-[0.9375rem] text-muted-foreground">
          Where should we send your money when the tickets are transferred?
        </DialogDescription>
        {/* Mounted only while open, so every open starts from the saved default. */}
        <PayoutPicker onCancel={() => onOpenChange(false)} onConfirm={onConfirm} quoteTotal={quoteTotal} />
      </DialogContent>
    </Dialog>
  );
}

function PayoutPicker({ onCancel, onConfirm, quoteTotal }: Omit<Props, "open" | "onOpenChange"> & { onCancel: () => void }) {
  const queryClient = useQueryClient();
  const methods = usePayoutMethods();
  const [picked, setPicked] = useState<number | null>(null);
  const selectedId = resolvePayoutId(methods.data, picked);
  const selected = methods.data?.find((m) => m.id === selectedId);

  const confirm = async () => {
    if (!selectedId) {
      toast({ title: "Select a payout method", variant: "destructive" });
      return;
    }
    // The backend attaches the default method on accept, so make the chosen one the default.
    if (selected && !selected.is_default) {
      try {
        await api.setDefaultPayoutMethod(selectedId);
        void queryClient.invalidateQueries({ queryKey: sellerKeys.payoutMethods });
      } catch {
        // Same as the current site: carry on accepting.
      }
    }
    onConfirm(selectedId);
  };

  return (
    <div className="flex flex-col gap-4">
      <PayoutMethodPicker selectedId={selectedId} onSelect={setPicked} />

      {selected?.company === "Venmo" && quoteTotal != null && (
        <div className="flex items-start gap-2.5 rounded-[1.25rem] bg-butter p-4 text-sm text-amber-fg">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-bold">Venmo 3% surcharge applies</p>
            <p className="mt-0.5">
              You&apos;ll receive <b>{money(quoteTotal * VENMO_RATE)}</b> (instead of {money(quoteTotal)}). Switch to PayPal to
              receive the full amount.
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-wrap justify-end gap-2 border-t border-line pt-4">
        <Cta variant="ghost" size="sm" onClick={onCancel}>
          Cancel
        </Cta>
        <Cta size="sm" onClick={() => void confirm()} disabled={!selectedId} className="bg-brand text-ink hover:text-ink">
          <ShieldCheck className="size-4" aria-hidden="true" />
          Accept Offer &amp; Continue
        </Cta>
      </div>
    </div>
  );
}
