const categories = [
  "All",
  "Restaurants",
  "Plumbers",
  "Electricians",
  "Salons",
  "Mechanics",
  "Cleaning",
  "Tutors",
];

export default function CategoriesBar() {
  return (
    <div className="w-full overflow-x-auto mb-6">
      <div className="flex gap-3 min-w-max">
        {categories.map((cat) => (
          <button
            key={cat}
            className="px-4 py-2 border rounded-full text-sm whitespace-nowrap hover:bg-black hover:text-white transition"
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}