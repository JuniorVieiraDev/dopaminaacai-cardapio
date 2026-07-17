import heroImage from "@/assets/hero-acai.jpg";

export function Hero() {
  return (
    <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 gradient-hero" />
      
      <div className="relative z-10 text-center px-4 animate-fade-in">
        <h1 className="font-display text-5xl md:text-7xl mb-4 ">
          Dopamina Açaí
        </h1>
        <p className="text-lg md:text-xl text-foreground/90 max-w-2xl mx-auto">
          Açaí e brownies artesanais que são pura felicidade em cada colherada
        </p>
      </div>
    </section>
  );
}
