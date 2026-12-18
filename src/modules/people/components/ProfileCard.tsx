import { Image } from "@components/ui/Image";
import type { Person } from "@modules/people/types";
import { ArrowUpRight } from "lucide-react";
export function ProfileCard({
  person,
  onOpen,
}: {
  person: Person;
  onOpen: (person: Person) => void;
}) {
  return (
    <article className="grid items-start gap-6 border-b border-foreground/15 pb-9 sm:grid-cols-[30%_1fr] lg:gap-10">
      <Image
        src={person.image}
        alt={person.name}
        fallback={person.name}
        wrapperClassName="aspect-square w-36 sm:w-full bg-muted text-5xl"
        className="size-full object-cover"
      />
      <div>
        <h3 className="text-3xl font-semibold tracking-tighter sm:text-4xl">
          {person.name}
        </h3>
        <p className="mt-3 font-medium">
          {[person.role, person.organization].filter(Boolean).join(" · ")}
        </p>
        {person.location && (
          <p className="mt-1 text-sm text-muted-foreground">
            {person.location}
          </p>
        )}
        {person.bio && (
          <p className="mt-5 line-clamp-4 leading-relaxed text-muted-foreground">
            {person.bio}
          </p>
        )}
        <button
          className="page-action mt-6"
          onClick={() => onOpen(person)}
          aria-label={"View profile of " + person.name}
        >
          View profile <ArrowUpRight size={16} />
        </button>
      </div>
    </article>
  );
}
