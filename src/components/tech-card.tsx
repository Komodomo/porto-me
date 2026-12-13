import { Card, CardContent } from "@/components/ui/card";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import Image from "next/image";

interface TechCardProps {
  readonly icon: string;
  readonly name: string;
}

export default function TechCard({ icon, name }: TechCardProps) {
  const shouldInvert = name === "Github" || name === "NextJS" || name === "Next.js";

  return (
    <Card className="rounded-lg border hover:bg-accent/50 transition-colors w-fit">
      <CardContent className="py-2 px-3 sm:py-3 sm:px-4 flex items-center gap-3">
        <div className="relative w-5 h-5 sm:w-6 sm:h-6">
          <HoverCard>
            <HoverCardTrigger>
              <Image
                src={icon}
                alt={name}
                fill
                className={`object-contain ${shouldInvert ? "dark:invert" : ""}`}
              />
             </HoverCardTrigger>
               <HoverCardContent>
                   {/* There are so much tech stacks that I use, so i want the introduction to be simple appear here */}
               </HoverCardContent>
           </HoverCard>
        </div>
        <span className="text-xs sm:text-sm font-medium text-muted-foreground whitespace-nowrap">
          {name}
        </span>
      </CardContent>
    </Card>
  );
}