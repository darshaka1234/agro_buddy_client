export default async function ActionPage({
  params,
}: PageProps<"/auctions/[action_id]">) {
  const { action_id } = await params;

  return (
    <div>
      <h1>Action Id - {action_id}</h1>
    </div>
  );
}
