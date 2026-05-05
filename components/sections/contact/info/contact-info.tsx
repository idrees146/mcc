import { HeadquartersCard } from "./headquarters-card";
import { MapPreview } from "./map-preview";

export function ContactInfo() {
  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <HeadquartersCard />
      <MapPreview />
    </div>
  );
}
