import { PageHeader } from "@/components/shared/PageChrome";
import { Checkbox } from "@/components/ui/checkbox";

const matrix = [
  { role: "Customer", book: true, pos: false, crm: false, finance: false },
  { role: "Barber", book: true, pos: false, crm: false, finance: false },
  { role: "Reception", book: true, pos: true, crm: true, finance: false },
  { role: "Manager", book: true, pos: true, crm: true, finance: true },
  { role: "Admin", book: true, pos: true, crm: true, finance: true },
];

export default function AdminRoles() {
  return (
    <div>
      <PageHeader title="Roles & permissions" description="RBAC matrix for Barbar portals." />
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full min-w-[540px] text-sm">
          <thead className="bg-muted/50 text-left">
            <tr>
              <th className="p-3">Role</th>
              <th className="p-3">Booking</th>
              <th className="p-3">POS</th>
              <th className="p-3">CRM</th>
              <th className="p-3">Finance</th>
            </tr>
          </thead>
          <tbody>
            {matrix.map((r) => (
              <tr key={r.role} className="border-t border-border">
                <td className="p-3 font-medium">{r.role}</td>
                <td className="p-3"><Checkbox checked={r.book} disabled /></td>
                <td className="p-3"><Checkbox checked={r.pos} disabled /></td>
                <td className="p-3"><Checkbox checked={r.crm} disabled /></td>
                <td className="p-3"><Checkbox checked={r.finance} disabled /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
