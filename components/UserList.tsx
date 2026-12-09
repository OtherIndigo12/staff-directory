"use client";

import { getUser } from "@/lib/user";
import {User} from "@/types/user";
import Image from "next/image";
import  { FormEvent, useEffect, useState} from "react";
import UserCard from "./UserCard";

const UserList = () => {
    const [userList, setUserList] = useState<User[]>([]);
    const [loading, setloading] = useState(true);
    const [search, setSearch] = useState("");
    const [query, setQuery] = useState("");

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setQuery(search);

        console.log("Now Currently Searching For", search);
    }

    const matches = userList.filter((user) =>
        user.name.toLowerCase().includes(query.toLowerCase().trim())
    )

    useEffect(() => {
        const loadUser = async () => {
            const data = await getUser();

            setUserList(data);
            setloading(false);
        }

        loadUser();
    }, []);

    if (loading) {
        return <p className="text-white">Currently Loading the List...</p>;
    }

    if (userList.length === 0 ) {
        return <p className="text-white">No Users Have Appeared</p>
    }

    return (
    <div>
        <form onSubmit={handleSubmit} className="mb-6 flex gap-2 mr-25 ml-25">
            <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search a Person by Name!"
                className="flex-1 rounded-sm border border-zinc-300 px-3 py-2 text-black bg-white"
            />
            <button
                type="submit"
                className="rounded-sm bg-yellow-400 px-4 py-2 text-white border-white"
            >
            Search   
            </button>
        </form>
        
        {
            matches.length === 0 ? (
                <p className="text-white">Nothing Matched {query} so far....</p>
            )

                :
                (
                    <ul className="space-y-2">
                    {matches.map((user) => (
                        <UserCard key={user.name} id={user.id} name={user.name} email={user.email} company={user.company}/>
                    ))}
                </ul>

            )}
    </div>
    
  )
}

export default UserList