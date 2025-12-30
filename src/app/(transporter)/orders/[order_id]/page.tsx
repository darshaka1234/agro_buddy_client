export default async function OrderPage({
  params,
}: PageProps<"/orders/[order_id]">) {
  const { order_id } = await params;

  return (
    <div>
      <h1>Order Id - {order_id}</h1>
    </div>
  );
}
