import { useState } from "react";
import { ArrowRight, Check, Pencil } from "lucide-react";
import { cn } from "@lib/utils";
import type { OneTimeDonationData } from "@modules/support/types";

interface Props {
  data: OneTimeDonationData;
  onContactClick: (
    inquiryType: string,
    values?: Record<string, string>,
  ) => void;
}

export function OneTimeDonation({ data, onContactClick }: Props) {
  const [choice, setChoice] = useState(data.amounts[0]?.amount ?? "");
  const selected = data.amounts.find((item) => item.amount === choice);
  const options = [...data.amounts.map(({ amount }) => amount), ""];
  const CustomIcon = choice ? Pencil : Check;
  return (
    <section
      id="one-time-donation"
      className="scroll-mt-20 border-y border-foreground/20 bg-foreground/[.025] px-5 py-7 sm:p-10"
    >
      <h2 className="text-3xl font-semibold tracking-tighter">{data.title}</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {data.description}
      </p>
      <fieldset className="my-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <legend className="sr-only">Donation amount</legend>
        {options.map((amount) => (
          <label
            key={amount}
            className={cn(
              "flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-md border border-foreground/20 font-semibold tabular-nums transition-colors hover:border-primary has-checked:border-primary has-checked:bg-primary/10 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary",
              !amount && "col-span-full text-sm font-medium",
            )}
          >
            <input
              className="sr-only"
              type="radio"
              name="donation"
              value={amount}
              checked={choice === amount}
              onChange={() => setChoice(amount)}
            />
            {amount || (
              <>
                <CustomIcon size={15} aria-hidden="true" />
                {data.custom.label}
              </>
            )}
          </label>
        ))}
      </fieldset>
      <button
        className="page-primary w-full"
        onClick={() =>
          onContactClick(
            selected?.inquiryType ?? data.custom.inquiryType,
            selected ? { amount: selected.amount } : {},
          )
        }
      >
        {selected
          ? "Continue with " + selected.amount
          : "Continue with a custom amount"}
        <ArrowRight size={16} />
      </button>
      <p className="mt-3 text-sm text-muted-foreground">
        Opens a contact form to arrange your donation. No payment is taken here.
      </p>
    </section>
  );
}
