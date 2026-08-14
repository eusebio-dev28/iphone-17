
function NavBar() {
    return (
        <nav className="fixed top-0 z-50 w-full bg-black/80 backdrop-blur-md">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2 px-3 py-3 sm:gap-4 md:gap-8 md:px-6">
                <a href="#design" className="cursor-pointer text-sm hover:text-gray-300 md:text-base">Design</a>
                <a href="#camera" className="cursor-pointer text-sm hover:text-gray-300 md:text-base">Camera</a>
                <a href="#performance" className="cursor-pointer text-sm hover:text-gray-300 md:text-base">Performance</a>
                <a href="#colors" className="cursor-pointer text-sm hover:text-gray-300 md:text-base">Cores</a>
                <button className="cursor-pointer rounded-full bg-blue-600 px-4 py-2 text-sm hover:bg-blue-700 md:px-6 md:text-base">
                    Mostrar
                </button>
            </div>
        </nav>
    )
}

export default NavBar