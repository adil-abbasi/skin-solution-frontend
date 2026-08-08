export default function Button({
    children,
    type = "button",
    variant = "primary",
    className = "",
    ...props
}) {
    const styles = {
        primary:
            "bg-blue-600 hover:bg-blue-700 text-white",

        success:
            "bg-green-600 hover:bg-green-700 text-white",

        danger:
            "bg-red-600 hover:bg-red-700 text-white",

        secondary:
            "bg-gray-200 hover:bg-gray-300 text-gray-800",

        outline:
            "border border-gray-300 bg-white hover:bg-gray-50 text-gray-800",
    };

    return (
        <button
            type={type}
            className={`px-4 py-2 rounded-lg font-medium transition duration-200 ${styles[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}