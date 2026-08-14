function Highligth() {
    return (
        <section className="px-4 py-12 md:px-6 md:py-20" id="design">
            <div className="mx-auto max-w-6xl">
                <div className="mb-10 text-center">
                    <h2 className="text-2xl font-bold md:text-5xl">Design revolucionário</h2>
                    <p className="mt-4 text-sm text-gray-300 md:text-base">Cada detalhe foi pensado para criar a melhor experiência</p>
                </div>

                <div className="mb-12 grid gap-8 md:mb-15 md:grid-cols-2">
                    <div className="rounded-2xl bg-white/5 p-4 transition-all duration-300 hover:scale-105 ">
                        <img
                            src="/img/titanium-design.jpg"
                            alt="iphone"
                            className="h-56 w-full rounded-xl object-cover md:h-72"
                        />
                        <h3 className="mt-4 text-xl font-semibold md:text-2xl">Titâneo Premium</h3>
                        <p className="mt-2 text-sm text-gray-300 md:text-base">
                            Estrutura em titâneo de grau aeroespacial. O smartphone mais forte e leve.
                        </p>
                    </div>

                    <div className="rounded-2xl bg-white/5 p-4 transition-all duration-300 hover:scale-105 ">
                        <img
                            src="/img/ios-features.jpg"
                            alt="chip"
                            className="h-56 w-full rounded-xl object-cover md:h-72"
                        />
                        <h3 className="mt-4 text-xl font-semibold md:text-2xl">IOS 26</h3>
                        <p className="mt-2 text-sm text-gray-300 md:text-base">
                            O sistema operacional mais avançado do mundo com IA integrado
                        </p>
                    </div>
                </div>

                <div className="mb-12 rounded-3xl bg-gray-900 p-6 md:p-12" id="performance">
                    <h3 className="mb-6 text-3xl font-bold text-gradient md:text-4xl">A18 Pro</h3>
                    <p className="mb-6 text-sm font-bold md:text-base">O chip mais poderoso usado em um smartphone</p>
                    <img className="mb-4 w-full rounded-2xl" src="/img/chip-a18-pro.jpg" alt="chip" />

                    <ul className="space-y-3 text-sm text-gray-300 md:text-base">
                        <li>CPU 20% mais rapido</li>
                        <li>GPU 25% mais eficiente</li>
                        <li>Neural engine com 16 núcleos</li>
                        <li>Ray tracing acelerado por hardware</li>
                    </ul>
                </div>

                <div id="camera" className="text-center">
                    <h3 className="mb-8 text-2xl font-bold md:mb-10 md:text-4xl">Sistema de câmera Pro avançado</h3>

                    <div className="grid gap-6 md:grid-cols-3">
                        <div className="cursor-pointer rounded-2xl bg-gray-900 p-6 transition-all duration-300 hover:scale-105 md:p-8">
                            <div className="mb-4 text-3xl font-bold text-blue-600 md:text-4xl">48MP</div>
                            <h4 className="mb-2 text-lg font-semibold md:text-xl">Principal</h4>
                            <p className="text-sm text-gray-400 md:text-base">Sensor quad-pexel com foco altomatico</p>
                        </div>

                        <div className="cursor-pointer rounded-2xl bg-gray-900 p-6 transition-all duration-300 hover:scale-105 md:p-8">
                            <div className="mb-4 text-3xl font-bold text-orange-500 md:text-4xl">12MP</div>
                            <h4 className="mb-2 text-lg font-semibold md:text-xl">Ultra Wide</h4>
                            <p className="text-sm text-gray-400 md:text-base">Campo de visão 120º com modo noturno</p>
                        </div>

                        <div className="cursor-pointer rounded-2xl bg-gray-900 p-6 transition-all duration-300 hover:scale-105 md:p-8">
                            <div className="mb-4 text-3xl font-bold text-blue-600 md:text-4xl">48MP</div>
                            <h4 className="mb-2 text-lg font-semibold md:text-xl">Principal</h4>
                            <p className="text-sm text-gray-400 md:text-base">Zoom óptico de 5x com estabilização</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Highligth