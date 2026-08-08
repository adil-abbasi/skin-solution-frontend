export default function PageHeader({
    title,
    subtitle,
    action,
}) {
    return (
        <div className="flex justify-between items-center mb-6">

            <div>

                <h1 className="text-3xl font-bold">
                    {title}
                </h1>

                {subtitle && (
                    <p className="text-gray-500 mt-1">
                        {subtitle}
                    </p>
                )}

            </div>

            {action}

        </div>
    );
}