"use client";

import { useId, useState } from "react";
import { fieldClass, FieldLabel } from "@/components/brand/field";
import { Cta } from "@/components/brand/cta";
import { cn } from "@/lib/utils";

export type PayoutPlatform = "PayPal" | "Venmo";

/**
 * Add a payout method: platform toggle + account. A plain group (not a <form>) so it can sit
 * inside the sell form; Enter in the account field saves.
 */
export function PayoutMethodForm({
  title,
  initialPlatform = "PayPal",
  initialAccount = "",
  platformLabels,
  placeholders,
  saving,
  saveLabel,
  cancelLabel,
  onSave,
  onCancel,
}: {
  title: string;
  initialPlatform?: PayoutPlatform;
  initialAccount?: string;
  platformLabels: Record<PayoutPlatform, string>;
  placeholders: Record<PayoutPlatform, string>;
  saving: boolean;
  saveLabel: string;
  cancelLabel: string;
  onSave: (platform: PayoutPlatform, account: string) => void;
  onCancel: () => void;
}) {
  const [platform, setPlatform] = useState<PayoutPlatform>(initialPlatform);
  const [account, setAccount] = useState(initialAccount);
  const id = useId();

  const submit = () => onSave(platform, account);

  return (
    <div
      role="group"
      aria-labelledby={`${id}-title`}
      className="flex flex-col gap-4 rounded-[1.5rem] border-[1.5px] border-dashed border-ink/40 bg-cream p-5"
    >
      <p className="font-bold" id={`${id}-title`}>
        {title}
      </p>
      <div>
        <span className="text-[0.9375rem] font-semibold" id={`${id}-platform`}>
          Platform
        </span>
        <div role="radiogroup" aria-labelledby={`${id}-platform`} className="mt-2 flex flex-wrap gap-2">
          {(["PayPal", "Venmo"] as const).map((p) => (
            <button
              key={p}
              type="button"
              role="radio"
              aria-checked={platform === p}
              onClick={() => setPlatform(p)}
              className={cn(
                "min-h-11 rounded-full border-[1.5px] px-4 font-bold transition-colors",
                platform === p ? "border-ink bg-mint" : "border-line bg-white hover:border-ink"
              )}
            >
              {platformLabels[p]}
            </button>
          ))}
        </div>
      </div>
      <div>
        <FieldLabel htmlFor={`${id}-account`}>Account</FieldLabel>
        <input
          id={`${id}-account`}
          value={account}
          onChange={(e) => setAccount(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              submit();
            }
          }}
          placeholder={placeholders[platform]}
          className={cn(fieldClass, "bg-white")}
          autoFocus
        />
      </div>
      <div className="flex flex-wrap justify-end gap-2">
        <Cta variant="ghost" size="sm" onClick={onCancel} disabled={saving}>
          {cancelLabel}
        </Cta>
        <Cta size="sm" onClick={submit} disabled={saving}>
          {saving ? "Saving..." : saveLabel}
        </Cta>
      </div>
    </div>
  );
}
