import { SearchIcon } from "./Icons";

export default function SearchBar({ value, onChange, placeholder = "Search dishes or restaurants" }) {
  return (
    <label className="card-surface flex items-center gap-3 px-4 py-3">
      <SearchIcon className="h-5 w-5 text-brand-500" />
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
      />
    </label>
  );
}
