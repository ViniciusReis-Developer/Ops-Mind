import type { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

interface Props {
    children: ReactNode;
}

export default function AppLayout({ children }: Props){
    return (
        <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
            <Sidebar />

            <div className="flex-1 flex flex-col">
                <Header />

                <main className="p-6 overflow-auto">
                    <div className="mx-auto max-w-6x1">{children}</div>
                </main>
            </div>
        </div>
    );
}