import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitApplication } from "@/hooks/useQueries";
import {
  AlertCircle,
  Briefcase,
  CheckCircle,
  Loader2,
  Send,
  Star,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const initialForm = { name: "", email: "", phone: "", message: "" };

export default function CareerPage() {
  const [form, setForm] = useState(initialForm);
  const { mutate, isPending, isSuccess, isError, reset } =
    useSubmitApplication();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate(form, {
      onSuccess: () => {
        setForm(initialForm);
      },
    });
  };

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
          <Briefcase className="w-10 h-10 text-white mx-auto mb-3" />
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-white mb-2">
            Career
          </h1>
          <p className="text-white/80 text-sm">
            Join the Vekaria Healthcare Team
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-2xl font-bold text-foreground mb-3">
              Shape the Future of Healthcare
            </h2>
            <div className="flex gap-1 mb-6">
              <div className="h-1 w-10 bg-brand rounded-full" />
              <div className="h-1 w-5 bg-amber-500 rounded-full" />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-8">
              Join the Vekaria Healthcare team in our mission to revolutionize
              healthcare through innovation. We are looking for passionate
              individuals who want to make a difference in preventive and
              curative healthcare.
            </p>

            <div className="space-y-4">
              {[
                {
                  Icon: Star,
                  title: "Innovative Environment",
                  desc: "Work on cutting-edge medical devices and healthcare technologies.",
                },
                {
                  Icon: Briefcase,
                  title: "Impact at Scale",
                  desc: "Your work will directly contribute to preventing blindness and improving lives globally.",
                },
                {
                  Icon: Star,
                  title: "Growth Opportunities",
                  desc: "Be part of a growing startup with exposure to global healthcare markets.",
                },
              ].map(({ Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-brand-muted flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4.5 h-4.5 text-brand" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-foreground">
                      {title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-section rounded-lg p-5 mt-8">
              <p className="text-sm text-muted-foreground leading-relaxed">
                <strong className="text-foreground">
                  "Prevention is better than cure."
                </strong>{" "}
                — We believe in this philosophy not just for our patients, but
                for our team members too. We invest in your growth, well-being,
                and future.
              </p>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="font-heading text-2xl font-bold text-foreground mb-3">
              Apply Now
            </h2>
            <div className="flex gap-1 mb-8">
              <div className="h-1 w-10 bg-brand rounded-full" />
              <div className="h-1 w-5 bg-amber-500 rounded-full" />
            </div>

            {isSuccess && (
              <div
                className="flex items-center gap-3 bg-green-50 border border-green-200 text-green-800 rounded-lg p-4 mb-6"
                data-ocid="career.success_state"
              >
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-sm">
                    Application submitted successfully!
                  </p>
                  <p className="text-xs mt-0.5">
                    We'll review your application and be in touch soon.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={reset}
                  className="ml-auto text-green-600 hover:text-green-800 text-xs underline"
                >
                  Apply again
                </button>
              </div>
            )}

            {isError && (
              <div
                className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-800 rounded-lg p-4 mb-6"
                data-ocid="career.error_state"
              >
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm">
                  Something went wrong. Please try again.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="career-name" className="text-xs font-medium">
                    Full Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="career-name"
                    name="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    disabled={isPending}
                    data-ocid="career.name_input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="career-email" className="text-xs font-medium">
                    Email Address <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="career-email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    disabled={isPending}
                    data-ocid="career.email_input"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="career-phone" className="text-xs font-medium">
                  Phone Number
                </Label>
                <Input
                  id="career-phone"
                  name="phone"
                  placeholder="+91 XXXXXXXXXX"
                  value={form.phone}
                  onChange={handleChange}
                  disabled={isPending}
                  data-ocid="career.phone_input"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="career-message" className="text-xs font-medium">
                  Cover Letter / Message{" "}
                  <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="career-message"
                  name="message"
                  placeholder="Tell us about yourself, your experience, and why you want to join Vekaria Healthcare..."
                  rows={7}
                  value={form.message}
                  onChange={handleChange}
                  required
                  disabled={isPending}
                  data-ocid="career.message_textarea"
                  className="resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={isPending}
                className="w-full bg-brand hover:bg-brand-dark text-white rounded-full py-2.5"
                data-ocid="career.submit_button"
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Submit Application
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
