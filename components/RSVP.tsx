"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Controller, useForm } from "react-hook-form";
import PhoneInput from "react-phone-number-input";
import { Check, Send } from "lucide-react";
import { wedding } from "@/data/wedding";
import type { RSVPFormValues } from "@/types";
import SectionHeading from "@/components/SectionHeading";
import { fadeUp, staggerContainer } from "@/utils/animations";
import { successBurst } from "@/lib/confetti";
import { cn } from "@/lib/utils";

export default function RSVP() {
  const { rsvp, footer } = wedding;
  const [done, setDone] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RSVPFormValues>({
    defaultValues: { attending: "yes", guests: rsvp.guestOptions[0] },
  });

  const attending = watch("attending");

  const onSubmit = async (data: RSVPFormValues) => {
    await new Promise((r) => setTimeout(r, 800));
    // eslint-disable-next-line no-console
    console.log("RSVP:", data);
    setDone(true);
    successBurst();
  };

  return (
    <section id="rsvp" className="relative px-5 py-20">
      <SectionHeading label="Kindly Respond" heading="Join the Celebration" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8 }}
        className="mx-auto mt-12 max-w-card rounded-card border border-border bg-white p-7 shadow-soft sm:p-9"
      >
        <AnimatePresence mode="wait">
          {done ? (
            <motion.div
              key="ok"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center py-8 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 12 }}
                className="flex h-20 w-20 items-center justify-center rounded-full bg-rose-deep text-white"
              >
                <Check className="h-10 w-10" strokeWidth={2.5} />
              </motion.div>
              <h3 className="mt-6 font-display text-5xl text-rose-dark">
                Thank You!
              </h3>
              <p className="mt-3 max-w-xs font-body text-lg text-ink-mid">
                {attending === "yes"
                  ? "We're overjoyed you'll be joining us. Your response is received."
                  : "We'll miss you dearly — thank you for letting us know."}
              </p>
              <button
                onClick={() => {
                  reset();
                  setDone(false);
                }}
                className="mt-5 font-sans text-xs uppercase tracking-[0.2em] text-gold underline-offset-4 hover:underline"
              >
                Edit response
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-5"
            >
              <motion.div variants={fadeUp}>
                <label className="mb-1.5 block font-sans text-[0.7rem] uppercase tracking-[0.2em] text-ink-light">
                  Your Name
                </label>
                <input
                  {...register("name", { required: "Please enter your name" })}
                  placeholder="Full name"
                  className="w-full rounded-[0.9rem] border border-border bg-cream-2 px-4 py-3 font-body text-[1.05rem] text-ink outline-none transition-colors focus:border-gold focus:ring-2 focus:ring-gold/15"
                />
                {errors.name && (
                  <span className="mt-1 block text-sm text-rose-deep">
                    {errors.name.message}
                  </span>
                )}
              </motion.div>

              <motion.div variants={fadeUp} className="custom-phone-input">
                <label className="mb-1.5 block font-sans text-[0.7rem] uppercase tracking-[0.2em] text-ink-light">
                  Phone
                </label>
                <Controller
                  name="phone"
                  control={control}
                  rules={{ required: "Please enter your phone number" }}
                  render={({ field }) => (
                    <PhoneInput
                      {...field}
                      defaultCountry="IN"
                      international
                      placeholder="Enter phone number"
                    />
                  )}
                />
                {errors.phone && (
                  <span className="mt-1 block text-sm text-rose-deep">
                    {errors.phone.message}
                  </span>
                )}
              </motion.div>

              <motion.div variants={fadeUp}>
                <label className="mb-2 block font-sans text-[0.7rem] uppercase tracking-[0.2em] text-ink-light">
                  Will you attend?
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { v: "yes", l: "Joyfully Accept" },
                    { v: "no", l: "Regretfully Decline" },
                  ].map((o) => (
                    <label
                      key={o.v}
                      className={cn(
                        "flex cursor-pointer items-center justify-center gap-2 rounded-[0.9rem] border px-3 py-3 text-center font-body text-base transition-colors",
                        attending === o.v
                          ? "border-rose-deep bg-rose-deep text-white"
                          : "border-border bg-cream-2 text-ink-mid hover:border-rose"
                      )}
                    >
                      <input
                        type="radio"
                        value={o.v}
                        className="sr-only"
                        {...register("attending")}
                      />
                      {attending === o.v && <Check className="h-4 w-4" />}
                      {o.l}
                    </label>
                  ))}
                </div>
              </motion.div>

              <AnimatePresence initial={false}>
                {attending === "yes" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-1">
                      <label className="mb-1.5 block font-sans text-[0.7rem] uppercase tracking-[0.2em] text-ink-light">
                        Number of Guests
                      </label>
                      <select
                        {...register("guests")}
                        className="w-full rounded-[0.9rem] border border-border bg-cream-2 px-4 py-3 font-body text-[1.05rem] text-ink outline-none focus:border-gold"
                      >
                        {rsvp.guestOptions.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div variants={fadeUp}>
                <label className="mb-1.5 block font-sans text-[0.7rem] uppercase tracking-[0.2em] text-ink-light">
                  A note for the couple
                </label>
                <textarea
                  {...register("message")}
                  rows={3}
                  placeholder="Your warm wishes…"
                  className="w-full resize-none rounded-[0.9rem] border border-border bg-cream-2 px-4 py-3 font-body text-[1.05rem] text-ink outline-none transition-colors focus:border-gold focus:ring-2 focus:ring-gold/15"
                />
              </motion.div>

              <motion.button
                variants={fadeUp}
                type="submit"
                disabled={isSubmitting}
                whileTap={{ scale: 0.98 }}
                className="flex w-full items-center justify-center gap-2 rounded-pill bg-rose-deep py-4 font-sans text-xs uppercase tracking-[0.25em] text-white shadow-md transition-colors hover:bg-[#733f3c] disabled:opacity-70"
              >
                {isSubmitting ? (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                ) : (
                  <>
                    Send RSVP <Send className="h-4 w-4" />
                  </>
                )}
              </motion.button>
              <p className="text-center font-body text-sm italic text-ink-light">
                {footer.regards} {footer.signature}
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
