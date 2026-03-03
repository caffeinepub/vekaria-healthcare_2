import { Button } from "@/components/ui/button";
import { ExternalLink, Users } from "lucide-react";
import { motion } from "motion/react";

const partners = [
  {
    name: "Nanogen Pharmaceutical Biotechnology",
    location: "Vietnam",
    description:
      "A leading pharmaceutical biotechnology company specializing in biologics and biosimilars. Strategic partner for advanced therapy medicinal products.",
    url: "https://nanogenpharma.com/",
    type: "Pharmaceutical",
  },
  {
    name: "ACTREC",
    location: "India",
    description:
      "Advanced Centre for Treatment, Research & Education in Cancer — Unit of Department of Atomic Energy, Government of India. Collaboration for oncology research and development.",
    url: "https://actrec.gov.in/",
    type: "Research Institute",
  },
  {
    name: "Tata Memorial Centre",
    location: "India",
    description:
      "A Grant-in-Aid Institution Under Department of Atomic Energy, Government of India. Premier cancer research and treatment centre.",
    url: "https://tmc.gov.in/",
    type: "Healthcare Centre",
  },
  {
    name: "Gujarat Biotechnology Research Centre (GBRC)",
    location: "Gandhinagar, Gujarat, India",
    description:
      "Gujarat Biotechnology Mission, Dept of Science & Technology, Govt of Gujarat. State-of-the-art genomics and biotechnology research facility.",
    url: "https://gbrc.gujarat.gov.in/",
    type: "Biotechnology",
  },
  {
    name: "Vekaria Engineering Works Pvt. Ltd.",
    location: "Jamnagar, Gujarat, India",
    description:
      "Opp. Kabir Ashram (Near Vekaria Street), Kishan Chowk, Dwarkapuri Road, Jamnagar-361005. Sister company for engineering and manufacturing of medical devices.",
    url: "https://www.vekaria.com/",
    type: "Engineering",
  },
];

export default function CollaborationsPage() {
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
          <Users className="w-10 h-10 text-white mx-auto mb-3" />
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-white mb-2">
            Collaborations
          </h1>
          <p className="text-white/80 text-sm">Strategic Alliance Partners</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="font-heading text-2xl font-bold text-foreground mb-3">
            Our Strategic Alliance Partners
          </h2>
          <div className="flex gap-1 justify-center mb-4">
            <div className="h-1 w-10 bg-brand rounded-full" />
            <div className="h-1 w-5 bg-amber-500 rounded-full" />
          </div>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            Vekaria Healthcare LLP collaborates with world-class institutions
            and organizations to advance healthcare innovation and deliver
            impactful solutions globally.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {partners.map((partner, i) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 2) * 0.1, duration: 0.5 }}
              data-ocid={`collab.item.${i + 1}`}
              className="bg-white border border-border rounded-lg p-6 shadow-xs hover:shadow-card transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className="inline-block bg-brand-muted text-brand text-xs font-semibold px-2.5 py-1 rounded-full mb-2">
                    {partner.type}
                  </span>
                  <h3 className="font-heading font-bold text-foreground text-lg">
                    {partner.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {partner.location}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-brand-muted flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 text-brand" />
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {partner.description}
              </p>
              <a href={partner.url} target="_blank" rel="noopener noreferrer">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-brand text-brand hover:bg-brand hover:text-white rounded-full text-xs"
                >
                  <ExternalLink className="w-3 h-3 mr-1.5" />
                  View Details
                </Button>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
