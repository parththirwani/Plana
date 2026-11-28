import { cn } from "@/lib/utils";
import { TaskCard, DemoAvatar } from "./TaskCard";

type TagTone = "urgent" | "high" | "medium" | "low";

type Card = {
  title: string;
  tag?: {
    label: string;
    tone: TagTone;
  };
  people?: string[];
};

type Column = {
  name: string;
  count: number;
  cards: Card[];
};

const defaultColumns: Column[] = [
  {
    name: "To do",
    count: 4,
    cards: [
      { title: "Design new homepage", tag: { label: "Medium", tone: "medium" }, people: ["AR"] },
      { title: "Write launch copy", people: ["MK", "JT"] },
    ],
  },
  {
    name: "In progress",
    count: 3,
    cards: [
      {
        title: "Fix login bug",
        tag: { label: "High", tone: "urgent" },
        people: ["JT", "AR", "MK"],
      },
      { title: "Plan the team offsite", tag: { label: "Medium", tone: "medium" }, people: ["SL"] },
    ],
  },
  {
    name: "In review",
    count: 2,
    cards: [
      { title: "Review onboarding flow", tag: { label: "High", tone: "high" }, people: ["MK"] },
    ],
  },
  {
    name: "Done",
    count: 8,
    cards: [{ title: "Pick a launch date", people: ["SL", "AR"] }],
  },
];

const toneStyles: Record<TagTone, string> = {
  urgent: "bg-red-50 text-red-700 border-red-200",
  high: "bg-orange-50 text-orange-700 border-orange-200",
  medium: "bg-amber-50 text-amber-700 border-amber-200",
  low: "bg-blue-50 text-blue-700 border-blue-200",
};

function IssueCard({ card }: { card: Card }) {
  return (
    <TaskCard
      title={card.title}
      tag={card.tag}
      people={card.people}
      // If TaskCard expects the tone class, you can pass it here
      // tagClassName={card.tag ? toneStyles[card.tag.tone] : undefined}
    />
  );
}

export function BrowserFrame({
  children,
  className,
  label,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  label?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={style}
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-white shadow-lifted",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-border bg-background/80 px-4 py-3">
        <span className="size-2.5 rounded-full bg-red-400" />
        <span className="size-2.5 rounded-full bg-amber-400" />
        <span className="size-2.5 rounded-full bg-emerald-400" />
        {label && (
          <div className="mx-auto hidden rounded-md bg-muted px-3 py-1 text-[11px] text-muted-foreground sm:block">
            {label}
          </div>
        )}
      </div>
      {children}
    </div>
  );
}

type BoardMockupProps = {
  compact?: boolean;
  columns?: Column[];
  teamName?: string;
  boardName?: string;
  avatars?: string[];
};

export function BoardMockup({
  compact = false,
  columns = defaultColumns,
  teamName = "Northwind team",
  boardName = "Product",
  avatars = ["JT", "AR", "MK", "SL"],
}: BoardMockupProps) {
  const cols = compact ? columns.slice(0, 3) : columns;

  const gridCols = cn(
    "grid gap-4 sm:gap-5",
    "grid-cols-[repeat(2,minmax(200px,1fr))]",
    "sm:grid-cols-[repeat(3,minmax(200px,1fr))]",
    !compact && "md:grid-cols-[repeat(4,minmax(200px,1fr))]",
  );

  return (
    <div className="overflow-x-auto bg-white p-4 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold tracking-tight">{boardName}</p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">{teamName}</p>
        </div>
        <div className="flex -space-x-2" aria-label="Team members">
          {avatars.map((p, i) => (
            <DemoAvatar key={p} initials={p} index={i} />
          ))}
        </div>
      </div>

      <div className={gridCols} role="list" aria-label="Board columns">
        {cols.map((c) => (
          <div
            key={c.name}
            className="rounded-xl bg-background/80 p-3"
            role="listitem"
            aria-label={`${c.name} column, ${c.count} tasks`}
          >
            <div className="mb-2 flex items-center justify-between px-1">
              <span className="flex min-w-0 items-center gap-1.5">
                <span className="h-3 w-[3px] shrink-0 rounded-full bg-border" />
                <span className="truncate text-[11px] font-semibold text-foreground">
                  {c.name}
                </span>
              </span>
              <span className="text-[11px] text-muted-foreground">{c.count}</span>
            </div>

            <div className="space-y-3">
              {c.cards.map((card) => (
                <IssueCard key={card.title} card={card} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
