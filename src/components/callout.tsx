interface CalloutProps {
  readonly variant: "tip" | "avoid";
  readonly title: string;
  readonly children: string;
}

export function Callout({ variant, title, children }: CalloutProps) {
  const styles =
    variant === "tip"
      ? "bg-green-glow border-green/30"
      : "bg-red-500/8 border-red-500/25";

  const titleColor = variant === "tip" ? "text-green" : "text-red-400";

  return (
    <div className={`${styles} border rounded-xl p-5 my-5`}>
      <strong className={`${titleColor} block mb-1`}>{title}</strong>
      <p className="text-gray-light text-[0.95rem] m-0">{children}</p>
    </div>
  );
}
