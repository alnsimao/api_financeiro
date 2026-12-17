export default function Modal({ title, children, onClose }) {

    return (
        <div className="fixed inset-0 z-50 flex items-center
                        justify-center bg-black/40 backdrop-blur-sm">

            <div className="p-6 bg-[#1e293b] rounded-xl
                            border border-slate-700 shadow-lg
                            w-full max-w-md mx-4">

                <h2 className="text-xl font-bold text-white mb-4">
                    {title}
                </h2>

                {children}

                <button
                    onClick={onClose}
                    className="mt-4 px-4 py-2 bg-slate-700/50
                               text-white rounded-lg hover:bg-slate-700"
                >
                    Fechar
                </button>

            </div>
        </div>
    );
}