import { useState, useEffect } from "react";
import Modal from "../components/Modal.jsx";    

export default function Categories() {

    const [categories, setCategories] = useState([]);
    const token = localStorage.getItem("token");

    const [selectedCategory, setSelectedCategory] = useState(null);
    const [isCreatedModal,setIsCreatedModal] = useState(false);


    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await fetch(
                "http://localhost:8080/api/categories/",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (!response.ok) {
                throw new Error(`HTTP error: ${response.status}`);
            }

            const data = await response.json();

            console.log(data);
            setCategories(data);

        } catch (error) {
            console.error("Error fetching categories:", error);
        }
    };

    return (
        <>
            {/* Cabeçalho da página */}
        <div className=" flex justify-between items-center mb-6">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">
                    Categorias
                </h1>
                <p className="text-slate-400 text-sm">
                    Gerencie suas categorias financeiras.
                </p>
               </div> 

                <button onClick={()=> setIsCreatedModal(true)} className="bg-emerald-500 hover:bg-emerald-600 text-slate-900 px-4 py-2 rounded-lg">
                    Criar Categoria
                </button>

                
            </div>

            {/* Tabela de categorias */}
            <div className="bg-[#1e293b] rounded-xl border border-slate-700 overflow-hidden shadow-lg">

                <table className="w-full text-left">

                    <thead className="bg-slate-700/50 text-slate-300">
                        <tr>
                            <th className="p-4">Nome</th>
                            <th className="p-4">Tipo</th>
                            <th className="p-4">Data de criação</th>
                            <th className="p-4">Ações</th>
                        </tr>
                    </thead>

                    <tbody>
                        {categories.map((category) => (
                            <tr
                                key={category.id}
                                className="border-b border-slate-700 hover:bg-slate-700/50 transition-colors"
                            >
                                <td className="p-4 font-medium">
                                    {category.name}
                                </td>

                                <td className="p-4">
                                    <span className={
                                        "px-3 py-1 rounded-full text-sm font-medium " +
                                        (category.type === "INCOME"
                                            ? "bg-emerald-500/10 text-emerald-400"
                                            : "bg-rose-500/10 text-rose-400")
                                    }>
                                        {category.type === "INCOME"
                                            ? "Receita"
                                            : "Despesa"}
                                    </span>
                                </td>

                                <td className="p-4 text-slate-400">
                                    {new Date(category.createdAt)
                                        .toLocaleDateString("pt-BR")}
                                </td>
                                <td className="p-4">
                                    <button
                                        onClick={() => setSelectedCategory(category)}
                                        className="px-4 py-2 bg-slate-700/50 text-slate-300 rounded-lg hover:bg-slate-700 transition-colors"
                                    >
                                        Editar
                                    </button>
                                    
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {/* Quantidade de categorias */}
            <p className="mt-4 text-sm text-slate-400">
                Total de categorias: {categories.length}
            </p>
            {isCreatedModal && (
                                        <Modal
                                            title="Criar Categoria"
                                            onClose={() => setIsCreatedModal(false)}
                                        >
                                            <p>Criar nova categoria</p>
                                        </Modal>
                                    )}
            {selectedCategory && (
                <Modal
                    title="Editar Categoria"
                    onClose={() => setSelectedCategory(null)}
                >
                    <p>{selectedCategory.name}</p>
                    <p>{selectedCategory.type}</p>
                </Modal>
            )}


            
        </>
    );
}