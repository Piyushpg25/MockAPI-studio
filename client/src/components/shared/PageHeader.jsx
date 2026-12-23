
export default function PageHeader({
    title,
    description,
    eyebrow,
    actions,
}) {
    return (
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
                {eyebrow && (
                    <p className="font-mono text-xs uppercase tracking-wider text-stone">
                        {eyebrow}
                    </p>
                )}

                <h1 className="font-display text-3xl font-bold tracking-tight text-obsidian">
                    {title}
                </h1>

                {description && (
                    <p className="max-w-2xl text-sm leading-6 text-stone">
                        {description}
                    </p>
                )}
            </div>

            {actions && (
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                    {actions}
                </div>
            )}
        </header>
    );
}
