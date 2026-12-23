
const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acid disabled:cursor-not-allowed disabled:opacity-50";

const variants = {
    primary:
        "bg-obsidian text-white hover:bg-graphite",

    secondary:
        "border border-mist bg-paper text-obsidian hover:bg-ivory",

    ghost:
        "bg-transparent text-obsidian hover:bg-mist",

    danger:
        "bg-error text-white hover:opacity-90",
};

const sizes = {
    sm: "min-h-9 px-3 text-xs",
    md: "min-h-10 px-4 text-sm",
    lg: "min-h-11 px-5 text-sm",
};

export default function Button({
    children,
    variant = "primary",
    size = "md",
    type = "button",
    disabled = false,
    className = "",
    ...props
}) {
    const buttonClasses = [
        baseStyles,
        variants[variant] || variants.primary,
        sizes[size] || sizes.md,
        className,
    ].join(" ");

    return (
        <button
            type={type}
            disabled={disabled}
            className={buttonClasses}
            {...props}
        >
            {children}
        </button>
    );
}