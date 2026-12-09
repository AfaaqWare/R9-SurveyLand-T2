
export type Option = { value: string; label: string };

export interface FilterSelectProps {
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
    options: Option[];
    name: string;
}

export interface FilterFieldProps {
    label: string;
    name: string;
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
    options: { value: string; label: string }[];
}


export interface FormValues {
    city: string;
    priceRange: string;
    developer: string;
    projectStatus: string;
}

export type ProjectCardProps = {
    id: string
    primaryImage: string
    price: number
    currency: string
    title: string
    location: string
    bathroomsCount: number
    bedroomsCount: number
    areaSize: number
    status: string
}


