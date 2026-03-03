import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  FlaskConical,
  HeartPulse,
  Newspaper,
  Stethoscope,
  Users,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const carouselSlides = [
  {
    image: "/assets/generated/hero-banner-1.dim_1400x500.jpg",
    title: "Innovating Healthcare",
    subtitle: "Prevention & Cure — Improving Quality of Care",
  },
  {
    image: "/assets/generated/hero-banner-2.dim_1400x500.jpg",
    title: "Macular Densitometer",
    subtitle: "World's First Device to Measure MPOD at Pre-Clinical Stage",
  },
  {
    image: "/assets/generated/hero-banner-3.dim_1400x500.jpg",
    title: "Research & Development",
    subtitle: "Ground-breaking Innovations in Medical Science",
  },
];

function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((c) => (c + 1) % carouselSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + carouselSlides.length) % carouselSlides.length);
  };
  const next = () => {
    setDirection(1);
    setCurrent((c) => (c + 1) % carouselSlides.length);
  };

  return (
    <div
      className="relative w-full overflow-hidden bg-foreground"
      style={{ height: "480px" }}
    >
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          variants={{
            enter: (d: number) => ({ x: d > 0 ? "100%" : "-100%", opacity: 0 }),
            center: { x: 0, opacity: 1 },
            exit: (d: number) => ({ x: d > 0 ? "-100%" : "100%", opacity: 0 }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <img
            src={carouselSlides[current].image}
            alt={carouselSlides[current].title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/40" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="font-heading text-3xl md:text-5xl font-bold mb-4 drop-shadow-lg"
            >
              {carouselSlides[current].title}
            </motion.h1>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="text-base md:text-xl text-white/90 max-w-2xl drop-shadow"
            >
              {carouselSlides[current].subtitle}
            </motion.p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Arrows */}
      <button
        type="button"
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 transition-colors backdrop-blur-sm"
        aria-label="Previous slide"
        data-ocid="hero.carousel_prev"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 transition-colors backdrop-blur-sm"
        aria-label="Next slide"
        data-ocid="hero.carousel_next"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {carouselSlides.map((slide, i) => (
          <button
            type="button"
            key={slide.title}
            onClick={() => {
              setDirection(i > current ? 1 : -1);
              setCurrent(i);
            }}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              i === current ? "bg-white scale-125" : "bg-white/50"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

const featureBoxes = [
  {
    icon: Users,
    title: "Collaboration",
    description:
      "Explore our strategic alliances and partnerships in healthcare innovation.",
    link: "/collaborations",
    bg: "bg-brand",
  },
  {
    icon: Stethoscope,
    title: "Advisory Board",
    description:
      "Our expert advisory board guides our research and development.",
    link: "#",
    bg: "bg-brand-dark",
  },
  {
    icon: Newspaper,
    title: "Media Coverage",
    description:
      "Read the latest press releases and media coverage about Vekaria Healthcare.",
    link: "/",
    bg: "bg-amber-600",
  },
];

function SectionTitle({
  title,
  subtitle,
  center = false,
}: {
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "text-center" : ""}>
      {subtitle && (
        <p className="text-brand text-sm font-semibold uppercase tracking-wider mb-1">
          {subtitle}
        </p>
      )}
      <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">
        {title}
      </h2>
      <div className={`flex gap-1 mb-6 ${center ? "justify-center" : ""}`}>
        <div className="h-1 w-10 bg-brand rounded-full" />
        <div className="h-1 w-5 bg-amber-500 rounded-full" />
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div>
      <HeroCarousel />

      {/* Feature Boxes */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-3">
          {featureBoxes.map((box, i) => (
            <motion.div
              key={box.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`${box.bg} text-white p-10 min-h-[220px] flex flex-col justify-between`}
            >
              <div>
                <box.icon className="w-10 h-10 mb-4 opacity-90" />
                <h3 className="font-heading text-xl font-bold mb-2">
                  {box.title}
                </h3>
                <p className="text-white/85 text-sm leading-relaxed">
                  {box.description}
                </p>
              </div>
              {box.link !== "#" && (
                <Link
                  to={box.link}
                  className="mt-5 inline-block border border-white/60 text-white text-xs font-semibold px-5 py-2 rounded-full hover:bg-white hover:text-brand transition-colors w-fit"
                >
                  Read More
                </Link>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* About the Startup */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionTitle
              title="About the Startup"
              subtitle="Vekaria Healthcare LLP"
            />
            <blockquote className="border-l-4 border-brand pl-4 mb-5 italic text-muted-foreground text-sm">
              "Vekaria Healthcare LLP was founded by Mr. Yogendra Vekaria,
              Founder & Managing Director in January 2016"
            </blockquote>
            <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
              <p>
                Founded in January 2016,{" "}
                <strong className="text-foreground">
                  Vekaria Healthcare LLP
                </strong>{" "}
                focuses on having the vision of entering only in strategic &
                unique segments of the healthcare sector with prevention & cure,
                improving quality of care – in mind.
              </p>
              <p>
                With the prime focus on making the devices user-friendly,
                inventing new devices & technologies, bringing up new ways &
                projects to impact the public at large for their betterment. And
                to make it as cost effective as possible.
              </p>
              <p>
                With the quote in mind:{" "}
                <em>"Prevention is better than cure."</em> As, what if there's
                no cure? We've to focus on prevention and also on finding a
                cure.
              </p>
              <p>
                Complex medical technology is rapidly being introduced in
                healthcare, aimed at imparting diagnosis and treatment. We give
                more emphasis on preventive & curative healthcare, early
                diagnosis, reduction in patient discomfort and in improving
                quality of care.
              </p>
            </div>
            <Link to="/company/about-us">
              <Button className="mt-6 bg-brand hover:bg-brand-dark text-white rounded-full px-8">
                Read More
              </Button>
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <img
              src="/assets/generated/about-startup-image.dim_600x500.jpg"
              alt="Healthcare Innovation"
              className="w-full rounded-lg shadow-card object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Macular Densitometer Section */}
      <section
        className="py-16 relative"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.62 0.12 178 / 0.92) 0%, oklch(0.52 0.12 178 / 0.97) 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <div className="flex items-center justify-center gap-2 mb-2">
              <Eye className="w-8 h-8 text-white" />
            </div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-3">
              Macular Densitometer
            </h2>
            <div className="flex gap-1 justify-center mb-6">
              <div className="h-1 w-10 bg-white/70 rounded-full" />
              <div className="h-1 w-5 bg-white/40 rounded-full" />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="max-w-4xl mx-auto text-white/90 text-sm leading-relaxed space-y-4 text-center"
          >
            <p>
              The Macular Densitometer is the world's first & the only device
              which can measure/detect the Macular Pigment Optical Density
              (MPOD), at a pre-clinical stage. Implying that years before the
              actual pathology – Macular Degeneration or other diseases start,
              there can be a simple eye-test.
            </p>
            <p>
              Then, if the MPOD levels are found low, through prescription of
              simple supplements, the density will be increased and the
              irreversibly blinding disease can be prevented, which in turn
              results into prevention of the huge socio-economic burden and
              having eyesight and certain neural disorders and also to retard
              the progression at a clinical stage and to improve the
              vision/visual acuity of the subject/patient drastically.
            </p>
            <p>
              The Macular Densitometer was invented 20 years back by Prof. Billy
              R. Wooten, Macular Metrics II, LLC, USA.{" "}
              <strong className="text-white">Vekaria Healthcare LLP</strong> is
              now the exclusive right holder, global promoter and manufacturer
              of the device.
            </p>
          </motion.div>
          <div className="text-center mt-8">
            <Link to="/macular-densitometer">
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-brand rounded-full px-8 bg-transparent"
              >
                Read More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Medicine Section */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <SectionTitle title="Medicine" center />
          <div className="max-w-3xl mx-auto text-sm text-muted-foreground leading-relaxed space-y-4">
            <p className="font-semibold text-foreground">
              Vekaria Healthcare LLP is coming up in most scientific and
              advanced manner with the focus on preventive & curative
              healthcare.
            </p>
            <p>
              For providing medicines to people around the world we have FOUR
              GOALS:
            </p>
            <ol className="text-left list-none space-y-2 max-w-lg mx-auto">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand text-white text-xs font-bold flex items-center justify-center mt-0.5">
                  1
                </span>
                <span>Prevention of disease and injury.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand text-white text-xs font-bold flex items-center justify-center mt-0.5">
                  2
                </span>
                <span>Promotion and maintenance of health.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand text-white text-xs font-bold flex items-center justify-center mt-0.5">
                  3
                </span>
                <span>
                  Relief of pain and suffering from the disease or injury.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand text-white text-xs font-bold flex items-center justify-center mt-0.5">
                  4
                </span>
                <span>Avoidance of premature death.</span>
              </li>
            </ol>
            <p>
              For achieving these goals, soon we're coming up with: natural
              formulas, drug delivery systems and ATMPs (Advanced Therapy
              Medicinal Products).
            </p>
          </div>
          <Link to="/medicine">
            <Button
              variant="outline"
              className="mt-6 border-brand text-brand hover:bg-brand hover:text-white rounded-full px-8"
            >
              Read More
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* R&D Section */}
      <section className="bg-section py-16">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionTitle
              title="Research & Development"
              subtitle="Vekaria Healthcare Research Foundation"
            />
            <div className="text-sm text-muted-foreground leading-relaxed space-y-4 max-w-4xl">
              <p>
                Research and development are the key to grow & operate
                worldwide, as innovation plays a pivotal role to beat the
                competition & moreover inventing ground-breaking achievements. R
                & D is the key element at Vekaria Healthcare LLP.
              </p>
              <p>
                We have a full-fledged Research & Development Division with
                quality control. With this philosophy governing our operational
                management system, collaboration with proven, reputed and
                well-established institutes became essential.
              </p>
              <p>
                Prioritizing the current situation with the spread of
                SARS-CoV-2, which is declared as pandemic by WHO, we are in
                process of developing and making IgM-IgG Antibody Rapid test
                kits and RT-PCR test kits, as well as we intend to come up soon
                is a home-based IgM-IgG Antibody Rapid test kit.
              </p>
            </div>
            <Link to="/research-development">
              <Button
                variant="outline"
                className="mt-6 border-brand text-brand hover:bg-brand hover:text-white rounded-full px-8"
              >
                Read More
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Pandemic Task Force Section */}
      <section
        className="py-16 relative overflow-hidden"
        style={{ background: "oklch(0.18 0.01 250)" }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url('/assets/generated/hero-banner-3.dim_1400x500.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-2">
              <HeartPulse className="w-8 h-8 text-brand-light" />
            </div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-2 uppercase">
              The Pandemic Task Force for COVID-19
            </h2>
            <div className="flex gap-1 mb-6">
              <div className="h-1 w-10 bg-brand-light rounded-full" />
              <div className="h-1 w-5 bg-amber-400 rounded-full" />
            </div>
            <div className="text-sm text-white/80 leading-relaxed space-y-3 max-w-4xl">
              <p>
                During past few months, our Rapid Task force for COVID-19 has
                been intensely working directly or indirectly to support the
                dedicated healthcare workers, policemen and
                cleaners/janitors/sanitation task force across the State,
                providing them basic essential necessities for their daily life
                like hand sanitizers, gloves, masks, PPE kits, etc.
              </p>
              <p>
                We, at Vekaria Group keep on doing our bit for the society,
                altruistically.
              </p>
              <p>
                We also came up with our own brand of hand sanitizers which was
                made in concordance with the WHO-recommended hand-rub/hand
                sanitizer formulation, the strategic brand name is{" "}
                <strong className="text-white">"GERM SCARE"</strong>.
              </p>
              <p>
                And we are in process of developing test kits, vaccination and
                medication to fight the pandemic that is covid-19.
              </p>
            </div>
            <Link to="/the-pandemic-task-force-for-covid-19">
              <Button className="mt-6 bg-brand hover:bg-brand-dark text-white rounded-full px-8">
                Read More
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-brand">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "2016", label: "Founded" },
              { value: "200+", label: "Research Papers" },
              { value: "48+", label: "Institutions" },
              { value: "Global", label: "Promoter & Manufacturer" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div className="font-heading text-3xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-white/70 text-xs font-medium uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
