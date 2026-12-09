import { FilterFieldProps } from "@/modules/guest/types/projects/types";
import { FilterSelect } from "../../atoms/projects/FilterSelect";

export function FilterField({
    label,
    name,
    value,
    onChange,
    placeholder,
    options,
}: FilterFieldProps) {
    return (
        <div className="flex flex-col gap-2">
            <span className="text-md font-semibold text-blue">
                {label}
            </span>
            <FilterSelect
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                options={options}
            />
        </div>
    );
}