import { useState } from "react";
import { PageHeader } from "@/components/shared/PageChrome";
import { inventoryItems } from "@/data/mock";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function ReceptionPOS() {
  const [cart, setCart] = useState<{ id: number; name: string; price: number; qty: number }[]>([]);
  const { toast } = useToast();
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);

  return (
    <div>
      <PageHeader title="POS" description="Retail products, discounts, checkout." />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-3">
          {inventoryItems.map((p) => (
            <button
              key={p.id}
              type="button"
              className="flex w-full items-center justify-between rounded-2xl border border-border bg-card p-4 text-left"
              onClick={() =>
                setCart((prev) => {
                  const existing = prev.find((c) => c.id === p.id);
                  if (existing) return prev.map((c) => (c.id === p.id ? { ...c, qty: c.qty + 1 } : c));
                  return [...prev, { id: p.id, name: p.name, price: p.price, qty: 1 }];
                })
              }
            >
              <span>{p.name}</span>
              <span className="font-semibold">{formatPrice(p.price)}</span>
            </button>
          ))}
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="font-display text-2xl font-semibold">Cart</h3>
          <div className="mt-4 space-y-2">
            {cart.length === 0 ? <p className="text-sm text-muted-foreground">Empty</p> : null}
            {cart.map((c) => (
              <div key={c.id} className="flex justify-between text-sm">
                <span>{c.name} × {c.qty}</span>
                <span>{formatPrice(c.price * c.qty)}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-lg font-semibold">Total {formatPrice(total)}</p>
          <Button
            className="mt-4 w-full rounded-full"
            disabled={!cart.length}
            onClick={() => {
              toast({ title: "Payment complete", description: "Receipt sent" });
              setCart([]);
            }}
          >
            Checkout
          </Button>
        </div>
      </div>
    </div>
  );
}
