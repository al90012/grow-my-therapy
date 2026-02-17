import React from "react";
import Container from "./Container";
import Reveal from "./Reveal";

const services = [
  {
    icon: "\u{1F9E0}",
    title: "Anxiety Therapy",
    description:
      "Navigate worry, panic, and social anxiety with evidence-based techniques. Learn tools to calm your nervous system and reclaim peace of mind.",
    alt: "Therapy for anxiety disorders in Santa Monica",
  },
  {
    icon: "\u{1F494}",
    title: "Trauma & EMDR",
    description:
      "Process difficult experiences safely using EMDR and trauma-informed care. Heal from past wounds and move forward with confidence and resilience.",
    alt: "EMDR trauma therapy in Santa Monica",
  },
  {
    icon: "\u26A1",
    title: "Burnout & Overwhelm",
    description:
      "Recover from professional burnout and chronic stress. Build sustainable routines and reconnect with your sense of purpose and vitality.",
    alt: "Burnout therapy and stress management in Santa Monica",
  },
];

const Services = () => {
  return (
    <section id="services" className="bg-neutral-50 py-16 border-t border-neutral-200">
      <Container>
        <div className="mb-12 max-w-3xl">
          <Reveal variant="fade-in-up">
            <h2 className="mb-6 heading-lg text-primary">
              Services & Specializations
            </h2>
          </Reveal>
          <Reveal variant="fade-in-up" delay={100}>
            <p className="text-body-lg">
              I work with adults who are seeking meaningful change. Whether
              you&apos;re navigating anxiety, processing past trauma, or recovering
              from burnout, therapy can help.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {services.map((service, index) => (
            <Reveal 
              key={service.title} 
              variant="fade-in-up" 
              delay={(index + 1) * 150}
              className="h-full"
              width="100%"
            >
              <div
                className="card group flex h-full flex-col items-start border-none shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-secondary/50 text-2xl group-hover:scale-110 transition-transform duration-500">
                  {service.icon}
                </div>
                <h3 className="mb-4 heading-md text-primary h-auto min-h-[3rem]">
                  {service.title}
                </h3>
                <p className="mb-8 flex-grow text-body">
                  {service.description}
                </p>
                <button className="flex items-center gap-2 font-semibold text-primary transition-colors hover:text-accentDark">
                  Learn More 
                  <span className="transition-transform group-hover:translate-x-1 duration-300">{`->`}</span>
                </button>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal variant="fade-in" delay={400} width="100%">
          <div className="mt-16 rounded-2xl bg-primary px-8 py-12 text-center text-white shadow-2xl md:px-12 md:py-16 relative overflow-hidden">
             {/* Abstract background shape */}
             <div className="absolute top-0 right-0 h-64 w-64 translate-x-1/3 -translate-y-1/3 rounded-full bg-white/5 blur-3xl"></div>
             
             <div className="relative z-10">
              <h3 className="mb-6 heading-md text-white">
                Ready to start?
              </h3>
              <p className="mx-auto mb-10 max-w-2xl text-lg opacity-90 leading-relaxed">
                I offer both in-person sessions in Santa Monica and secure
                telehealth appointments for your convenience.
              </p>
              <button className="rounded-full bg-white px-10 py-4 font-semibold text-primary transition-all hover:bg-secondary hover:scale-105 shadow-lg">
                Schedule Your First Session
              </button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};

export default Services;
