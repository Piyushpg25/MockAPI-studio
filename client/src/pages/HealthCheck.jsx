import { useEffect, useState } from 'react';
import api from '../services/api.js';

export const HealthCheck = () => {
    const [serverData, setServerData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        const checkServer = async () => {
            try {
                const response = await api.get("/api/health");

                setServerData(response.data)
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    err.message ||
                    "Unable to connect to backend"
                )
            } finally {
                setLoading(false)
            }
        }
        checkServer()
    }, [])
    return (
        <main className='min-h-screen bg-slate-950 flex items-center justify-center px-6'>
            <div className="w-full max-w-lg rounded-xl border border-slate-800 bg-slate-900 p-8">

                <h1 className="text-2xl font-bold text-white">
                    Backend Connection Test
                </h1>

                {loading && (
                    <p className='mt-5 text-blue-400'>
                        Checking backend connection...
                    </p>
                )}

                {error && (
                    <div className="mt-5 rounded-lg bg-red-500/10 p-4 text-red-400">{error}</div>
                )}

                {serverData && (
                    <div className="mt-5 rounded-lg bg-green-500/10 p-4">

                        <p className="font-semibold text-green-400">Backend Connected Successfully</p>

                        <p className="mt-3 text-sm text-slate-300">
                            {serverData.message}
                        </p>

                        <p className="mt-2 text-xs text-slate-400">
                            Timestamp: {serverData.timestamp}
                        </p>

                        <p className="mt-3 text-xs text-green-400">
                            HTTP Status: 200 OK
                        </p>
                    </div>
                )}
            </div>

        </main>
    )
}
