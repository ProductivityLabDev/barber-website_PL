import { PageHeader } from "@/components/shared/PageChrome";
import { inventoryItems } from "@/data/mock";
import { formatPrice } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function AdminInventory() {
  return (
    <div>
      <PageHeader title="Inventory" description="Stock, low alerts, transfers." action={<Button className="rounded-full">Purchase order</Button>} />
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-left">
            <tr>
              <th className="p-3">Product</th>
              <th className="p-3">SKU</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Price</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {inventoryItems.map((i) => (
              <tr key={i.id} className="border-t border-border">
                <td className="p-3 font-medium">{i.name}</td>
                <td className="p-3 text-muted-foreground">{i.sku}</td>
                <td className="p-3">{i.stock}</td>
                <td className="p-3">{formatPrice(i.price)}</td>
                <td className="p-3">
                  <Badge variant={i.stock < i.low ? "destructive" : "secondary"}>
                    {i.stock < i.low ? "Low stock" : "OK"}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
