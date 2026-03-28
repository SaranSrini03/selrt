import { Card } from "@/components/ui/card";

const mockOrders = [
  { id: "ORD-2026-102", status: "Delivered", file: "/sample-download.zip" },
  { id: "ORD-2026-098", status: "In progress", file: "" },
];

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="font-display text-3xl">User Dashboard</h1>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {mockOrders.map((order) => (
          <Card key={order.id}>
            <p className="font-medium">{order.id}</p>
            <p className="text-sm text-foreground/70">Status: {order.status}</p>
            {order.file ? (
              <a href={order.file} className="mt-3 inline-block text-sm text-secondary">
                Download purchased art
              </a>
            ) : (
              <p className="mt-3 text-sm text-accent">Commission in production queue</p>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
