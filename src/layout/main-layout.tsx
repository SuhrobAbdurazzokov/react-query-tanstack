import { Outlet, NavLink } from "react-router-dom";

export const MainLayout = () => {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <header className="bg-white shadow-sm border-b">
                <div className="container max-w-6xl mx-auto flex items-center justify-between h-16 px-4">
                    <h1 className="text-2xl font-bold text-indigo-600">
                        Tanstack
                    </h1>

                    <nav className="flex items-center gap-6">
                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                isActive
                                    ? "text-indigo-600 font-medium"
                                    : "text-gray-600 hover:text-indigo-600"
                            }
                        >
                            Home
                        </NavLink>
                    </nav>
                </div>
            </header>

            <main className="container max-w-6xl mx-auto flex-1 px-4 py-10">
                <Outlet />
            </main>

            <footer className="bg-white border-t py-4 text-center text-gray-500 text-sm">
                © 2025 React query with tanstack
            </footer>
        </div>
    );
};
