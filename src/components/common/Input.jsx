export default function Input({
    label,
    error,
    required,
    className = "",
    ...props
}) {
    return (
        <div className="space-y-1">

            {label && (
                <label className="font-medium text-gray-700">
                    {label}

                    {required && (
                        <span className="text-red-500">
                            *
                        </span>
                    )}
                </label>
            )}

            <input
                {...props}
                className={`w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none ${className}`}
            />

            {error && (
                <p className="text-sm text-red-600">
                    {error}
                </p>
            )}

        </div>
    );
}