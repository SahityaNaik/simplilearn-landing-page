import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";
import { RSVPForm } from "@/components/forms/rsvp-form";

export function RSVPBar() {
  return (
    <section className="bg-white py-12">
      <div className="w-full px-4 md:px-[100px]">
        <div className="w-full">
          <RSVPForm variant="bar" />
        </div>
      </div>
    </section>
  );
}
