import { AlertTriangle } from "lucide-react";

export default function DeletePatientModal({
    open,
    patient,
    onClose,
    onDelete,
}) {
    if (!open || !patient) return null;

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl w-full max-w-md shadow-xl p-6">

                <div className="flex justify-center mb-4">
                    <div className="bg-red-100 p-4 rounded-full">
                        <AlertTriangle className="text-red-600" size={36} />
                    </div>
                </div>

                <h2 className="text-2xl font-bold text-center">
                    Delete Patient
                </h2>

                <p className="text-gray-600 text-center mt-3">
                    Are you sure you want to delete
                </p>

                <p className="text-center font-semibold mt-1">
                    {patient.name}?
                </p>

                <p className="text-center text-red-500 text-sm mt-3">
                    This action cannot be undone.
                </p>

                <div className="flex justify-end gap-3 mt-8">

                    <button
                        onClick={onClose}
                        className="border px-5 py-2 rounded-lg hover:bg-gray-100"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={onDelete}
                        className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700"
                    >
                        Delete
                    </button>

                </div>

            </div>
        </div>
    );
}