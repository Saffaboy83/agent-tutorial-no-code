interface ToolCardProps {
  readonly name: string;
  readonly tag?: string;
  readonly description: string;
}

export function ToolCard({ name, tag, description }: ToolCardProps) {
  return (
    <div className="bg-navy border border-navy-mid rounded-xl p-5 hover:border-green transition-colors">
      <h4 className="text-base font-bold flex items-center gap-2 mb-1">
        {name}
        {tag && (
          <span className="text-[0.7rem] bg-green-glow text-green px-2 py-0.5 rounded font-semibold">
            {tag}
          </span>
        )}
      </h4>
      <p className="text-gray text-sm m-0">{description}</p>
    </div>
  );
}
