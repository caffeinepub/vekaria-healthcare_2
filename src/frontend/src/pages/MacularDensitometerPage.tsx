import { ChevronRight, Eye } from "lucide-react";
import { motion } from "motion/react";

function SectionTitle({ title, id }: { title: string; id?: string }) {
  return (
    <div className="mb-5" id={id}>
      <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">
        {title}
      </h2>
      <div className="flex gap-1 mb-2">
        <div className="h-1 w-10 bg-brand rounded-full" />
        <div className="h-1 w-5 bg-amber-500 rounded-full" />
      </div>
    </div>
  );
}

function SectionSubTitle({ title, id }: { title: string; id?: string }) {
  return (
    <h3 id={id} className="font-heading text-xl font-bold text-brand mb-3">
      {title}
    </h3>
  );
}

const aidingInstitutions = [
  "American Food Biotechnology, St. Louis, MO",
  "University of Indiana Medical School, Indianapolis, IN",
  "Alexandra Hospital, Singapore",
  "Vision Research Foundation, Sankara Nethralaya, Chennai, India",
  "New York Eye & Ear Infirmary, NY",
  "Massachusetts Eye & Ear Infirmary, Harvard Medical School, Boston, MA",
  "Schepens Eye Research Institute and Harvard University, Boston, MA",
  "National Eye Institute Bethesda, Maryland",
  "Chinese University of Hong Kong",
  "Karolinska Institute Stockholm, Sweden",
  "University of Georgia, Savannah, GA",
  "University of Utah, Salt Lake City, UT",
  "University of Southern Illinois, Carbondale, IL",
  "Berman-Gund Laboratory for the Study of Retinal Degenerations, Harvard Medical School, Boston, MA",
  "St. Michael's Medical Center, Newark, NJ",
  "Coffs Harbour Base Hospital, Coffs Harbour, NSW, Australia",
  "The Australian National University, Canberra, Australia",
  "University of Queensland, Brisbane, Australia",
  "Flinders University of South Australia, Adelaide, Australia",
  "Waterford Institute of Technology, Waterford, Ireland",
  "University College Dublin, Dublin, Ireland",
  "Trinity College Dublin, Dublin, Ireland",
  "Technical University of Denmark, Lyngby, Denmark",
  "University of Copenhagen, Copenhagen, Denmark",
  "University of Zurich, Zurich, Switzerland",
  "University of Freiburg, Freiburg, Germany",
  "Johannes Gutenberg University, Mainz, Germany",
  "University of Erlangen, Erlangen, Germany",
  "University of Vienna, Vienna, Austria",
  "University of Graz, Graz, Austria",
  "Hôpital Lariboisière, Paris, France",
  "University of Dijon, Dijon, France",
  "Kasr Al-Ainy Teaching Hospital, Cairo, Egypt",
  "Moran Eye Center, University of Utah, USA",
  "Rush University Medical Center, Chicago, IL",
  "Harvard Medical School, Boston, MA",
  "Johns Hopkins University School of Medicine, Baltimore, MD",
  "Cleveland Clinic Cole Eye Institute, Cleveland, OH",
  "Bascom Palmer Eye Institute, Miami, FL",
  "NYU Langone Health, New York, NY",
  "University of California San Francisco, San Francisco, CA",
  "Emory University, Atlanta, GA",
  "University of Illinois Chicago, Chicago, IL",
  "Duke University Medical Center, Durham, NC",
  "Mayo Clinic, Rochester, MN",
  "Tufts Medical Center, Boston, MA",
  "Stanford University School of Medicine, Stanford, CA",
  "University of Washington Medical Center, Seattle, WA",
];

const researchPapers = [
  "Werner JS, Donnelly SK, Kliegl R. Aging and human macular pigment density. Vis Res 1987;27(2):257-68.",
  "Handelman GJ, Dratz EA, Reay CC, Van Kuijk JGFM. Carotenoids in the human macula and whole retina. Invest Ophthalmol Vis Sci 1988;29:850-855.",
  "Bone RA, Landrum JT, Tarsis SL. Preliminary identification of the human macular pigment. Vis Res 1985;25(11):1531-5.",
  "Snodderly DM, Brown PK, Delori FC, Auran JD. The macular pigment. I. Absorbance spectra, localization, and discrimination from other yellow pigments in primate retinas. Invest Ophthalmol Vis Sci 1984;25:660-73.",
  "Wooten BR, Hammond BR. Macular pigment: influences on visual acuity and visibility. Prog Ret Eye Res 2002;21:225-240.",
  "Hammond BR Jr, Wooten BR, Snodderly DM. Individual variations in the spatial profile of human macular pigment. J Opt Soc Am A 1997;14(6):1187-96.",
  "Beatty S, Koh HH, Carden D, Murray IJ. Macular pigment optical density measurement: a novel compact instrument. Ophthalmic Physiol Opt 2000;20(2):105-11.",
  "Landrum JT, Bone RA, Kilburn MD. The macular pigment: a possible role in protection from age-related macular degeneration. Adv Pharmacol 1997;38:537-56.",
  "Bernstein PS, Zhao DY, Wintch SW, Ermakov IV, McClane RW, Gellermann W. Resonance Raman measurement of macular carotenoids in normal subjects and in age-related macular degeneration patients. Ophthalmology 2002;109(10):1780-7.",
  "Nolan JM, Stack J, O' Donovan O, Loane E, Beatty S. Risk factors for age-related maculopathy are associated with a relative lack of macular pigment. Exp Eye Res 2007;84(1):61-74.",
  "Bone RA, Landrum JT, Dixon Z, Chen Y, Llerena CM. Lutein and zeaxanthin in the eyes, serum and diet of human subjects. Exp Eye Res 2000;71(3):239-45.",
  "Rosen R, Hu DN, Perez V, Tai K, Yu GP, Chen M, Zhang J, Ruiz B. Foveal pigment optical density measured by fundus autofluorescence and its relationship with age, sex, and iris color. Invest Ophthalmol Vis Sci 2005;46(8):2906-11.",
  "Nolan JM, Stringham JM, Beatty S, Snodderly DM. Spatial profile of macular pigment and its relationship to foveal architecture. Invest Ophthalmol Vis Sci 2008;49(5):2134-42.",
  "SanGiovanni JP, Chew EY, Clemons TE, et al. The relationship of dietary carotenoid and vitamin A, E, and C intake with age-related macular degeneration in a case-control study. Arch Ophthalmol 2007;125(9):1225-32.",
  "Hammond BR Jr, Johnson EJ, Russell RM, et al. Dietary modification of human macular pigment density. Invest Ophthalmol Vis Sci 1997;38(9):1795-801.",
  "Stringham JM, Hammond BR Jr. The glare hypothesis of macular pigment function. Optom Vis Sci 2007;84(9):859-64.",
  "Koh HH, Murray IJ, Nolan D, Carden D, Feather J, Beatty S. Plasma and macular responses to lutein supplement in subjects with and without age-related maculopathy: a pilot study. Exp Eye Res 2004;79(1):21-7.",
  "Delori FC, Goger DG, Hammond BR, Snodderly DM, Burns SA. Macular pigment density measured by autofluorescence spectrometry: comparison with reflectometry and heterochromatic flicker photometry. J Opt Soc Am A 2001;18(6):1212-30.",
  "Bone RA, Landrum JT, Mayne ST, Gomez CM, Tibor SE, Twaroska EE. Macular pigment in donor eyes with and without AMD: a case-control study. Invest Ophthalmol Vis Sci 2001;42(1):235-40.",
  "Whitehead AJ, Mares JA, Danis RP. Macular pigment: a review of current knowledge. Arch Ophthalmol 2006;124(7):1038-45.",
];

export default function MacularDensitometerPage() {
  return (
    <main>
      {/* Hero Banner */}
      <div
        className="relative h-40 md:h-56 flex items-center justify-center"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.62 0.12 178) 0%, oklch(0.52 0.12 178) 100%)",
        }}
      >
        <div className="text-center px-4">
          <Eye className="w-10 h-10 text-white mx-auto mb-3" />
          <h1 className="font-heading text-2xl md:text-4xl font-bold text-white mb-2">
            Macular Densitometer
          </h1>
          <p className="text-white/90 text-sm md:text-base italic max-w-2xl mx-auto">
            "Vekaria Healthcare promises to protect & preserve the precious gift
            of sight."
          </p>
        </div>
      </div>

      {/* Sticky anchor nav */}
      <nav className="bg-brand-muted border-b border-brand/20 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-0 min-w-max">
            {[
              { label: "The Device", href: "#the_device" },
              { label: "Note From Founder", href: "#note_from_founder_md" },
              { label: "Aiding Innovations", href: "#aiding_innovations" },
              { label: "Research Papers", href: "#research_papers" },
              { label: "Role Of Device", href: "#role_of_device" },
              { label: "Macula", href: "#macula" },
              { label: "Macular Degeneration", href: "#macular_degeneration" },
              { label: "Risks", href: "#risks" },
              { label: "Symptoms", href: "#symptoms" },
              { label: "Diabetic Retinopathy", href: "#diabetic_retinopathy" },
              { label: "ROP", href: "#retinopathy_of_prematurity" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-3 text-xs font-medium text-brand hover:bg-brand hover:text-white transition-colors whitespace-nowrap border-r border-brand/10 last:border-0"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-12 space-y-16">
        {/* The Device */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          id="the_device"
        >
          <SectionTitle title="The Device" />
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            The history of the Macular Densitometer is rooted deeply in vision
            science, with contributions that span decades of research and earned
            a Nobel Prize in Vision Science. This device represents a phenomenal
            contribution to ophthalmic, neurological, and nutritional science.
          </p>

          <div className="bg-brand-muted rounded-lg p-6 mb-6">
            <SectionSubTitle title="Dr. George Wald — Nobel Prize in Vision Science" />
            <p className="text-sm text-muted-foreground leading-relaxed">
              Dr. George Wald won the Nobel Prize in 1967. He gave the real
              understanding of role of Vitamin A in human visual sciences and
              also identified the presence of Xanthophyll pigments at macula
              which play a key role in preserving eyesight and protecting from
              various blinding diseases. His groundbreaking work laid the
              foundation for everything we know about macular pigments today.
            </p>
          </div>

          <div className="bg-section rounded-lg p-6">
            <SectionSubTitle title="Importance of Macular Pigments" />
            <p className="text-sm text-muted-foreground mb-3">
              What is the importance of these macular pigments?
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Macular Pigments are extremely important — they preserve eyesight,
              protect from blue light radiation, prevent blinding diseases like
              Macular Degeneration & Diabetic Retinopathy.
            </p>
          </div>
        </motion.section>

        {/* Functions of Macular Pigments */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle title="Brief List of Functions of Macular Pigments" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              "It provides improved quality of vision in normal individuals",
              "Protects the human eyes from the blue light radiation exposure damage (UV from sunlight & blue light from electronic devices)",
              "Macular Pigments play a potential role in preventing or slowing the progression of certain age-related eye diseases that manifest in part from the cumulative oxidative damage",
              "Plays important role in reducing the risk of development of Macular Degeneration",
              "Improves visual function in early Macular Degeneration",
              "Reduces the risk of progression of intermediate to late Macular Degeneration",
              "Plays very important role in prevention of common neovascular retinopathies — Diabetic Retinopathy (proliferative & non proliferative) & Retinopathy of Prematurity",
            ].map((fn, i) => (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: static ordered list
                key={i}
                className="bg-white border border-border rounded-lg p-4 shadow-xs"
              >
                <div className="w-7 h-7 rounded-full bg-brand text-white text-xs font-bold flex items-center justify-center mb-3">
                  {i + 1}
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {fn}
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Prof. Billy Wooten */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle title="Prof. Billy R. Wooten" />
          <div className="bg-brand rounded-lg p-6 text-white">
            <p className="text-sm leading-relaxed">
              Prof. Billy R. Wooten worked with Prof. George Wald at Harvard
              Medical and over a period of time found out the way to measure
              Macular Pigment Optical Density (MPOD) by using the principle of
              heterochromatic flicker photometry. His invention came into being
              in the year of 1997, and he named the device the{" "}
              <strong>Macular Densitometer</strong>. Device is easy to use, a
              well-trained technician can operate it well, it is non-invasive,
              it does not require dilatation of the pupil.
            </p>
          </div>
        </motion.section>

        {/* Technology */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle title="Technology and Principle" />
          <p className="text-sm text-muted-foreground leading-relaxed">
            Macular densitometer works on the simple principle of{" "}
            <strong className="text-foreground">
              heterochromatic flicker photometry (HFP)
            </strong>
            . Incorporating the LED technology, the instrument measures the
            Macular Pigment Optical Density (MPOD) by viewing a small circular
            stimulus centrally and peripherally that alternates between a test
            wavelength absorbed by the MP (typically – blue, 460 nm) and a
            reference wavelength which is generally not absorbed (typically –
            green, 540 nm) by the macular pigment. The subject matches the
            flicker frequency by adjusting a response dial. This gives a
            remarkably accurate measurement of MPOD.
          </p>
        </motion.section>

        {/* Expert Profiles */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="bg-section rounded-lg p-6 border-l-4 border-brand">
            <h3 className="font-heading font-bold text-brand mb-2">
              Dr. Richard Rosen
            </h3>
            <p className="text-xs text-muted-foreground mb-1 font-medium">
              Eminent Vitreo Retinal Surgeon, Co-inventor of OCT
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Eminent Vitreo Retinal Surgeon, Co-inventor of OCT (Optical
              Coherence Tomography) have also been using Macular Densitometer
              for past 17+ years. He has stated that "Measurement of Macular
              Pigment Optical Density (MPOD) is extremely critical to judge the
              oxidative stress in Retina. OCT does not measure MPOD."
            </p>
          </div>
          <div className="bg-section rounded-lg p-6 border-l-4 border-brand">
            <h3 className="font-heading font-bold text-brand mb-2">
              Prof. John Nolan
            </h3>
            <p className="text-xs text-muted-foreground mb-1 font-medium">
              Waterford Institute, Ireland | Howard Chair in Human Nutrition
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Prof. John Nolan, Principle Investigator, Howard Chair in Human
              Nutrition, Fulbright Scholar, European Research Council Fellow,
              Waterford Institute, Ireland; is using nine macular densitometers
              and stated that this is the{" "}
              <strong className="text-foreground">
                only Gold Standard Device
              </strong>{" "}
              for measuring Macular Pigment Optical Density (MPOD).
            </p>
          </div>
        </motion.section>

        {/* Note From Founder */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          id="note_from_founder_md"
        >
          <SectionTitle title="Note From Founder & M.D." />
          <div className="bg-brand-muted rounded-lg p-6 border border-brand/20">
            <p className="text-sm text-muted-foreground leading-relaxed italic">
              Going over the fascinating long history of vision science, we all
              are indebted to Prof. George Wald (Nobel Prize winner in 1967 for
              Vision Science); But more we should be grateful to Prof. Billy R.
              Wooten, who enabled us to measure Macular Pigment Optical Density
              — the only Gold Standard Device for this purpose. Vekaria
              Healthcare LLP, as the exclusive right holder, global promoter and
              manufacturer, is committed to bringing this life-saving technology
              to the world and making it accessible for prevention of
              irreversible blindness.
            </p>
            <p className="text-xs text-brand font-semibold mt-4">
              — Mr. Yogendra Vekaria, Founder & M.D.
            </p>
          </div>
        </motion.section>

        {/* The Macular Densitometer */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle title="The Macular Densitometer" />
          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <p>
              A simple & non-invasive device has put a mark in the ophthalmic
              lexicon. This is the only Gold Standard Device for measuring
              Macular Pigment Optical Density (MPOD). It is the world's first &
              only device that can measure MPOD at a pre-clinical stage,
              enabling early detection and prevention of blinding diseases.
            </p>
            <div className="space-y-4">
              <div className="bg-section rounded-lg p-4 border-l-4 border-amber-500">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">
                    Dr Paul Bernstein, Moran Eye Centre, Utah:
                  </strong>{" "}
                  "Expansion of the scientific data and improvements in
                  methodology and equipment necessary to measure MPOD levels in
                  diverse population will hopefully bring about a paradigm shift
                  in the way we recognise, diagnose and treat those at the risk
                  of Macular Degeneration, Diabetic retinopathy and other eye
                  diseases."
                </p>
              </div>
              <div className="bg-section rounded-lg p-4 border-l-4 border-amber-500">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">
                    Senior Management European Scientific Affairs, Kevin Human
                    and Health:
                  </strong>{" "}
                  "It is important to introduce MPOD MEASUREMENT INTO CLINICAL
                  PRACTICE to accurately assess the nutritional status of the
                  macula and to enable early intervention for at-risk patients."
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Aiding Innovations */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          id="aiding_innovations"
        >
          <SectionTitle title="Aiding Innovations" id="aiding_innovations" />
          <p className="text-sm text-muted-foreground mb-6">
            The Macular Densitometer has been used in research by institutions
            worldwide:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1">
            {aidingInstitutions.map((inst) => (
              <div
                key={inst}
                className="flex items-start gap-2 py-1.5 border-b border-border last:border-0"
              >
                <ChevronRight className="w-3.5 h-3.5 text-brand flex-shrink-0 mt-0.5" />
                <span className="text-xs text-muted-foreground">{inst}</span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Research Papers */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          id="research_papers"
        >
          <SectionTitle title="Research Papers" id="research_papers" />
          <p className="text-sm text-muted-foreground mb-5">
            We have more than 200 published papers on clinical trials, clinical
            studies done & peer reviewed published papers. Here is a list of
            some publications:
          </p>
          <ol className="space-y-3">
            {researchPapers.map((paper, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable ordered citation list
              <li key={i} className="flex items-start gap-3">
                <span className="flex-shrink-0 text-xs font-bold text-brand min-w-[24px]">
                  {i + 1}.
                </span>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {paper}
                </p>
              </li>
            ))}
          </ol>
        </motion.section>

        {/* Role of Device */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          id="role_of_device"
        >
          <SectionTitle title="Role Of Device" id="role_of_device" />
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            The Macular Densitometer has an important role to play primarily in:
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              "Macular Degeneration",
              "Diabetic Retinopathy",
              "Retinopathy of Prematurity",
              "Retinitis Pigmentosa",
              "Glaucoma",
              "Cataract",
              "Neurological Disorders",
              "Cognitive Function",
            ].map((role) => (
              <div
                key={role}
                className="bg-brand-muted rounded-lg px-4 py-3 text-xs font-medium text-brand text-center border border-brand/20"
              >
                {role}
              </div>
            ))}
          </div>
        </motion.section>

        {/* Macula */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          id="macula"
        >
          <SectionTitle title="Macula" id="macula" />
          <p className="text-sm text-muted-foreground leading-relaxed">
            Macula is the centre most part of the retina of about 4 mm in size.
            It is responsible for 85% of the day vision, also includes most of
            the colour vision and fine details of an image a person sees. Retina
            is a thin, semi-transparent, multi-layered tissue lining inside the
            back of the eye. The macula contains the fovea, the area of highest
            visual acuity, making it essential for tasks like reading, driving,
            and recognizing faces.
          </p>
        </motion.section>

        {/* Macular Degeneration */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          id="macular_degeneration"
        >
          <SectionTitle
            title="Macular Degeneration"
            id="macular_degeneration"
          />
          <div className="bg-red-50 border border-red-200 rounded-lg p-5 mb-4">
            <p className="text-sm font-semibold text-red-700 mb-1">
              World's 3rd Largest Cause of Irreversible Blindness (WHO)
            </p>
            <p className="text-xs text-red-600">
              Global Prevalence Rate: 8.7% (WHO) — Listed in Priority Eye
              Diseases
            </p>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Macular Degeneration (AMD) is the world's third largest cause of
            irreversible blindness (as per WHO). Global prevalence rate is 8.7%
            (WHO). It is listed in the priority eye diseases list by the WHO.
            AMD affects the macula, causing loss of central vision, and can
            progress to severe visual impairment if not detected early.
          </p>
        </motion.section>

        {/* Risks & Symptoms side by side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            id="risks"
          >
            <SectionTitle title="Risks" id="risks" />
            <ul className="space-y-2">
              {[
                "Age (50+)",
                "Smoking",
                "Family History",
                "Obesity",
                "Cardiovascular disease",
                "High fat diet",
                "UV/Blue light exposure",
                "Low MPOD",
              ].map((risk) => (
                <li
                  key={risk}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <div className="w-2 h-2 rounded-full bg-brand flex-shrink-0" />
                  {risk}
                </li>
              ))}
            </ul>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            id="symptoms"
          >
            <SectionTitle title="Symptoms" id="symptoms" />
            <ul className="space-y-2">
              {[
                "Blurred or fuzzy vision",
                "Straight lines appearing wavy or crooked",
                "Difficulty recognising faces",
                "A dark or empty area in the center of vision",
                "Loss of central vision",
              ].map((symptom) => (
                <li
                  key={symptom}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <div className="w-2 h-2 rounded-full bg-amber-500 flex-shrink-0" />
                  {symptom}
                </li>
              ))}
            </ul>
          </motion.section>
        </div>

        {/* Diabetic Retinopathy */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          id="diabetic_retinopathy"
        >
          <SectionTitle
            title="Diabetic Retinopathy"
            id="diabetic_retinopathy"
          />
          <p className="text-sm text-muted-foreground leading-relaxed">
            Diabetic Retinopathy is a diabetes complication that affects the
            eyes. It is caused by damage to the blood vessels of the
            light-sensitive tissue at the back of the eye (retina). Diabetes is
            the leading cause of new cases of blindness in working-age adults.
            All people with type 1 and type 2 diabetes are at risk. Early
            detection is critical — the Macular Densitometer plays a key role in
            identifying at-risk individuals before symptoms develop.
          </p>
        </motion.section>

        {/* Retinopathy of Prematurity */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          id="retinopathy_of_prematurity"
        >
          <SectionTitle
            title="Retinopathy of Prematurity"
            id="retinopathy_of_prematurity"
          />
          <p className="text-sm text-muted-foreground leading-relaxed">
            Retinopathy of Prematurity (ROP) is an eye disease that can affect
            premature infants. ROP occurs when abnormal blood vessels grow and
            spread throughout the retina, the tissue that lines the back of the
            eye. In severe cases, abnormal retinal vessels grow into the
            vitreous and can lead to retinal detachment and blindness. The
            Macular Densitometer aids in monitoring macular pigment levels in
            at-risk neonates.
          </p>
        </motion.section>
      </div>
    </main>
  );
}
