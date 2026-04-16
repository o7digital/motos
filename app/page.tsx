export default function MotoTireMockup() {
  const categories = [
    {
      title: "Neumáticos de calle",
      desc: "Ideales para uso urbano, excelente agarre y seguridad en asfalto.",
      price: "Desde $1,290 MXN",
    },
    {
      title: "Neumáticos deportivos",
      desc: "Máximo rendimiento, velocidad y control en curvas.",
      price: "Desde $1,890 MXN",
    },
    {
      title: "Doble propósito",
      desc: "Perfectos para carretera y caminos mixtos.",
      price: "Desde $1,650 MXN",
    },
    {
      title: "Touring",
      desc: "Durabilidad y confort para viajes largos.",
      price: "Desde $2,150 MXN",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/35 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-8">
          <div className="text-2xl font-black tracking-tight text-white drop-shadow-lg">
            MotoTires
          </div>
          <nav className="hidden gap-6 text-sm md:flex">
            <a
              href="#"
              className="text-white/80 transition-all duration-300 hover:text-orange-300 hover:drop-shadow-[0_0_12px_rgba(251,146,60,0.55)]"
            >
              Inicio
            </a>
            <a
              href="#catalogo"
              className="text-white/80 transition-all duration-300 hover:text-orange-300 hover:drop-shadow-[0_0_12px_rgba(251,146,60,0.55)]"
            >
              Catálogo
            </a>
            <a
              href="#"
              className="text-white/80 transition-all duration-300 hover:text-orange-300 hover:drop-shadow-[0_0_12px_rgba(251,146,60,0.55)]"
            >
              Promos
            </a>
            <a
              href="#"
              className="text-white/80 transition-all duration-300 hover:text-orange-300 hover:drop-shadow-[0_0_12px_rgba(251,146,60,0.55)]"
            >
              Contacto
            </a>
          </nav>
          <button className="rounded-full bg-gradient-to-r from-red-700 via-red-600 to-orange-500 px-5 py-2 text-sm font-bold shadow-lg shadow-red-900/40 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:shadow-orange-500/35">
            Cotizar
          </button>
        </div>
      </header>

      <section className="relative h-screen w-full overflow-hidden">
        <div
          className="absolute inset-0 scale-[1.03] bg-cover bg-center"
          style={{
            backgroundImage: "url('/hero.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <div className="absolute -left-12 top-1/3 h-64 w-64 rounded-full bg-orange-500/10 blur-3xl" />
        <div className="absolute right-0 top-8 h-72 w-72 rounded-full bg-red-500/10 blur-3xl" />

        <div className="relative z-10 flex h-full items-center px-6 pt-16 md:px-8">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-black leading-[0.92] tracking-[-0.04em] drop-shadow-2xl md:text-7xl xl:text-8xl">
              POTENCIA TU MOTO
              <span className="block text-orange-500">CON LOS MEJORES NEUMÁTICOS</span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/75 md:text-xl">
              Venta de neumáticos premium para motocicletas. Rendimiento,
              seguridad y estilo en cada kilómetro.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <button className="rounded-full bg-gradient-to-r from-red-700 via-red-600 to-orange-500 px-7 py-3.5 font-bold shadow-xl shadow-red-900/40 transition-all duration-300 hover:scale-[1.03] hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-orange-500/35">
                Ver catálogo
              </button>
              <button className="rounded-full border border-white/35 bg-white/5 px-7 py-3.5 font-bold shadow-lg shadow-black/40 backdrop-blur-sm transition-all duration-300 hover:scale-[1.03] hover:-translate-y-0.5 hover:bg-white/15 hover:shadow-xl">
                WhatsApp
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="catalogo" className="mx-auto max-w-7xl px-6 py-24 md:px-8">
        <h2 className="mb-12 text-4xl font-black tracking-tight md:text-5xl">
          Categorías
        </h2>

        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-4">
          {categories.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-white/10 bg-gradient-to-b from-neutral-900 to-black p-7 shadow-xl shadow-black/40 transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.01] hover:border-orange-400/80 hover:shadow-2xl hover:shadow-orange-500/20"
            >
              <div className="flex h-32 items-center justify-center border border-dashed border-white/20 bg-black/80 text-white/40 transition-all duration-300 group-hover:border-orange-400/40 group-hover:text-white/55">
                Imagen
              </div>
              <h3 className="mt-5 text-xl font-bold tracking-tight">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{item.desc}</p>
              <div className="mt-5 font-bold text-orange-400">{item.price}</div>
              <button className="mt-5 w-full rounded-full bg-white py-2.5 font-bold text-black shadow-md shadow-black/35 transition-all duration-300 hover:scale-[1.03] hover:-translate-y-0.5 hover:shadow-xl">
                Ver más
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
