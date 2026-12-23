
const variants = {
    success: "bg-green-100 text-green-800",
    warning: "bg-amber-100 text-amber-800",
    error: "bg-red-100 text-red-800",
    info: "bg-blue-100 text-blue-800",
    neutral: "bg-mist text-graphite",
    accent: "bg-acid text-obsidian",
};

export default function Badge({
    children,
    variant = "neutral",
    className = "",
}) {
    const badgeClasses = [
        "inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold",
        variants[variant] || variants.neutral,
        className,
    ].join(" ");

    return (
        <span className={badgeClasses}>
            {children}
        </span>
    );
}