export default function PlaceholderPage({ title }: { title: string }) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center p-8">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 max-w-md w-full">
                <h1 className="text-2xl font-bold text-white mb-4">{title}</h1>
                <div className="h-1 w-20 bg-blue-500 mx-auto rounded-full mb-6" />
                <p className="text-slate-400">
                    This module is currently initializing. The autonomous agent is gathering required data.
                </p>
                <button className="mt-8 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-sm transition-colors">
                    Return to Dashboard
                </button>
            </div>
        </div>
    );
}
