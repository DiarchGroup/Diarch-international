"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import { useActionState } from "react";

import { sendEnquiry, type EnquiryState } from "@/app/contact/actions";

const INITIAL_STATE: EnquiryState = { ok: false, message: "" };

const EASE = [0.16, 1, 0.3, 1] as const;
const GREEN = "#3A5226";
const CREAM = "#E1E0CC";

const details: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }[] = [
  { icon: Mail, label: "Email", value: "info@diarchinternational.com" },
  { icon: Phone, label: "Phone", value: "+91 9229266955" },
  { icon: MapPin, label: "Head office", value: "Plot No 12, Community Center, Okhla Phase One, New Delhi 110020, India" },
];

const DiarchContact = () => {
  const [state, formAction, pending] = useActionState(sendEnquiry, INITIAL_STATE);

  return (
    <section
      className="relative w-full overflow-hidden px-4 pb-28 pt-4 sm:px-6 md:px-10 md:pb-36"
      style={{ backgroundColor: CREAM }}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Details */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex flex-col gap-8"
        >
          <p className="max-w-md text-base leading-relaxed text-black/60">
            Tell us what you need to move and where. Our trade desk responds to every enquiry within one business day.
          </p>

          <div className="flex flex-col gap-5">
            {details.map((d) => {
              const Icon = d.icon;
              return (
                <div key={d.label} className="flex items-center gap-4">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundColor: GREEN, color: CREAM }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs uppercase tracking-[0.15em] text-black/40">{d.label}</span>
                    <span className="text-base text-black">{d.value}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
          action={formAction}
          className="flex flex-col gap-4 rounded-[2rem] p-8 md:p-10"
          style={{ backgroundColor: GREEN }}
        >
          {(["Name", "Email", "Company"] as const).map((field) => (
            <label key={field} className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-[0.15em]" style={{ color: "rgba(225,224,204,0.5)" }}>
                {field}
              </span>
              <input
                name={field.toLowerCase()}
                type={field === "Email" ? "email" : "text"}
                required={field !== "Company"}
                className="rounded-xl border bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-[#E1E0CC]"
                style={{ borderColor: "rgba(225,224,204,0.25)", color: CREAM }}
              />
            </label>
          ))}

          <label className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-[0.15em]" style={{ color: "rgba(225,224,204,0.5)" }}>
              What do you want to source or ship?
            </span>
            <textarea
              name="enquiry"
              rows={4}
              required
              className="resize-none rounded-xl border bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-[#E1E0CC]"
              style={{ borderColor: "rgba(225,224,204,0.25)", color: CREAM }}
            />
          </label>

          <button
            type="submit"
            disabled={pending || state.ok}
            className="group mt-2 inline-flex items-center justify-center gap-2 self-start rounded-full py-2 pl-6 pr-2 text-sm font-medium transition-all hover:gap-3 disabled:opacity-70"
            style={{ backgroundColor: CREAM, color: "#000" }}
          >
            {pending ? "Sending…" : state.ok ? "Thanks — we'll be in touch" : "Send enquiry"}
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full transition-transform group-hover:scale-110"
              style={{ backgroundColor: GREEN }}
            >
              <ArrowRight className="h-4 w-4" style={{ color: CREAM }} />
            </span>
          </button>

          {state.message && !state.ok && (
            <p className="text-sm" style={{ color: "rgba(225,224,204,0.8)" }} aria-live="polite">
              {state.message}
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
};

export { DiarchContact };
