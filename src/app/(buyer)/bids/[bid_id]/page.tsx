export default async function BidPage({ params }: PageProps<"/bids/[bid_id]">) {
  const { bid_id } = await params;
  return <h1>Bid Id - {bid_id}</h1>;
}
