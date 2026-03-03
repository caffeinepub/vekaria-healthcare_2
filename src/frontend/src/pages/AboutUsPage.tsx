import { Hospital, Stethoscope, Syringe } from "lucide-react";
import { motion } from "motion/react";

function SectionTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-6">
      {subtitle && (
        <p className="text-brand text-sm font-semibold uppercase tracking-wider mb-1">
          {subtitle}
        </p>
      )}
      <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">
        {title}
      </h2>
      <div className="flex gap-1 mb-4">
        <div className="h-1 w-10 bg-brand rounded-full" />
        <div className="h-1 w-5 bg-amber-500 rounded-full" />
      </div>
    </div>
  );
}

export default function AboutUsPage() {
  return (
    <main>
      {/* Page Banner */}
      <div
        className="relative h-40 md:h-56 flex items-center justify-center"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.62 0.12 178) 0%, oklch(0.52 0.12 178) 100%)",
        }}
      >
        <div className="text-center">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-white mb-2">
            About the Startup
          </h1>
          <p className="text-white/80 text-sm">Vekaria Healthcare LLP</p>
        </div>
      </div>

      {/* Foundation Section */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionTitle title="Foundation" />
            <p className="text-sm font-medium text-brand mb-4 italic">
              "Any vision of the future requires an appreciation of the past."
            </p>
            <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
              <p>
                Vekaria Healthcare LLP was founded by Mr. Yogendra Vekaria,
                Founder & Managing Director in January 2016, with the vision of
                entering only in strategic & unique segments of the healthcare
                sector with prevention & cure, improving quality of care – in
                mind.
              </p>
              <p>
                Mr. Yogendra Vekaria is a 24-year-old young entrepreneur. He's
                done schooling at St. Xavier's High School, Jamnagar, having
                done Mechanical Engineering (Diploma & B.Tech, then thought to
                drop out…) and then also studied Global/Public Health Programme
                from Harvard T. H. Chan School of Public Health – Harvard
                University, Boston.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <SectionTitle title="The Swearing-in-Ceremony" />
            <div className="bg-brand-muted rounded-lg p-6 border-l-4 border-brand">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Mr. Yogendra Vekaria was honoured to be invited at the{" "}
                <strong className="text-foreground">
                  Swearing-in-Ceremony
                </strong>{" "}
                of the Hon'ble Prime Minister Mr. Narendra Modi & Union Council
                of Ministers at the{" "}
                <strong className="text-foreground">Rashtrapati Bhawan</strong>,
                New Delhi on 30th May, 2019.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Focus Section */}
      <section className="bg-section py-16">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionTitle title="Focus" />
            <div className="space-y-4 text-sm text-muted-foreground leading-relaxed max-w-4xl">
              <p>
                <strong className="text-foreground">
                  Health is regarded as a human right.
                </strong>{" "}
                We are a company of continuous improvement, constantly striving
                to be the best in what we do.
              </p>
              <p>
                To focus on making the devices user-friendly, inventing new
                devices & technologies, bringing up new ways & projects to
                impact the public at large for their betterment. And to make it
                as cost effective as possible.
              </p>
              <p>
                Primarily, one of the flagship start-up projects of Vekaria
                Healthcare LLP was/is focused on prevention of irreversible,
                reversible blindness & its resultant socio-economic burden to
                the Society/Govt; proposing big way projects to various State
                Govts; Central Ministries – inducting new bleeding edge medical
                & innovative tech. in the global public health system.
              </p>
              <p>
                One of such projects is on-going with the{" "}
                <strong className="text-foreground">
                  ESIC (Employees' State Insurance Corporation)
                </strong>
                , Union Labour & Employment Ministry, Govt. of India, inducting
                the Macular Densitometer for prevention of irreversible,
                reversible blindness at pre-clinical & clinical stages, which is
                a quarter to Indian Rupees (INR/Rs.) 4,000 crores (Rs. 40
                billion) project.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Future Section */}
      <section
        className="py-16"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.62 0.12 178) 0%, oklch(0.52 0.12 178) 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-3">
              Future
            </h2>
            <div className="flex gap-1 justify-center mb-4">
              <div className="h-1 w-10 bg-white/70 rounded-full" />
              <div className="h-1 w-5 bg-white/40 rounded-full" />
            </div>
            <p className="text-white/90 text-base italic max-w-xl mx-auto">
              "We're committed to push the science & technology a step beyond
              where it is today in the field of healthcare!"
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                Icon: Hospital,
                text: "While primarily focusing on one aspect, medical devices to begin with, we found that the use of technologies and its developments are moving faster than ever before. This rapid rate of change, creates a world filled with exciting new opportunities.",
              },
              {
                Icon: Stethoscope,
                text: "Complex medical technology is rapidly being introduced in healthcare, aimed at imparting diagnosis & treatment. We give more emphasis on preventive & curative healthcare, early diagnosis, reduction in patient discomfort and in improving quality of care.",
              },
              {
                Icon: Syringe,
                text: "This vast field of healthcare and medicine: tele-medicine, precision medicine, 3D printing, AI, robotics, pharmaceuticals, pharmacogenomics, optics, optometry, genetics, genomics, biotechnology, biochemistry, molecular biology, microbiology, virology, pathology, regenerative medicine, CRISPR and much more...",
              },
            ].map(({ Icon, text }, i) => (
              <motion.div
                // biome-ignore lint/suspicious/noArrayIndexKey: static ordered list
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white/90"
              >
                <Icon className="w-8 h-8 text-white mb-4" />
                <p className="text-sm leading-relaxed">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
