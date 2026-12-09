import { StaticImageData } from "next/image";

export type PropertyType = "apartment" | "villa" | "office";

export type PropertyFilterType = "all" | PropertyType;

export interface Property {
  id: number;
  title: string;
  location: string;
  image: StaticImageData;
  price: number;
  bathrooms: number;
  bedrooms: number;
  area: number;
  isVerified: boolean;
  type: PropertyType;
}
