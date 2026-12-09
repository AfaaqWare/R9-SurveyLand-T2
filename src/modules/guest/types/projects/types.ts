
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

export type ProjectCardProps ={
        imageUrl: string
        price: string
        title: string
        location: string
        roomsNumber: number
        bathroomsNumber: number
        space: number
        isUnderConstruction: boolean
    }

