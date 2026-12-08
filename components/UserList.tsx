"use client";

import { getUser } from "@/lib/user";
import {User} from "@/types/user";
import Image from "next/image";
import  {useEffect, useState} from "react";

const UserList = () => {
    const [userList, setUserList] = useState<User[]>([]);
    const [loading, setloading] = useState(true);

    useEffect(() => {
        const loadUser = async () => {
            const data = await getUser();

            setUserList(data);
            setloading(false);
        }

        loadUser();
    }, []);

    if (loading) {
        return <p className="text-zinc-500">Currently Loading the List...</p>;
    }

    if (userList.length === 0 ) {
        return <p className="text-zinc-500">No Users Have Appeared</p>
    }

    return (
    <ul className="space-y-2">
        {
            userList.map((user) => (
                <li key={user.name} className="flex items-center font-bold gap-3 lg:mr-15 lg:ml-15 mb-3 text-white rounded-sm border border-zinc-200 px-4 py-3">{user.id}
                    <Image
                        src="/volcarona.png"
                        alt="Volcarona"
                        width={96}
                        height={96}
                        className="h-10 w-10 rounded-sm"
                    />
                    <span className="font-bold text-xl text-yellow-300">{user.name}</span>
                    <span className="font-medium text-white">{user.email}</span>
                    <span className="ml-auto rounded-sm bg-zinc-100 px-2 py-1 text-sm text-zinc-600">Company: {user.company.name}</span>
                </li>
            ))
        }
    </ul>
  )
}

export default UserList