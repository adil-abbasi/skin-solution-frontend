import { useMemo, useState } from "react";

import {
    Users,
    Plus,
    Search,
    Shield,
    CheckCircle2,
    Settings as SettingsIcon
} from "lucide-react";

import useUsers from "../hooks/useUsers";

import AddUserModal from "../components/users/AddUserModal";
import EditUserModal from "../components/users/EditUserModal";

export default function Settings() {

    const {
        users = [],
        createUser,
        updateUser,
        deleteUser
    } = useUsers();

    const [showAddModal, setShowAddModal] = useState(false);

    const [selectedUser, setSelectedUser] = useState(null);

    const [search, setSearch] = useState("");



    const filteredUsers = useMemo(() => {

        return users.filter((user) => {

            const name =
                (user.full_name || "").toLowerCase();

            const username =
                (user.username || "").toLowerCase();

            const query = search.toLowerCase();

            return (
                name.includes(query) ||
                username.includes(query)
            );

        });

    }, [users, search]);



    const totalUsers = users.length;

    const activeUsers =
        users.filter(user => user.is_active === true).length;

    const adminUsers =
        users.filter(
            user =>
                (user.role || "").toLowerCase() === "admin"
        ).length;



    return (

        <div className="space-y-8">

            {/* ========================= HEADER ========================= */}

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                <div className="flex items-center gap-5">

                    <div className="h-16 w-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg">

                        <SettingsIcon size={30} />

                    </div>

                    <div>

                        <h1 className="text-3xl font-bold text-slate-800">

                            Administration

                        </h1>

                        <p className="text-slate-500 mt-1">

                            Manage clinic users, permissions and administrator accounts.

                        </p>

                    </div>

                </div>



                <button

                    onClick={() => setShowAddModal(true)}

                    className="
                        flex
                        items-center
                        gap-2
                        bg-blue-600
                        hover:bg-blue-700
                        text-white
                        px-5
                        py-3
                        rounded-xl
                        shadow-lg
                        transition
                    "

                >

                    <Plus size={18} />

                    Add User

                </button>

            </div>



            {/* ========================= STATS ========================= */}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

                    <div className="flex justify-between">

                        <div>

                            <p className="text-slate-500 text-sm">

                                Total Users

                            </p>

                            <h2 className="text-4xl font-bold mt-3">

                                {totalUsers}

                            </h2>

                        </div>

                        <div className="h-14 w-14 rounded-xl bg-blue-100 flex items-center justify-center">

                            <Users
                                size={28}
                                className="text-blue-600"
                            />

                        </div>

                    </div>

                </div>



                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

                    <div className="flex justify-between">

                        <div>

                            <p className="text-slate-500 text-sm">

                                Active Users

                            </p>

                            <h2 className="text-4xl font-bold text-green-600 mt-3">

                                {activeUsers}

                            </h2>

                        </div>

                        <div className="h-14 w-14 rounded-xl bg-green-100 flex items-center justify-center">

                            <CheckCircle2
                                size={28}
                                className="text-green-600"
                            />

                        </div>

                    </div>

                </div>



                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

                    <div className="flex justify-between">

                        <div>

                            <p className="text-slate-500 text-sm">

                                Administrators

                            </p>

                            <h2 className="text-4xl font-bold text-purple-600 mt-3">

                                {adminUsers}

                            </h2>

                        </div>

                        <div className="h-14 w-14 rounded-xl bg-purple-100 flex items-center justify-center">

                            <Shield
                                size={28}
                                className="text-purple-600"
                            />

                        </div>

                    </div>

                </div>

            </div>



            {/* ========================= USERS CARD ========================= */}

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 p-6 border-b">

                    <div>

                        <h2 className="text-xl font-semibold text-slate-800">

                            User Management

                        </h2>

                        <p className="text-slate-500 text-sm mt-1">

                            Create, update and manage staff accounts.

                        </p>

                    </div>



                    <div className="relative">

                        <Search
                            size={18}
                            className="absolute left-3 top-3 text-slate-400"
                        />

                        <input

                            value={search}

                            onChange={(e) =>
                                setSearch(e.target.value)
                            }

                            placeholder="Search users..."

                            className="
                                w-72
                                pl-10
                                pr-4
                                py-3
                                rounded-xl
                                border
                                border-slate-300
                                focus:outline-none
                                focus:ring-2
                                focus:ring-blue-500
                            "

                        />

                    </div>

                </div>
                                <div className="overflow-x-auto">

                    <table className="w-full">

                        <thead className="bg-slate-50 border-b">

                            <tr>

                                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                    User
                                </th>

                                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                    Username
                                </th>

                                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                    Role
                                </th>

                                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                    Status
                                </th>

                                <th className="text-right px-6 py-4 text-sm font-semibold text-slate-600">
                                    Actions
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {filteredUsers.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan={5}
                                        className="py-20 text-center"
                                    >

                                        <div className="flex flex-col items-center">

                                            <Users
                                                size={52}
                                                className="text-slate-300"
                                            />

                                            <h3 className="mt-4 text-lg font-semibold text-slate-700">

                                                No users found

                                            </h3>

                                            <p className="text-slate-500 mt-1">

                                                Try another search or create a new user.

                                            </p>

                                        </div>

                                    </td>

                                </tr>

                            ) : (

                                filteredUsers.map((user) => (

                                    <tr
                                        key={user.id}
                                        className="border-b hover:bg-slate-50 transition"
                                    >

                                        {/* USER */}

                                        <td className="px-6 py-5">

                                            <div className="flex items-center gap-4">

                                                <div
                                                    className="
                                                        h-12
                                                        w-12
                                                        rounded-full
                                                        bg-blue-600
                                                        text-white
                                                        flex
                                                        items-center
                                                        justify-center
                                                        font-semibold
                                                        text-sm
                                                    "
                                                >

                                                    {(user.full_name || "U")
                                                        .split(" ")
                                                        .map(word => word[0])
                                                        .slice(0,2)
                                                        .join("")
                                                        .toUpperCase()}

                                                </div>

                                                <div>

                                                    <h4 className="font-semibold text-slate-800">

                                                        {user.full_name}

                                                    </h4>

                                                    <p className="text-sm text-slate-500">

                                                        ID #{user.id}

                                                    </p>

                                                </div>

                                            </div>

                                        </td>

                                        {/* USERNAME */}

                                        <td className="px-6 py-5">

                                            <span className="font-medium text-slate-700">

                                                {user.username}

                                            </span>

                                        </td>

                                        {/* ROLE */}

                                        <td className="px-6 py-5">

                                            <span
                                                className={`
                                                    px-3
                                                    py-1
                                                    rounded-full
                                                    text-xs
                                                    font-semibold

                                                    ${
                                                        user.role === "Admin"
                                                            ? "bg-red-100 text-red-700"

                                                        : user.role === "Doctor"
                                                            ? "bg-blue-100 text-blue-700"

                                                        : "bg-green-100 text-green-700"
                                                    }
                                                `}
                                            >

                                                {user.role}

                                            </span>

                                        </td>

                                        {/* STATUS */}

                                        <td className="px-6 py-5">

                                            <span
                                                className={`
                                                    px-3
                                                    py-1
                                                    rounded-full
                                                    text-xs
                                                    font-semibold

                                                    ${
                                                        user.is_active

                                                            ? "bg-green-100 text-green-700"

                                                            : "bg-red-100 text-red-700"
                                                    }
                                                `}
                                            >

                                                {user.is_active
                                                    ? "Active"
                                                    : "Disabled"}

                                            </span>

                                        </td>

                                        {/* ACTIONS */}

                                        <td className="px-6 py-5">

                                            <div className="flex justify-end gap-2">

                                                <button

                                                    onClick={() =>
                                                        setSelectedUser(user)
                                                    }

                                                    className="
                                                        px-4
                                                        py-2
                                                        rounded-lg
                                                        bg-blue-100
                                                        text-blue-700
                                                        hover:bg-blue-200
                                                        transition
                                                    "

                                                >

                                                    Edit

                                                </button>

                                                <button

                                                    className="
                                                        px-4
                                                        py-2
                                                        rounded-lg
                                                        bg-amber-100
                                                        text-amber-700
                                                        hover:bg-amber-200
                                                        transition
                                                    "

                                                >

                                                    Reset Password

                                                </button>

                                                {user.role !== "Admin" && (

                                                    <button

                                                        onClick={() => {

                                                            if (

                                                                window.confirm(

                                                                    `Disable ${user.full_name}?`

                                                                )

                                                            ) {

                                                                deleteUser(user.id);

                                                            }

                                                        }}

                                                        className="
                                                            px-4
                                                            py-2
                                                            rounded-lg
                                                            bg-red-100
                                                            text-red-600
                                                            hover:bg-red-200
                                                            transition
                                                        "

                                                    >

                                                        Disable

                                                    </button>

                                                )}

                                            </div>

                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

            </div>
                        {/* ========================= MODALS ========================= */}

            <AddUserModal
                open={showAddModal}
                onClose={() => setShowAddModal(false)}
                onSubmit={(data) => {
                    createUser(data);
                    setShowAddModal(false);
                }}
            />

            {selectedUser && (

                <EditUserModal
                    user={selectedUser}
                    onClose={() => setSelectedUser(null)}
                    onSubmit={(id, data) => {

                        updateUser(id, data);

                        setSelectedUser(null);

                    }}
                />

            )}

        </div>

    );

}