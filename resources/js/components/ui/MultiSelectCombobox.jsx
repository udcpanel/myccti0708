import React, { useState, useEffect } from 'react';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils'; // Assuming this utility exists

export function MultiSelectCombobox({ options, selectedValues, onValueChange, placeholder, labelKey, valueKey }) {
  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const filteredOptions = options.filter(option =>
    option[labelKey].toLowerCase().includes(searchValue.toLowerCase())
  );

  const handleSelect = (value) => {
    const newSelectedValues = selectedValues.includes(value)
      ? selectedValues.filter((item) => item !== value)
      : [...selectedValues, value];
    onValueChange(newSelectedValues);
  };

  const displaySelected = () => {
    if (selectedValues.length === 0) {
      return placeholder;
    }
    const selectedLabels = options
      .filter(option => selectedValues.includes(option[valueKey]))
      .map(option => option[labelKey]);
    return selectedLabels.join(', ');
  };

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <div className="relative w-full">
          <Input
            type="text"
            value={displaySelected()}
            readOnly
            placeholder={placeholder}
            className="cursor-pointer"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 9l4-4 4 4m0 6l-4 4-4-4"
              />
            </svg>
          </span>
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-[var(--radix-dropdown-menu-trigger-width)]">
        <div className="p-1">
          <Input
            placeholder="Search..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="mb-2"
          />
        </div>
        {filteredOptions.length === 0 && (
          <DropdownMenuLabel>No results found.</DropdownMenuLabel>
        )}
        {filteredOptions.map((option) => (
          <DropdownMenuCheckboxItem
            key={option[valueKey]}
            checked={selectedValues.includes(option[valueKey])}
            onCheckedChange={() => handleSelect(option[valueKey])}
            onSelect={(e) => e.preventDefault()} // Prevent closing on select
          >
            {option[labelKey]}
          </DropdownMenuCheckboxItem>
        ))}
        {options.length > 0 && filteredOptions.length > 0 && (
          <DropdownMenuSeparator />
        )}
        <DropdownMenuCheckboxItem
          checked={selectedValues.length === options.length}
          onCheckedChange={() => onValueChange(selectedValues.length === options.length ? [] : options.map(o => o[valueKey]))}
          onSelect={(e) => e.preventDefault()}
        >
          Select All
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
