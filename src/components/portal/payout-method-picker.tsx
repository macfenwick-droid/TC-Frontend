"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { Cta } from "@/components/brand/cta";
import { errorMessage } from "@/components/auth/auth-ui";
import { PayoutMethodForm, type PayoutPlatform } from "@/components/portal/payout-method-form";
import { LoadingState } from "@/components/portal/states";
import { sellerKeys, usePayoutMethods } from "@/hooks/use-seller-data";
import { api, type PayoutMethod } from "@/lib/api";
import { defaultPayoutMethod } from "@/lib/sales";
import { toast } from "@/lib/toast";
import { cn } from "@/lib/utils";

/** The picked method if it still exists, else the saved default (or the first). */
export const resolvePayoutId = (methods: PayoutMethod[] | undefined, picked: number | null) =>
  methods?.some((m) => m.id === picked) ? picked : (defaultPayoutMethod(methods)?.id ?? null);

/** Choose one of the seller's payout methods, or add a new one (which becomes selected). */
export function PayoutMethodPicker({
  selectedId,
  onSelect,
}: {
  selectedId: number | null;
  onSelect: (id: number) => void;
}) {
  const queryClient = useQueryClient();
  const methods = usePayoutMethods();
  const list = methods.data ?? [];
  const [adding, setAdding] = useState(false);
  const [saving, setSaving] = useState(false);

  const save = async (company: PayoutPlatform, account: string) => {
    if (!account.trim()) {
      toast({ title: "Account required", variant: "destructive" });
      return;
    }
    try {
      setSaving(true);
      const created = await api.createPayoutMethod({ company, account: account.trim(), is_default: list.length === 0 });
      await queryClient.invalidateQueries({ queryKey: sellerKeys.payoutMethods });
      onSelect(created.id);
      setAdding(false);
      toast({ title: "Method added" });
    } catch (err) {
      toast({ title: "Save failed", description: errorMessage(err, "Try again later."), variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  if (adding) {
    return (
      <PayoutMethodForm
        title="Add a Payout Method"
        platformLabels={{ PayPal: "PayPal", Venmo: "Venmo (3% surcharge applies)" }}
        placeholders={{ PayPal: "Email...", Venmo: "Username or phone" }}
        saving={saving}
        saveLabel="Save Method"
        cancelLabel="Back"
        onSave={(company, account) => void save(company, account)}
        onCancel={() => setAdding(false)}
      />
    );
  }

  if (methods.isPending) return <LoadingState label="Loading your methods..." />;

  if (methods.isError) {
    return (
      <p className="rounded-[1.25rem] bg-peach p-4 font-medium" role="alert">
        Could not load payout methods. {methods.error.message || "Try again later."}
      </p>
    );
  }

  if (list.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-4 text-center">
        <p className="text-muted-foreground">You have no payout methods saved.</p>
        <Cta onClick={() => setAdding(true)}>
          <Plus className="size-4" aria-hidden="true" />
          Add a Payout Method
        </Cta>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <fieldset className="flex flex-col gap-3">
        <legend className="sr-only">Payout method</legend>
        {list.map((m) => (
          <label
            key={m.id}
            className={cn(
              "flex cursor-pointer items-center gap-3 rounded-[1.25rem] border-[1.5px] p-4 transition-colors",
              selectedId === m.id ? "border-ink bg-mint" : "border-line bg-white hover:border-ink/30"
            )}
          >
            <input
              type="radio"
              name="payout-method"
              checked={selectedId === m.id}
              onChange={() => onSelect(m.id)}
              className="size-5 shrink-0 accent-ink"
            />
            <span className="flex min-w-0 flex-col">
              <span className="flex flex-wrap items-center gap-2 font-bold">
                {m.company}
                {m.company === "Venmo" && (
                  <span className="rounded-full bg-butter px-2 py-0.5 text-[0.6875rem] font-bold text-amber-fg">3% surcharge</span>
                )}
              </span>
              <span className="truncate text-sm text-muted-foreground">{m.account}</span>
            </span>
          </label>
        ))}
      </fieldset>

      <button
        type="button"
        onClick={() => setAdding(true)}
        className="flex min-h-12 items-center justify-center gap-2 rounded-[1.25rem] border-[1.5px] border-dashed border-line font-bold text-muted-foreground hover:border-ink hover:text-ink"
      >
        <Plus className="size-4" aria-hidden="true" />
        Add another method
      </button>
    </div>
  );
}
