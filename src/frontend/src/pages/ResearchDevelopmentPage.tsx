import { Atom, Dna, FlaskConical, Microscope } from "lucide-react";
import { motion } from "motion/react";

export default function ResearchDevelopmentPage() {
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
          <FlaskConical className="w-10 h-10 text-white mx-auto mb-3" />
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-white mb-2">
            Research & Development
          </h1>
          <p className="text-white/80 text-sm">
            Vekaria Healthcare Research Foundation
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 space-y-14">
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-2xl font-bold text-foreground mb-3">
            Research & Development
          </h2>
          <p className="text-sm font-medium text-brand mb-1">
            Vekaria Healthcare Research Foundation
          </p>
          <div className="flex gap-1 mb-6">
            <div className="h-1 w-10 bg-brand rounded-full" />
            <div className="h-1 w-5 bg-amber-500 rounded-full" />
          </div>
          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed max-w-4xl">
            <p>
              Research and development are the key to grow & operate worldwide,
              as innovation plays a pivotal role to beat the competition &
              moreover inventing ground-breaking achievements.{" "}
              <strong className="text-foreground">
                R & D is the key element at Vekaria Healthcare LLP.
              </strong>
            </p>
            <p>
              We have a full-fledged Research & Development Division with
              quality control. With this philosophy governing our operational
              management system, collaboration with proven, reputed and
              well-established institutes became essential. As by such unions
              with collective efforts and knowledge sharing one can attain
              unimaginable heights through innovation.
            </p>
            <p>
              Prioritizing the current situation with the spread of SARS-CoV-2,
              which is declared as pandemic by WHO, we are in process of
              developing and making IgM-IgG Antibody Rapid test kits and RT-PCR
              test kits, as well as we intend to come up soon is a home-based
              IgM-IgG Antibody Rapid test kit. The other priority is to develop
              vaccination. And most important upcoming task is to come up with
              our own therapeutic agent to treat these COVID-19 patients and for
              immunization of normal non-infected population as a preventive and
              curative therapeutic medication.
            </p>
          </div>
        </motion.section>

        {/* R&D Pillars */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-2xl font-bold text-foreground mb-3">
            Our R&D Pillars
          </h2>
          <div className="flex gap-1 mb-8">
            <div className="h-1 w-10 bg-brand rounded-full" />
            <div className="h-1 w-5 bg-amber-500 rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                Icon: Microscope,
                title: "Quality Control",
                desc: "Full-fledged R&D division with stringent quality control mechanisms ensuring highest standards of research integrity.",
              },
              {
                Icon: FlaskConical,
                title: "Test Kits",
                desc: "Developing IgM-IgG Antibody Rapid test kits, RT-PCR test kits, and home-based rapid test solutions.",
              },
              {
                Icon: Dna,
                title: "Vaccination",
                desc: "In process of developing vaccination for immunization against COVID-19 and other infectious diseases.",
              },
              {
                Icon: Atom,
                title: "Therapeutics",
                desc: "Developing therapeutic agents to treat patients and for preventive & curative therapeutic medication.",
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

        {/* Collaboration Philosophy */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-section rounded-lg p-8"
        >
          <h2 className="font-heading text-xl font-bold text-foreground mb-4">
            Collaboration Philosophy
          </h2>
          <div className="flex gap-1 mb-5">
            <div className="h-1 w-10 bg-brand rounded-full" />
            <div className="h-1 w-5 bg-amber-500 rounded-full" />
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            With this philosophy governing our operational management system,
            collaboration with proven, reputed and well-established institutes
            became essential. As by such unions with collective efforts and
            knowledge sharing one can attain unimaginable heights through
            innovation. Our collaborative approach spans institutions across the
            globe — from Harvard Medical School to Waterford Institute of
            Technology, enabling cross-disciplinary breakthroughs in healthcare.
          </p>
        </motion.section>
      </div>
    </main>
  );
}
