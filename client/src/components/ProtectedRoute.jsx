import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function ProtectedRoute() {
    const { isAuthenticated, isLoading } = useSelector((state) => state.auth);

    if (isLoading) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-ivory">
                <div className="text-center">
                    <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-obsidian border-t-transparent" />
                    <p className="mt-4 text-sm text-stone">
                        Restoring your session...
                    </p>
                </div>
            </main>
        )
    }

    if (!isAuthenticated) {
        return <Navigate to="/" replace />
    }

    return <Outlet />
}



