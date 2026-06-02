export default function SearchBar({
  search,
  setSearch,
}) {
  return (
    <input
      type="text"
      placeholder="Search destination..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full md:w-96 px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 outline-none text-white"
    />
  );
}