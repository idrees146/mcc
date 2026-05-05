import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function LoadMore() {
  return (
    <div className="flex justify-center pt-4">
      <Button
        type="button"
        variant="outline"
        className="h-12 px-8 border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white font-heading font-bold uppercase tracking-tight rounded-md"
      >
        Load More Projects
        <ChevronDown className="size-4" aria-hidden />
      </Button>
    </div>
  );
}
