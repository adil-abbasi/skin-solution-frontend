export default function Select({
    label,
    children,
    error,
    required,
    ...props
}) {
    return (
        <div className="space-y-1">

            {label && (
                <label className="font-medium">
                    {label}

                    {required && (
                        <span className="text-red-500">
                            *
                        </span>
                    )}
                </label>
            )}

            <select
                {...props}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-200"
            >
                {children}
            </select>

            {error && (
                <p className="text-red-500 text-sm">
                    {error}
                </p>
            )}

        </div>
    );
}