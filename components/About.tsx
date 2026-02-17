import React from "react";
import Container from "./Container";
import Reveal from "./Reveal";

const About = () => {
  return (
    <section id="about" className="bg-white py-16 border-t border-neutral-200">
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12 lg:gap-20">
          <div className="md:col-span-12 lg:col-span-6">
            <Reveal variant="fade-in-up">
              <h2 className="mb-8 heading-lg text-primary">
                About Me
              </h2>
            </Reveal>

            <div className="space-y-6 text-body-lg">
              <Reveal variant="fade-in-up" delay={100}>
                <p>
                  I&apos;m a licensed clinical therapist specializing in anxiety,
                  trauma, and burnout recovery. I believe that therapy works best
                  when it&apos;s collaborative, compassionate, and tailored to your
                  unique needs.
                </p>
              </Reveal>

              <Reveal variant="fade-in-up" delay={200}>
                <p>
                  My therapeutic approach combines evidence-based techniques like
                  CBT and EMDR with somatic practices to help you process
                  emotions, build resilience, and create lasting change. I&apos;m
                  committed to creating a space where you feel safe, heard, and
                  supported.
                </p>
              </Reveal>

              <Reveal variant="fade-in-up" delay={300}>
                <div className="my-10 border-l-2 border-accent pl-8 py-2">
                  <p className="text-xl italic leading-relaxed text-neutral-500 font-heading">
                    &quot;Healing happens in connection. I&apos;m here to support you
                    every step of the way.&quot;
                  </p>
                </div>
              </Reveal>

              <Reveal variant="fade-in-up" delay={400}>
                <div className="rounded-2xl bg-secondary/30 p-8 shadow-sm border border-secondary">
                  <h3 className="mb-6 heading-md text-primary">
                    My Approach
                  </h3>
                  <ul className="space-y-4">
                    {[
                      "Evidence-based modalities (CBT, EMDR, somatic experiencing)",
                      "Trauma-informed and culturally sensitive care",
                      "Collaborative partnership focused on your goals",
                      "In-person and telehealth options for flexibility"
                    ].map((item, i) => (
                      <li key={i} className="flex gap-4 items-start">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-xs text-accentDark shadow-sm mt-0.5">✓</span>
                        <span className="font-medium text-neutral-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="space-y-6 sticky top-24 md:col-span-12 lg:col-span-6">
            <Reveal variant="fade-in-up" delay={300}>
              <div className="card-subtle">
                <h3 className="mb-6 heading-md text-primary">
                  Specializations
                </h3>
                <ul className="space-y-6 text-body">
                  <li className="flex items-start gap-4 border-b border-neutral-100 pb-4 last:border-0 last:pb-0">
                    <span className="text-2xl text-accentDark leading-none mt-1">•</span>
                    <span>
                      <strong className="block font-heading text-lg text-primary mb-1">Anxiety Disorders</strong>
                      Generalized anxiety, social anxiety, panic
                    </span>
                  </li>
                  <li className="flex items-start gap-4 border-b border-neutral-100 pb-4 last:border-0 last:pb-0">
                    <span className="text-2xl text-accentDark leading-none mt-1">•</span>
                    <span>
                      <strong className="block font-heading text-lg text-primary mb-1">Trauma & PTSD</strong>
                      Complex trauma, EMDR specialization
                    </span>
                  </li>
                  <li className="flex items-start gap-4 border-b border-neutral-100 pb-4 last:border-0 last:pb-0">
                    <span className="text-2xl text-accentDark leading-none mt-1">•</span>
                    <span>
                      <strong className="block font-heading text-lg text-primary mb-1">Burnout & Stress</strong>
                      Professional burnout, work-related stress
                    </span>
                  </li>
                  <li className="flex items-start gap-4 border-b border-neutral-100 pb-4 last:border-0 last:pb-0">
                    <span className="text-2xl text-accentDark leading-none mt-1">•</span>
                    <span>
                      <strong className="block font-heading text-lg text-primary mb-1">Perfectionism</strong>
                      High achievers & perfectionistic patterns
                    </span>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal variant="fade-in-up" delay={400}>
              <div className="card-subtle bg-primary/5 border-primary/5">
                <h3 className="mb-4 heading-md text-primary">
                  Client Populations
                </h3>
                <p className="mb-6 text-neutral-600">Working primarily with:</p>
                <ul className="space-y-3 font-medium text-primary">
                  {[
                    "Adults (18+)",
                    "Professionals & high-achievers",
                    "Individuals recovering from trauma",
                    "Those seeking sustainable change"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <span className="h-1.5 w-1.5 rounded-full bg-accentDark"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default About;
