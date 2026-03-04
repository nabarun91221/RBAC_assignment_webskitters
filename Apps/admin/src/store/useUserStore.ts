import { create } from "zustand";

export interface User {
    _id: string;
    name: string;
    email: string;
    role: "USER" | "ADMIN" | "SUPERADMIN";
}

interface UserState {
    user: User | null;
    setUser: (user: User | null) => void;
    users: User[];
    setUsers: (users: User[]) => void;
}

const useUserStore = create<UserState>((set) => ({
    user: null,

    setUser: (user) =>
        set({
            user,
        }),
    users: [],

    setUsers: (users) =>
        set({
            users,
        }),
}));

export default useUserStore;
