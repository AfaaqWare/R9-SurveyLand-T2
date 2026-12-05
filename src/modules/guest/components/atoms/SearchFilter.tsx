import { Input } from '@/shared/components/ui/input'
import { Search } from 'lucide-react'

export default function SearchFilter() {
    return (
        <label className="relative w-full sm:w-75">
            <Search className={`absolute  top-1/2 h-4 w-4 right-3.5 -translate-y-1/2 text-[#938c84]`} />
            <Input
                placeholder="بحث..."
                className={`h-11 w-full rounded-md pr-10 bg-transparent border-gold `}
            />
        </label>
    )
}
