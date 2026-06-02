export default function SearchBar() {
  return (
    <div className="w-full flex flex-col gap-3 mb-6">
      
      <input
        type="text"
        placeholder="Search businesses or services..."
        className="w-full border px-4 py-3 rounded-lg"
      />

      <input
        type="text"
        placeholder="Search location..."
        className="w-full border px-4 py-3 rounded-lg width-10px"
      />

    </div>
  );
}