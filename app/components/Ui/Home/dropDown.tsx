"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, LucideIcon, Search } from "lucide-react";

interface IDropdown {
  data: { id: string; name: string }[] | null;
  icon: LucideIcon;
  iconStyle?: string;
  onSelect: (id: string) => void;
  label?: string;
  placeholder?: string;
  defaultValue?: string;
}

export default function CategorySelect({
  data,
  icon: Icon,
  iconStyle,
  onSelect,
  label = "Category",
  placeholder = "Select a category",
  defaultValue = "",
}: IDropdown) {
  const [selected, setSelected] = useState(defaultValue);
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedCategory = data && data.find((item) => item.id === selected);

  const filteredData =
    data &&
    data.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase()),
    );

  const handleSelect = (id: string) => {
    setSelected(id);
    onSelect(id);
    setIsOpen(false);
    setSearch("");
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSearch("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className="relative w-full max-w-sm">
      {/* <label className="text-sm font-semibold text-gray-700">{label}</label> */}

      {/* Dropdown Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className={`group flex w-full items-center gap-3 rounded-xl border bg-white p-3 text-left transition-all duration-200
          ${
            isOpen
              ? "border-[#0784cc] shadow-md ring-4 ring-[#0784cc]/10"
              : "border-gray-200 hover:border-[#0784cc] hover:shadow-sm"
          }`}
      >
        <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-[#0784cc] transition-colors group-hover:bg-sky-100">
          <Icon className={iconStyle} size={21} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-gray-800">
            {selectedCategory?.name || placeholder}
          </p>
          <p className="text-xs text-gray-400">
            {selectedCategory ? "Selected category" : "Choose an option"}
          </p>
        </div>

        <ChevronDown
          size={20}
          className={`shrink-0 text-gray-400 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-[#0784cc]" : ""
          }`}
        />
      </button>

      {/* Dropdown Items */}

      {/* Dropdown Items */}
      <div
        className={`absolute left-0 right-0 top-full z-50 mt-2 transition-all duration-200 ease-out origin-top ${
          isOpen
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible -translate-y-2 scale-[0.98] opacity-0 pointer-events-none"
        }`}
      >
        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-xl shadow-gray-300/40">
          {/* Search */}
          {data && data.length > 5 && (
            <div className="border-b border-gray-100 p-3">
              <div className="flex items-center gap-2 rounded-lg bg-gray-50 px-3">
                <Search size={16} className="text-gray-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  placeholder="Search categories..."
                  className="w-full bg-transparent py-2.5 text-sm outline-none placeholder:text-gray-400"
                />
              </div>
            </div>
          )}

          {/* Options */}
          <div className="max-h-60 overflow-y-auto p-2">
            {filteredData && filteredData.length > 0 ? (
              filteredData.map((item) => {
                const isSelected = selected === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left transition-all duration-150 ${
                      isSelected
                        ? "bg-sky-50 text-[#0784cc]"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <div
                      className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${
                        isSelected
                          ? "bg-white text-[#0784cc]"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      <Icon size={16} />
                    </div>

                    <span className="flex-1 text-sm font-medium">
                      {item.name}
                    </span>

                    {isSelected && (
                      <Check size={18} className="text-[#0784cc]" />
                    )}
                  </button>
                );
              })
            ) : (
              <p className="py-6 text-center text-sm text-gray-400">
                No {label} found
              </p>
            )}
          </div>

          <div className="border-t border-gray-100 px-4 py-2">
            <p className="text-xs text-gray-400">
              {filteredData?.length ?? 0} categories available
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
