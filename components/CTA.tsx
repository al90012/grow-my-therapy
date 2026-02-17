import React from "react";
import Container from "./Container";
import Reveal from "./Reveal";

const CTA = () => {
  return (
    <section className="bg-white py-14 md:py-20 border-t border-neutral-200">
      <Container>

        <Reveal variant="scale-in" duration={800} width="100%">
          <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-12 text-center text-white shadow-2xl md:px-12 md:py-16">
             {/* Decorative element */}
             <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/10 to-transparent pointer-events-none"></div>

            <div className="relative z-10">
              <h2 className="mb-6 heading-lg text-white">
                Take the First Step Towards Healing
              </h2>
              <p className="mx-auto mb-10 max-w-2xl text-lg opacity-90 md:text-xl">
                You don&apos;t have to navigate this alone. Schedule your free consultation
                today and let&apos;s discuss how we can work together.
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <button className="btn-secondary min-w-[200px] shadow-lg hover:shadow-xl hover:scale-105 transition-all">
                  Book Free Consultation
                </button>
                <button className="rounded-full border-2 border-white/30 bg-transparent px-8 py-4 font-semibold text-white transition-all hover:bg-white/10 min-w-[200px]">
                  Contact Me
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};

export default CTA;
