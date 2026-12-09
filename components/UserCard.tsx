import Image from "next/image";
import react from 'react';

interface UserProps {
    id: string;
    name: string;
    email: string;
    company: {
        name: string;
    }

}

const UserCard = ({ id, name, email, company}: UserProps) => {
    return (
        <li className="flex items-center font-bold gap-3 lg:mr-15 lg:ml-15 mb-3 text-white rounded-sm border border-zinc-200 px-4 py-3">{id}
            <Image
                src="/volcarona.png"
                alt="Volcarona"
                width={96}
                height={96}
                className="h-10 w-10 rounded-sm"
            />
            <span className="font-bold text-xl text-yellow-300">{name}</span>
            <span className="font-medium text-white">{email}</span>
            <span className="ml-auto rounded-sm bg-zinc-100 px-2 py-1 text-sm text-zinc-600">Company: {company.name}</span>
        </li>
    )
}

export default UserCard