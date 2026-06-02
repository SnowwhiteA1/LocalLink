import BusinessCard from "./BusinessCard";
import { businesses } from "@/data/businesses";

export default function BusinessList() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {businesses.map((biz, index) => (
        <BusinessCard key={index} business={biz} />
      ))}
    </div>
  );
}
