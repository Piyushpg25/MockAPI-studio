
export default function Input({
    label,
    error,
    helperText,
    id,
    className = "",
    ...props
}) {
    const inputId = id || props.name;

    return (
        <div className="w-full space-y-1.5">
            {label && (
                <label
                    htmlFor={inputId}
                    className="block text-sm font-medium text-obsidian"
                >
                    {label}
                </label>
            )}

            <input
                id={inputId}
                className={[
                    "h-11 w-full rounded-lg border bg-paper px-3 text-sm text-obsidian",
                    "placeholder:text-stone/70 transition-colors",
                    "focus:border-obsidian focus:outline-none focus:ring-2 focus:ring-acid/40",
                    error ? "border-error" : "border-mist",
                    className,
                ].join(" ")}
                aria-invalid={Boolean(error)}
                aria-describedby={
                    error
                        ? `${inputId}-error`
                        : helperText
                            ? `${inputId}-helper`
                            : undefined
                }
                {...props}
            />

            {error && (
                <p id={`${inputId}-error`} className="text-xs text-error">
                    {error}
                </p>
            )}

            {!error && helperText && (
                <p id={`${inputId}-helper`} className="text-xs text-stone">
                    {helperText}
                </p>
            )}
        </div>
    );
}
