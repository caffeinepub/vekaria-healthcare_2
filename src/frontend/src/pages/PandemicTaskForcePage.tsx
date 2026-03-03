import { FlaskConical, HeartPulse, Shield, Zap } from "lucide-react";
import { motion } from "motion/react";

export default function PandemicTaskForcePage() {
  return (
    <main>
      <div
        className="relative h-40 md:h-56 flex items-center justify-center"
        style={{ background: "oklch(0.18 0.01 250)" }}
      >
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-banner-3.dim_1400x500.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative text-center px-4">
          <HeartPulse className="w-10 h-10 text-brand-light mx-auto mb-3" />
          <h1 className="font-heading text-2xl md:text-4xl font-bold text-white mb-2 uppercase">
            The Pandemic Task Force for COVID-19
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-2xl font-bold text-foreground mb-3 uppercase">
            Rapid Task Force
          </h2>
          <div className="flex gap-1 mb-6">
            <div className="h-1 w-10 bg-brand rounded-full" />
            <div className="h-1 w-5 bg-amber-500 rounded-full" />
          </div>
          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed max-w-4xl">
            <p>
              During past few months, our Rapid Task force for COVID-19 has been
              intensely working directly or indirectly to support the dedicated
              healthcare workers, policemen and cleaners/janitors/sanitation
              task force across the State, providing them basic essential
              necessities for their daily life like hand sanitizers, gloves,
              masks, PPE kits, etc.
            </p>
            <p>
              <strong className="text-foreground">
                We, at Vekaria Group keep on doing our bit for the society,
                altruistically.
              </strong>
            </p>
            <p>
              We also came up with our own brand of hand sanitizers which was
              made in concordance with the WHO-recommended hand-rub/hand
              sanitizer formulation, the strategic brand name is{" "}
              <strong className="text-foreground">"GERM SCARE"</strong>.
            </p>
            <p>
              And we are in process of developing test kits, vaccination and
              medication to fight the pandemic that is covid-19.
            </p>
          </div>
        </motion.section>

        {/* Actions */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                Icon: Shield,
                title: "PPE Distribution",
                desc: "Distributing gloves, masks, PPE kits, and sanitizers to frontline workers.",
              },
              {
                Icon: HeartPulse,
                title: "Germ Scare",
                desc: "Own brand of WHO-formulation hand sanitizers — 'GERM SCARE'.",
              },
              {
                Icon: FlaskConical,
                title: "Test Kits",
                desc: "Developing IgM-IgG Antibody Rapid test kits and RT-PCR test kits.",
              },
              {
                Icon: Zap,
                title: "Vaccination",
                desc: "Working on developing vaccination and therapeutic agents for COVID-19.",
              },
            ].map(({ Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-white border border-border rounded-lg p-5 shadow-xs hover:shadow-card transition-shadow"
              >
                <div className="w-12 h-12 rounded-lg bg-brand-muted flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-brand" />
                </div>
                <h3 className="font-heading font-bold text-foreground mb-2">
                  {title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Altruism Banner */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-brand rounded-lg p-8 text-white text-center"
        >
          <HeartPulse className="w-10 h-10 mx-auto mb-4" />
          <h2 className="font-heading text-xl font-bold mb-2">
            Altruistic Service to Society
          </h2>
          <p className="text-white/90 text-sm max-w-2xl mx-auto">
            At Vekaria Group, we believe in giving back to society without
            expecting anything in return. Our task force operates with a spirit
            of altruism — working tirelessly to support frontline workers and
            protect the community during unprecedented times.
          </p>
        </motion.section>
      </div>
    </main>
  );
}
