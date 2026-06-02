import { businesses } from "@/data/businesses";

export default function BusinessDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  const business = businesses.find((b) => b.id === params.id);

  if (!business) {
    return <div className="p-6">Business not found</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">{business.name}</h1>

      <p className="text-gray-600 mt-2">{business.category}</p>

      <p className="text-gray-600">{business.location}</p>

      <p className="mt-4 font-semibold">⭐ {business.rating}</p>

      <div className="mt-6 h-64 bg-gray-200 rounded-xl" />

      <p className="mt-6 text-gray-700">
        This is where business description will go.
      </p>
    </div>
  );
}