export function SignatureSection() {
  return (
    <section className="relative py-32 md:py-48 overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: `url('/elegant-luxury-spa-interior-with-soft-champagne-to.jpg')`,
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-foreground/60" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="text-sm font-medium tracking-[0.3em] uppercase text-primary-foreground/60 mb-6">
          The Xtílo Experience
        </p>

        <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl font-light text-primary-foreground leading-tight mb-8 text-balance">
          Where Luxury Meets <span className="italic">Intention</span>
        </h2>

        <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed max-w-2xl mx-auto text-pretty">
          Every moment at Xtílo is designed to transcend the ordinary. From the gentle ambiance to the expert touch of
          our specialists, experience beauty care elevated to an art form.
        </p>
      </div>
    </section>
  )
}
