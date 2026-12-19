function App() {
  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
      <div className="max-w-xl text-center">
        <div className="mb-4 inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
          Developer Tools SaaS
        </div>

        <h1 className="text-4xl font-bold text-white sm:text-5xl">
          MockAPI Studio
        </h1>

        <p className="mt-4 text-slate-400">
          Create, configure, test and share custom mock REST APIs.
        </p>

        <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm text-slate-400">Project Status</p>

          <p className="mt-2 text-lg font-semibold text-green-400">
            Frontend Initialized Successfully
          </p>
        </div>
      </div>
    </main>
  );
}

export default App;
