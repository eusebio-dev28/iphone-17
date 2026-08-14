function Hero() {
    return (
        <section className="relative h-[72vh] overflow-hidden bg-black pt-20 md:h-screen">
            <div className="mx-auto max-w-6xl px-3 md:px-4">
                <img
                    src="/img/hero.jpg"
                    alt="Hero"
                    className="h-[72vh] w-full rounded-2xl object-cover opacity-90 md:h-auto"
                />

                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/80"></div>
            </div>

            <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 animate-bounce md:bottom-8">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="h-6 w-6 md:h-7 md:w-7">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3" />
                </svg>
            </div>
        </section>
    )
}

export default Hero