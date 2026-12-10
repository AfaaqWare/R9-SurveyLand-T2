"use client";
import { Property } from "@/modules/favorite/types/property.types";
import Text from "@/shared/components/atoms/Text";
import { Bath, MapPin, BedDouble, Ruler, HeartIcon } from "lucide-react";
import Image from "next/image";

interface Props {
  property: Property;
  onRemoveFavorite: (id: number) => void;
}

function PropertyCard({ property, onRemoveFavorite }: Props) {
  return (
    <div className="ds-bg-primary-200 ds-radius-md overflow-hidden">
      <div className="relative w-full h-64">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover"
        />

        {property.isVerified && (
          <div className="absolute top-3 left-3 ds-bg-stats-green ds-radius-lg px-3 py-1">
            <Text size="sm" color="white">
              {property.isVerified ? "موثوق" : " "}
            </Text>
          </div>
        )}

        <div className="absolute bottom-3 right-3 ds-bg-stats-blue-soft ds-radius-md border ds-border-secondary px-3 py-1">
          <Text size="sm">{property.price.toLocaleString()} ج.م/ سنوي</Text>
        </div>

        <button
          onClick={() => onRemoveFavorite(property.id)}
          aria-label="Remove from favorites"
          className="absolute top-3 right-3 ds-bg-primary-200 ds-radius-full p-2"
        >
          <HeartIcon size={20} className="fill-red-500 text-red-500" />
        </button>
      </div>

      <div className="space-y-3 p-5">
        <Text size="md">{property.title}</Text>

        <div className="flex items-center gap-1">
          <MapPin size={18} />
          <Text size="sm">{property.location}</Text>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1">
            <Bath size={18} />
            <Text size="sm">{property.bathrooms} حمام</Text>
          </div>

          <div className="flex items-center gap-1">
            <BedDouble size={18} />
            <Text size="sm">{property.bedrooms} غرف</Text>
          </div>

          <div className="flex items-center gap-1">
            <Ruler size={18} />
            <Text size="sm">{property.area} م²</Text>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PropertyCard;
