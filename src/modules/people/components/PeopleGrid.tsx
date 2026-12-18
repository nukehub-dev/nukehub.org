import { useState } from "react";
import { SearchInput } from "@components/ui/SearchInput";
import { ProfileCard } from "./ProfileCard";
import { ProfileModal } from "./ProfileModal";
import type { Person, PeopleCategory } from "@modules/people/types";
function personMatchesQuery(person: Person, query: string): boolean {
  const q = query.toLowerCase().trim();
  if (!q) return true;
  return (
    person.name.toLowerCase().includes(q) ||
    (person.role?.toLowerCase().includes(q) ?? false) ||
    (person.organization?.toLowerCase().includes(q) ?? false) ||
    (person.location?.toLowerCase().includes(q) ?? false)
  );
}

export function PeopleGrid({ categories }: { categories: PeopleCategory[] }) {
  const [query, setQuery] = useState("");
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);
  const visible = categories
    .map((c) => ({
      ...c,
      children: c.children.filter((p) => personMatchesQuery(p, query)),
    }))
    .filter((c) => c.children.length);
  return (
    <>
      <SearchInput
        className="mb-10 max-w-md"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onClear={() => setQuery("")}
        aria-label="Search people"
        placeholder="Name, role, organization or location"
      />
      {visible.map((category) => (
        <section
          key={category.title}
          className="mb-12 grid items-start gap-6 lg:grid-cols-[1fr_3fr]"
        >
          <header>
            <h2 className="page-label leading-relaxed">{category.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {category.description}
            </p>
          </header>
          <div className="space-y-10">
            {category.children.map((person) => (
              <ProfileCard
                key={person.id}
                person={person}
                onOpen={setSelectedPerson}
              />
            ))}
          </div>
        </section>
      ))}
      {!visible.length && <p role="status">No matching profiles.</p>}
      <ProfileModal
        person={selectedPerson}
        onClose={() => setSelectedPerson(null)}
      />
    </>
  );
}
