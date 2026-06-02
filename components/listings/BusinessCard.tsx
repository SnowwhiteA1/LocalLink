"use client";

import { useRouter } from "next/navigation";

type Business = {
  id: string;
  name: string;
  category: string;
  location: string;
  rating: number;
};

export default function BusinessCard({ business }: { business: Business }) {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push(`/businesses/${business.id}`)}
      className="border rounded-xl p-4 bg-white hover:shadow-md transition cursor-pointer"
    >
      <div className="h-32 bg-gray-200 rounded-lg mb-3" />

      <h2 className="font-semibold text-lg">{business.name}</h2>

      <p className="text-sm text-gray-500">{business.category}</p>

      <p className="text-sm text-gray-500">{business.location}</p>

      <p className="text-sm mt-2 font-medium">⭐ {business.rating}</p>
    </div>
  );
}