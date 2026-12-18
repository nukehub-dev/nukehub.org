import * as React from "react";
import { cn } from "@lib/utils";
import {
  navItems as defaultNavItems,
  buildNavItems,
  type ProjectNavEntry,
} from "@data/nav.tsx";
import { Logo } from "@components/ui/Logo";
import { ThemeToggle } from "@components/shared/ThemeToggle";
import { UserAuthMenu } from "@components/shared/UserAuthMenu";
import { Menu, X, Search } from "lucide-react";

interface HeaderProps {
  projectEntries?: ProjectNavEntry[];
}

export function Header({ projectEntries }: HeaderProps) {
  const items = projectEntries
    ? buildNavItems(projectEntries)
    : defaultNavItems;
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [openDropdown, setOpenDropdown] = React.useState<string | null>(null);

  const dropdown = React.useRef<HTMLDivElement>(null);
  const hovered = React.useRef(false);
  const mobileTrigger = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (!openDropdown && !mobileOpen) return;
    const dismiss = (event: Event) => {
      if (
        event.target instanceof Node &&
        !dropdown.current?.contains(event.target)
      ) {
        setOpenDropdown(null);
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      if (mobileOpen) {
        mobileTrigger.current?.focus();
        setMobileOpen(false);
      }
      if (dropdown.current?.contains(document.activeElement)) {
        dropdown.current.querySelector("button")?.focus();
      }
      setOpenDropdown(null);
    };
    document.addEventListener("focusin", dismiss);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [openDropdown, mobileOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 max-[360px]:px-2 sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="/"
          className="flex items-center gap-2 text-lg max-[360px]:gap-1 max-[360px]:text-base font-semibold text-foreground hover:opacity-80 transition-opacity"
        >
          <Logo size={24} className="text-primary" />
          <span>NukeHub</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {items.map((item) => (
            <React.Fragment key={item.title}>
              {item.children ? (
                <div
                  className="relative"
                  ref={openDropdown === item.title ? dropdown : null}
                  onPointerEnter={(event) => {
                    if (
                      event.pointerType !== "mouse" ||
                      openDropdown === item.title
                    )
                      return;
                    hovered.current = true;
                    setOpenDropdown(item.title);
                  }}
                  onPointerLeave={(event) => {
                    if (
                      event.pointerType === "mouse" &&
                      !event.currentTarget.querySelector(":focus-visible")
                    ) {
                      setOpenDropdown(null);
                    }
                  }}
                >
                  <button
                    className={cn(
                      "inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                      "text-muted-foreground hover:text-foreground hover:bg-accent",
                    )}
                    type="button"
                    aria-expanded={openDropdown === item.title}
                    onClick={() => {
                      setOpenDropdown(
                        openDropdown === item.title && !hovered.current
                          ? null
                          : item.title,
                      );
                      hovered.current = false;
                    }}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.title}
                    <svg
                      className={cn(
                        "h-3 w-3 transition-transform",
                        openDropdown === item.title && "rotate-180",
                      )}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                  {openDropdown === item.title && (
                    <div className="absolute left-0 top-full pt-1 w-48">
                      <div className="rounded-lg border border-border bg-popover p-1 shadow-lg">
                        {item.children.map((child) => (
                          <a
                            key={child.title}
                            href={child.url}
                            target={child.newpage ? "_blank" : undefined}
                            rel={
                              child.newpage ? "noopener noreferrer" : undefined
                            }
                            className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-popover-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                          >
                            <child.icon className="h-4 w-4 text-muted-foreground" />
                            {child.title}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="relative">
                  <a
                    href={item.url}
                    className="inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                  >
                    <item.icon className="h-4 w-4" />
                    {item.title}
                  </a>
                </div>
              )}
            </React.Fragment>
          ))}
        </nav>

        {/* Right side controls */}
        <div className="flex items-center gap-1.5 max-[360px]:gap-0 sm:gap-2">
          {/* Command palette trigger */}
          <button
            onClick={() =>
              window.dispatchEvent(new CustomEvent("command-palette:open"))
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            aria-label="Open command palette"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>

          {/* Theme + accent appearance toggle */}
          <ThemeToggle variant="dropdown" />

          {/* Auth menu */}
          <UserAuthMenu />

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors lg:hidden"
            ref={mobileTrigger}
            aria-expanded={mobileOpen}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu — capped to the remaining viewport height (header bar is
          h-14 = 3.5rem) with its own scroll; overscroll-contain stops touch
          scroll from chaining through to the page behind. */}
      {mobileOpen && (
        <div className="border-t border-border lg:hidden max-h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain">
          <div className="mx-auto max-w-7xl px-4 py-4 space-y-1">
            {items.map((item) => (
              <div key={item.title}>
                {item.children ? (
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-foreground">
                      <item.icon className="h-4 w-4" />
                      {item.title}
                    </div>
                    {item.children.map((child) => (
                      <a
                        key={child.title}
                        href={child.url}
                        target={child.newpage ? "_blank" : undefined}
                        rel={child.newpage ? "noopener noreferrer" : undefined}
                        className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors ml-6"
                        onClick={() => setMobileOpen(false)}
                      >
                        <child.icon className="h-4 w-4" />
                        {child.title}
                      </a>
                    ))}
                  </div>
                ) : (
                  <a
                    href={item.url}
                    className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.title}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
