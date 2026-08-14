import { useState } from "react";

function Colors() {
    const colors = [
        { id: "blue", name: "Titâneo Azul", image: "/img/iphone-blue.jpg", colorClasse: "bg-blue-500" },
        { id: "silver", name: "Titâneo Natural", image: "/img/iphone-silver.jpg", colorClasse: "bg-gray-300" },
        { id: "orange", name: "Titâneo Laranja", image: "/img/iphone-orange.jpg", colorClasse: "bg-orange-500" }
    ];

    const models = [
        { name: "Pro Max", screen: "6.9 polegadas", storage: "256GB ou 1TB", battery: "33h de video", weight: "221g" },
        { name: "Pro", screen: "6.3 polegadas", storage: "128GB, 256GB ou 512GB", battery: "29h de video", weight: "199g" }
    ];

    const [selectedColor, setSelectedColor] = useState("blue");

    return (
        <section id="colors" className="bg-black px-4 py-16 md:px-8 md:py-20">
            <div className="mx-auto max-w-7xl">
                <div className="mb-10 text-center md:mb-16">
                    <h2 className="mb-4 text-3xl font-bold md:text-6xl">Escolha sua cor</h2>
                    <p className="text-base text-gray-400 md:text-xl">Quatro acabamentos em titâneo lindo</p>
                </div>

                <div className="mb-10 flex justify-center md:mb-12">
                    <div className="relative w-full max-w-3xl">
                        <div className="relative flex min-h-[260px] items-center justify-center md:min-h-[500px]">
                            <img
                                src={colors.find((color) => color.id === selectedColor).image}
                                alt={colors.find((color) => color.id === selectedColor).name}
                                className="mx-auto max-h-[420px] w-full max-w-full object-contain md:max-h-[600px]"
                            />
                        </div>

                        <div className="absolute bottom-4 left-0 right-0 text-center md:bottom-8">
                            <div className="inline-block rounded-full bg-black/40 px-6 py-3 backdrop-blur-md md:px-8 md:py-4">
                                <h3 className="text-lg font-semibold md:text-2xl">
                                    {colors.find((color) => color.id === selectedColor).name}
                                </h3>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mb-10 flex flex-wrap items-center justify-center gap-3 md:gap-4">
                    {colors.map((color) => (
                        <button
                            key={color.id}
                            onClick={() => setSelectedColor(color.id)}
                            className="relative cursor-pointer transition-all duration-300"
                        >
                            <div className={`h-12 w-12 rounded-full border-4 md:h-16 md:w-16 ${color.colorClasse} ${selectedColor === color.id ? "border-white" : "border-gray-600"}`} />
                        </button>
                    ))}
                </div>

                <div className="grid gap-8 md:grid-cols-2">
                    {models.map((model, index) => (
                        <div key={index} className="rounded-3xl border border-gray-800 bg-gradient-to-br from-gray-900 to-transparent p-6 md:p-8">
                            <h3 className="mb-3 text-2xl font-bold">{model.name}</h3>
                            <p className="mb-4 text-gray-400">{model.screen}</p>

                            <ul className="space-y-2 text-gray-300">
                                <li>{model.storage}</li>
                                <li>{model.battery}</li>
                                <li>{model.weight}</li>
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center md:mt-16">
                    <button className="mb-4 w-full rounded-full bg-blue-700 px-6 py-4 text-base font-medium text-white shadow-md shadow-blue-500/50 transition-all duration-300 hover:scale-105 hover:bg-blue-800 md:w-auto md:px-12 md:text-lg cursor-pointer">
                        Compre agora apartir de 1.749.314 KZ
                    </button>
                </div>

                <p className="text-center text-sm text-gray-300 md:text-base">Ou até 12x de 174.755 KZ sem juros</p>
            </div>
        </section>
    );
}

export default Colors;