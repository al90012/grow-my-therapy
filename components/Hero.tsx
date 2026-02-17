import Image from "next/image";
import Container from "./Container";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section className="bg-white py-16 md:py-20 overflow-hidden">
      <Container>
        <div className="flex flex-col-reverse items-center gap-10 md:grid md:grid-cols-12 md:gap-8 lg:gap-16">
          <div className="w-full md:col-span-6 lg:col-span-6">
            <Reveal variant="fade-in-up">
              <span className="mb-4 block text-sm font-bold uppercase tracking-widest text-accentDark">
                Santa Monica, CA
              </span>
            </Reveal>
            
            <Reveal variant="fade-in-up" delay={100}>
              <h1 className="mb-6 font-heading text-4xl font-bold leading-[1.15] text-primary md:text-5xl lg:text-5xl">
                Anxiety & Trauma Therapy <br className="hidden md:block"/> in Santa Monica, CA
              </h1>
            </Reveal>

            <Reveal variant="fade-in-up" delay={200}>
              <p className="mb-8 text-base leading-relaxed text-neutral-600 md:mb-8 md:text-lg max-w-lg">
                You deserve a space where you can feel heard, understood, and
                safe. I help adults navigate anxiety, trauma, and burnout through
                evidence-based therapy.
              </p>
            </Reveal>

            <Reveal variant="fade-in-up" delay={300}>
              <div className="flex flex-col gap-4 sm:flex-row items-start">
                <button className="btn-primary">
                  Schedule Consultation
                </button>
                <button className="btn-outline">
                  My Approach
                </button>
              </div>
            </Reveal>

            <Reveal variant="fade-in" delay={500}>
              <div className="mt-10 flex items-center gap-5">
                 <div className="flex -space-x-4">
                    {["/pic1.png", "/pic2.png", "/pic3.png"].map((src, i) => (
                        <div key={i} className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-white shadow-sm">
                            <Image src={src} alt="Client" fill className="object-cover" />
                        </div>
                    ))}
                 </div>
                 <div className="text-sm font-medium text-neutral-500">
                    <p className="text-primary font-bold">Client-Centered Care</p>
                    <p>In-Person & Telehealth</p>
                 </div>
              </div>
            </Reveal>
          </div>

          <div className="relative w-full md:col-span-6 lg:col-span-6 md:pl-8">
             <div className="relative">
                {/* Decorative Elements */}
                <div className="absolute -left-12 top-10 -z-10 h-32 w-32 rounded-full bg-accent/10 blur-2xl"></div>
                <div className="absolute -right-12 bottom-10 -z-10 h-40 w-40 rounded-full bg-secondary blur-2xl"></div>

                <Reveal variant="fade-in" duration={1000} delay={200} width="100%">
                  <div className="relative mx-auto aspect-[3/4] w-full max-w-[380px] max-h-[480px] overflow-hidden rounded-2xl md:ml-auto shadow-2xl">
                    <Image
                      src="/dr-maya-reynolds.png"
                      alt="Dr. Maya Reynolds - Licensed Therapist in Santa Monica, CA"
                      fill
                      className="object-cover"
                      priority
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    
                    {/* Glassmorphism Badge */}
                    <div className="absolute bottom-6 left-6 right-6 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 p-4 text-white shadow-xl">
                        <p className="font-heading text-lg">Dr. Maya Reynolds</p>
                        <p className="text-sm opacity-90">Licensed Clinical Therapist</p>
                    </div>
                  </div>
                </Reveal>
             </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
