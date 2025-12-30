export default async function BidPage({
  params,
}: PageProps<"/products/[product_id]">) {
  const { product_id } = await params;

  return (
    <div>
      <h1>Product Id - {product_id}</h1>
    </div>
  );
}
