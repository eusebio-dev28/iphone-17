

function Footer() {
    const sections = [
        {
            title: "Comprar e saber mais",
            Links: ["iPhone 17 Pro", "iPhone 17 Pro", "Comparar modelos", "Acessorios"]
        },
        {
            title: "Especificações",
            Links: ["Caracteristica técnicas", "câmera", "bateria", "Display"]
        },
        {
            title: "Suporte",
            Links: ["Suporte ao iPhone", "AppleCare+", "iOS 19", "Contato"]
        },
        {
            title: "Apple",
            Links: ["Sobre Apple", "Newsroon", "Privacidade", "Carreiras"]
        }
    ];

    const linkbotom = ["Politica de privacidade", "Termos de uso", "Vendas"];

    return (
        <footer className="border border-gray-800 bg-gray-900">
            <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-12">
                <div className="mb-8 grid gap-8 sm:grid-cols-2 md:grid-cols-4">
                    {sections.map((section, index) => (
                        <div key={index}>
                            <h4 className="mb-4 font-semibold">{section.title}</h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                {section.Links.map((link, linkIndex) => (
                                    <li key={linkIndex}>
                                        <a href="#" className="cursor-pointer hover:text-white">{link}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="border-t border-gray-800 pt-6">
                    <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
                        <p className="text-center text-sm text-gray-300 md:text-left md:text-base">
                            Copyright 2026 App Inc. Todos os direitos reservados.
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-gray-400 md:gap-6 md:text-base">
                            {linkbotom.map((link, index) => (
                                <a href="#" key={index} className="text-white hover:text-white">
                                    {link}
                                </a>
                            ))}
                        </div>
                    </div>
                    <p className="mt-6 text-center text-xs text-gray-500 md:text-left">Eusébio Marcos Jimbi - Desenvolver Front-hend</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer