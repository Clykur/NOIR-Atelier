import { Minus, Plus } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

type CartQuantityStepperProps = {
  quantity: number;
  pending?: boolean;
  disabled?: boolean;
  className?: string;
  onIncrease: () => void;
  onDecrease: () => void;
};

export function CartQuantityStepper({
  quantity,
  pending = false,
  disabled = false,
  className,
  onIncrease,
  onDecrease,
}: CartQuantityStepperProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-2 border border-primary/50 bg-primary/10 backdrop-blur-sm",
        className,
      )}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
      onKeyDown={(e) => e.stopPropagation()}
      role="group"
      aria-label="Cart quantity"
    >
      <button
        type="button"
        disabled={disabled || pending}
        aria-label="Decrease quantity"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onDecrease();
        }}
        className="flex h-10 w-10 shrink-0 items-center justify-center text-primary hover:bg-primary/15 transition-colors disabled:opacity-50"
      >
        <Minus className="w-3.5 h-3.5" />
      </button>
      <span className="flex min-w-[2rem] items-center justify-center text-sm font-medium tabular-nums text-foreground">
        {pending ? <Spinner className="size-4 text-primary" /> : quantity}
      </span>
      <button
        type="button"
        disabled={disabled || pending}
        aria-label="Increase quantity"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onIncrease();
        }}
        className="flex h-10 w-10 shrink-0 items-center justify-center text-primary hover:bg-primary/15 transition-colors disabled:opacity-50"
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
