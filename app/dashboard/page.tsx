import SearchBar from "@/components/search/SearchBar";
import CategoriesBar from "@/components/categories/CategoriesBar";
import BusinessList from "@/components/listings/BusinessList";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-red-80">
      
      {/* Page container */}
      <div className="max-w-6xl mx-auto px-6 py-6">

        {/* Header */}
        <div className="mb-6" >
          <h1 className="text-3xl font-bold color-blue">
            Discover Local Businesses Around You
          </h1>
          <p className="text-gray-500">
            Find services near you instantly
          </p>
<Link
  href="/register-business"
  className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition"
>
  Register Business
</Link>

        </div>


        {/* Search */}
        <SearchBar />

        {/* Categories */}
        <CategoriesBar />

        {/* Listings */}
        <div className="mt-6">
          <BusinessList />
        </div>

      </div>
    </div>
  );
}