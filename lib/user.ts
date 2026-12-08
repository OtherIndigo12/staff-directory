import {User} from "@/types/user";

export const getUser = async (): Promise<User[]> => {
    try {
        const res = await fetch ("https://jsonplaceholder.typicode.com/users");

        if (!res.ok) {
            throw new Error("User Directory is not working....." + res.status);
        }

        return await res.json();

    } catch (error) {
        console.log(error);
        return [];
    }
}