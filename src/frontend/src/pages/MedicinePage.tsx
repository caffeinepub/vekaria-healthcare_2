import { FlaskConical, HeartPulse, Leaf, Pill, Shield } from "lucide-react";
import { motion } from "motion/react";

export default function MedicinePage() {
  return (
    <main>
      <div
        className="relative h-40 md:h-56 flex items-center justify-center"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.62 0.12 178) 0%, oklch(0.52 0.12 178) 100%)",
        }}
      >
        <div className="text-center">
          <Pill className="w-10 h-10 text-white mx-auto mb-3" />
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-white mb-2">
            Medicine
          </h1>
          <p className="text-white/80 text-sm">
            Preventive & Curative Healthcare
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 space-y-14">
        {/* Intro */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="font-heading text-2xl font-bold text-foreground mb-2">
            Vekaria Healthcare LLP
          </h2>
          <p className="text-base font-semibold text-brand mb-6">
            Coming up in the most scientific and advanced manner with the focus
            on preventive & curative healthcare.
          </p>
          <div className="flex gap-1 justify-center mb-4">
            <div className="h-1 w-10 bg-brand rounded-full" />
            <div className="h-1 w-5 bg-amber-500 rounded-full" />
          </div>
        </motion.section>

        {/* Four Goals */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-2xl font-bold text-foreground mb-2">
            Our Four Goals
          </h2>
          <div className="flex gap-1 mb-8">
            <div className="h-1 w-10 bg-brand rounded-full" />
            <div className="h-1 w-5 bg-amber-500 rounded-full" />
          </div>
          <p className="text-sm text-muted-foreground mb-8">
            For providing medicines to people around the world we have FOUR
            GOALS:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                Icon: Shield,
                num: "01",
                title: "Prevention",
                desc: "Prevention of disease and injury.",
              },
              {
                Icon: HeartPulse,
                num: "02",
                title: "Promotion",
                desc: "Promotion and maintenance of health.",
              },
              {
                Icon: Pill,
                num: "03",
                title: "Relief",
                desc: "Relief of pain and suffering from the disease or injury.",
              },
              {
                Icon: Leaf,
                num: "04",
                title: "Avoidance",
                desc: "Avoidance of premature death.",
              },
            ].map(({ Icon, num, title, desc }, i) => (
              <motion.div
                key={num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-white border border-border rounded-lg p-6 shadow-xs hover:shadow-card transition-shadow text-center"
              >
                <div className="w-14 h-14 rounded-full bg-brand-muted flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-7 h-7 text-brand" />
                </div>
                <div className="text-3xl font-heading font-bold text-brand/20 mb-2">
                  {num}
                </div>
                <h3 className="font-heading font-bold text-foreground mb-2">
                  {title}
                </h3>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Coming Soon */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-brand rounded-lg p-8 text-white"
        >
          <FlaskConical className="w-10 h-10 mb-4 opacity-90" />
          <h2 className="font-heading text-2xl font-bold mb-3">Coming Soon</h2>
          <p className="text-white/90 text-sm leading-relaxed max-w-3xl">
            For achieving these goals, soon we're coming up with:
          </p>
          <ul className="mt-4 space-y-2">
            {[
              "Natural Formulas — Scientifically crafted from natural compounds",
              "Drug Delivery Systems — Advanced mechanisms for targeted & effective treatment",
              "ATMPs (Advanced Therapy Medicinal Products) — Next generation gene, cell & tissue therapies",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-sm text-white/90"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white/70 flex-shrink-0 mt-1.5" />
                {item}
              </li>
            ))}
          </ul>
        </motion.section>
      </div>
    </main>
  );
}
