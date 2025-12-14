import { OrdersTable } from "@/app/(admin)/admin/orders/_components/orders-table";
import { getOrders } from "@/app/(admin)/admin/orders/_actions/order";

export default async function OrdersPage() {
  const orders = await getOrders();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Orders</h1>
      <OrdersTable data={orders} />
    </div>
  );
}