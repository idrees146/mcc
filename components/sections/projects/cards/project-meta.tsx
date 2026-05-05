import { MapPin } from "lucide-react";

type ProjectMetaProps = {
  location: string;
  size?: "sm" | "md";
};

export function ProjectMeta({ location, size = "md" }: ProjectMetaProps) {
  const isSmall = size === "sm";
  return (
    <div className="flex items-center gap-2 text-brand-body">
      <MapPin
        className={isSmall ? "size-3.5 text-brand-amber" : "size-4 text-brand-amber"}
        aria-hidden
      />
      <span
        className={
          isSmall
            ? "text-xs font-medium uppercase tracking-[0.05em]"
            : "text-sm font-medium uppercase tracking-[0.05em]"
        }
      >
        {location}
      </span>
    </div>
  );
}
