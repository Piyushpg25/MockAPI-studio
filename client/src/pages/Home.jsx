import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export const Home = () => {
    const appName = useSelector(
        (state) => state.app.appName
    )
    return (
        <main className='min-h-screen bg-slate-950 flex items-center justify-center px-6'>
            <div className='max-w-xl text-center'>
                <span className="inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
                    Developer Tools SaaS
                </span>

                <h1 className="mt-5 text-4xl font-bold text-white sm:text-5xl">
                    {appName}
                </h1>

                <p className="mt-4 text-slate-400">
                    Create, configure , test and share custom mock REST APIs.
                </p>

                <Link to="/health" className='mt-8 inline-block rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700'>
                    Test Backend Connection
                </Link>
            </div>
        </main>
    )
}
