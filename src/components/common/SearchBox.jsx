import { Search } from "lucide-react";

export default function SearchBox({
    value,
    onChange,
    placeholder = "Search..."
}) {
    return (
        <div className="relative">

            <Search
                size={18}
                className="absolute left-3 top-3 text-gray-400"
            />

            <input
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-200 outline-none"
            />

        </div>
    );
}