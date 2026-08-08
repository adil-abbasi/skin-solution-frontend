export default function DataTable({
    columns,
    data,
    actions,
    emptyMessage = "No records found."
}) {

    return (

        <div className="overflow-x-auto bg-white rounded-xl shadow border border-gray-200">

            <table className="min-w-full">

                <thead className="bg-gray-50">

                    <tr>

                        {columns.map((column) => (

                            <th
                                key={column.key}
                                className="px-6 py-4 text-left text-sm font-semibold text-gray-700"
                            >
                                {column.label}
                            </th>

                        ))}

                        {actions && (
                            <th className="px-6 py-4 text-center">
                                Actions
                            </th>
                        )}

                    </tr>

                </thead>

                <tbody>

                    {data.length === 0 ? (

                        <tr>

                            <td
                                colSpan={columns.length + (actions ? 1 : 0)}
                                className="py-10 text-center text-gray-500"
                            >
                                {emptyMessage}
                            </td>

                        </tr>

                    ) : (

                        data.map((row) => (

                            <tr
                                key={row.id}
                                className="border-t hover:bg-gray-50"
                            >

                                {columns.map((column) => (

                                    <td
                                        key={column.key}
                                        className="px-6 py-4"
                                    >
                                        {row[column.key]}
                                    </td>

                                ))}

                                {actions && (

                                    <td className="px-6 py-4 text-center">

                                        {actions(row)}

                                    </td>

                                )}

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </div>

    );

}