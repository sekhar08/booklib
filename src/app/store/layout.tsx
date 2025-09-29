
import Sidebar from "../ui/sidebar/Sidebar";
import { StoreProvider } from "../provider"

export const metadata = {
    title: "Book Store",
    description: "A simple book store layout",
};



export default function BookStoreLayout({
    children,
    }: Readonly<{
    children: React.ReactNode;
    }>) {
    return (
        <StoreProvider>
            <div className="min-h-screen flex">
                <div className="w-64 bg-gray-500 p-4">
                    <Sidebar />
                </div>
                <div className="flex-1 p-4">
                    {children}
                </div>
            </div>
        </StoreProvider>
    );
}
