import React from "react";
import Image from "next/image";
import Container from "./Container";
import Reveal from "./Reveal";

const Office = () => {
  return (
    <section
      id="office"
      aria-labelledby="office-heading"
      className="scroll-mt-28 bg-secondary py-20 border-y border-neutral-200 relative"
    >
      <Container>
        <div className="mb-10 max-w-3xl">
          <Reveal variant="fade-in-up">
            <span className="mb-4 inline-flex rounded-full bg-primary px-4 py-1 text-xs font-semibold uppercase tracking-wider text-white">
              Our Office
            </span>
            <h2 id="office-heading" className="mb-6 heading-lg text-primary">
              A Calm Space in Santa Monica
            </h2>
          </Reveal>
          <Reveal variant="fade-in-up" delay={100}>
            <p className="text-body-lg">
              My Santa Monica office is designed to feel warm, welcoming, and
              safe. It&apos;s a place where you can feel comfortable being yourself
              and doing the deep work of healing.
            </p>
          </Reveal>
        </div>

        <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {[
            { src: "/office1.jpeg", alt: "Dr. Maya Reynolds therapy office" },
            { src: "/office2.jpeg", alt: "Therapy office interior" },
            { src: "/office-3.png", alt: "Modern therapy space" }
          ].map((img, i) => (
            <div key={i} className={i === 1 ? "md:mt-12" : ""}>
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-sm transition-all duration-700 hover:shadow-xl hover:-translate-y-2 group bg-neutral-100">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <Reveal variant="fade-in-up" className="h-full">
            <div className="card h-full">
              <h3 className="mb-8 heading-md text-primary">
                What to Expect
              </h3>
              <ul className="space-y-8">
                {[
                  { title: "Comfortable & Private", desc: "A welcoming space designed for deep reflection and healing, away from the noise of daily life." },
                  { title: "Natural Light", desc: "Warm natural light and calming aesthetics create a peaceful atmosphere that puts you at ease." },
                  { title: "Professional & Warm", desc: "A perfect balance of professional clinical care with a human, welcoming touch." }
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-primary font-bold text-sm border border-neutral-200">{i + 1}</span>
                    <div>
                      <strong className="block text-lg font-bold text-primary mb-1">{item.title}</strong> 
                      <span className="text-body text-neutral-600">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="flex flex-col gap-8">
            <Reveal variant="fade-in-up" delay={200}>
              <div className="card bg-white">
                <h3 className="mb-6 heading-md text-primary">
                  Session Options
                </h3>
                <div className="space-y-8">
                  <div>
                    <h4 className="flex items-center gap-3 font-heading text-xl font-bold text-primary mb-3">
                      <span className="text-2xl">🏢</span> In-Person Sessions
                    </h4>
                    <p className="mb-3 text-neutral-600">
                      Meet in my Santa Monica office for personalized, face-to-face
                      therapy in a warm, professional environment.
                    </p>
                  </div>

                  <div className="border-t border-neutral-100 pt-8">
                    <h4 className="flex items-center gap-3 font-heading text-xl font-bold text-primary mb-3">
                      <span className="text-2xl">💻</span> Telehealth Sessions
                    </h4>
                    <p className="mb-3 text-neutral-600">
                      Secure video sessions from the comfort of your home. Same
                      therapeutic experience, with added convenience.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal variant="fade-in-up" delay={300}>
               <div className="rounded-2xl border border-primary/10 bg-white/50 p-8">
                <h3 className="mb-4 heading-md text-primary">
                  Location & Access
                </h3>
                <p className="mb-6 text-lg text-neutral-700">
                  <strong>Santa Monica, California</strong><br/>
                  Convenient location with accessible parking and close to public transportation.
                </p>
                <button className="btn-primary w-full md:w-auto">
                  Schedule Your Session Today
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Office;
