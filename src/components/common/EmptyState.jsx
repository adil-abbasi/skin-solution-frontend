import { Inbox } from "lucide-react";

export default function EmptyState({

    title = "No Data",
    description = "Nothing to display."

}) {

    return (

        <div className="text-center py-16">

            <Inbox
                size={50}
                className="mx-auto text-gray-400"
            />

            <h2 className="mt-4 text-xl font-semibold">

                {title}

            </h2>

            <p className="text-gray-500 mt-2">

                {description}

            </p>

        </div>

    );

}