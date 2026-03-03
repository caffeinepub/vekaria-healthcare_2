import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitInquiry } from "@/hooks/useQueries";
import {
  AlertCircle,
  CheckCircle,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export default function ContactUsPage() {
  const [form, setForm] = useState(initialForm);
  const { mutate, isPending, isSuccess, isError, reset } = useSubmitInquiry();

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
          <Mail className="w-10 h-10 text-white mx-auto mb-3" />
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-white mb-2">
            Contact Us
          </h1>
          <p className="text-white/80 text-sm">
            Get in touch with Vekaria Healthcare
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
              Get In Touch
            </h2>
            <div className="flex gap-1 mb-8">
              <div className="h-1 w-10 bg-brand rounded-full" />
              <div className="h-1 w-5 bg-amber-500 rounded-full" />
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-brand-muted flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-brand" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground mb-1">
                    Address
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Vekaria Healthcare LLP,
                    <br />
                    Opposite Kabir Ashram (Near Vekaria Street),
                    <br />
                    Kishan Chowk, Dwarkapuri Road,
                    <br />
                    Jamnagar, Gujarat, India.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-brand-muted flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-brand" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground mb-1">
                    Email
                  </h3>
                  <a
                    href="mailto:info@vekariahealthcare.com"
                    className="text-sm text-brand hover:underline block"
                  >
                    info@vekariahealthcare.com
                  </a>
                  <a
                    href="mailto:covid-19@vekariahealthcare.com"
                    className="text-sm text-brand hover:underline block mt-0.5"
                  >
                    covid-19@vekariahealthcare.com
                  </a>
                </div>
              </div>

              <div className="bg-brand-muted rounded-lg p-5">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">
                    Vekaria Healthcare LLP
                  </strong>{" "}
                  is committed to responding to your inquiries within 24-48
                  hours on business days. For urgent medical matters, please
                  contact your local healthcare provider.
                </p>
              </div>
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
              Send Inquiry
            </h2>
            <div className="flex gap-1 mb-8">
              <div className="h-1 w-10 bg-brand rounded-full" />
              <div className="h-1 w-5 bg-amber-500 rounded-full" />
            </div>

            {isSuccess && (
              <div
                className="flex items-center gap-3 bg-green-50 border border-green-200 text-green-800 rounded-lg p-4 mb-6"
                data-ocid="contact.success_state"
              >
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-sm">
                    Inquiry submitted successfully!
                  </p>
                  <p className="text-xs mt-0.5">
                    We'll get back to you within 24-48 hours.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={reset}
                  className="ml-auto text-green-600 hover:text-green-800 text-xs underline"
                >
                  Send another
                </button>
              </div>
            )}

            {isError && (
              <div
                className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-800 rounded-lg p-4 mb-6"
                data-ocid="contact.error_state"
              >
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm">
                  Something went wrong. Please try again.
                </p>
              </div>
            )}

            {isPending && (
              <div
                className="flex items-center gap-3 bg-brand-muted border border-brand/20 text-brand rounded-lg p-4 mb-6"
                data-ocid="contact.loading_state"
              >
                <Loader2 className="w-5 h-5 animate-spin flex-shrink-0" />
                <p className="text-sm">Submitting your inquiry...</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="name" className="text-xs font-medium">
                    Full Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    disabled={isPending}
                    data-ocid="contact.name_input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-xs font-medium">
                    Email Address <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    disabled={isPending}
                    data-ocid="contact.email_input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="phone" className="text-xs font-medium">
                    Phone <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    placeholder="+91 XXXXXXXXXX"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    disabled={isPending}
                    data-ocid="contact.phone_input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="subject" className="text-xs font-medium">
                    Subject <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="subject"
                    name="subject"
                    placeholder="How can we help?"
                    value={form.subject}
                    onChange={handleChange}
                    required
                    disabled={isPending}
                    data-ocid="contact.subject_input"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="message" className="text-xs font-medium">
                  Message <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Write your message here..."
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  required
                  disabled={isPending}
                  data-ocid="contact.message_textarea"
                  className="resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={isPending}
                className="w-full bg-brand hover:bg-brand-dark text-white rounded-full py-2.5"
                data-ocid="contact.submit_button"
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Send Inquiry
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
