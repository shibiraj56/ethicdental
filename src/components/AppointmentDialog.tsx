import { useEffect, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, requireFirebase } from "../lib/firebase";

const schema = z.object({
  name: z.string().min(2, "Please enter your name."),
  phone: z.string().min(7, "Please enter a valid phone number."),
  email: z.string().email("Please enter a valid email."),
  treatment: z.string().min(1, "Please choose a treatment."),
  date: z.string().min(1, "Please select a preferred date."),
  message: z.string().max(500).optional(),
  consent: z
    .boolean()
    .refine((value) => value, { message: "Please accept the privacy note." }),
});
type FormValues = z.infer<typeof schema>;

export function AppointmentDialog({
  open,
  onClose,
  initialTreatment = "",
}: {
  open: boolean;
  onClose: () => void;
  initialTreatment?: string;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { consent: false },
  });
  useEffect(() => {
    if (open && initialTreatment)
      reset({ consent: false, treatment: initialTreatment });
  }, [initialTreatment, open, reset]);
  const submit = async (data: FormValues) => {
    setSubmitError("");
    try {
      await addDoc(collection(requireFirebase(db, "Firestore"), "enquiries"), {
        name: data.name,
        phone: data.phone,
        email: data.email,
        treatment: data.treatment,
        date: data.date,
        message: data.message ?? "",
        consent: data.consent,
        status: "new",
        notes: "",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      reset();
      setSubmitted(true);
    } catch (caught) {
      setSubmitError(
        caught instanceof Error
          ? caught.message
          : "We could not send your enquiry. Please try again.",
      );
    }
  };
  const close = () => {
    setSubmitted(false);
    setSubmitError("");
    reset();
    onClose();
  };
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-charcoal/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) =>
            event.target === event.currentTarget && close()
          }
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="appointment-title"
            className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-[2rem] bg-ivory p-6 shadow-2xl sm:p-9"
            initial={{ y: 20, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 20, scale: 0.98 }}
          >
            <div className="mb-7 flex items-start justify-between">
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-gold-700">
                  Private enquiry
                </p>
                <h2
                  id="appointment-title"
                  className="font-display text-4xl text-charcoal"
                >
                  Let’s plan your visit.
                </h2>
              </div>
              <button
                onClick={close}
                className="rounded-full p-2 text-ink hover:bg-soft-gold"
                aria-label="Close appointment form"
              >
                <X size={20} />
              </button>
            </div>
            {submitted ? (
              <div className="rounded-2xl bg-soft-gold p-8 text-center">
                <div className="mx-auto mb-5 grid size-14 place-items-center rounded-full bg-gold text-charcoal">
                  <Check />
                </div>
                <h3 className="font-display text-3xl text-charcoal">
                  Thank you for reaching out.
                </h3>
                <p className="mt-3 text-ink">
                  Your enquiry has been received. The clinic team will follow up
                  with you soon.
                </p>
                <button
                  className="mt-6 rounded-full bg-charcoal px-6 py-3 text-sm font-bold text-white"
                  onClick={close}
                >
                  Close
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(submit)}
                className="grid gap-4 sm:grid-cols-2"
              >
                <Field label="Patient name" error={errors.name?.message}>
                  <input {...register("name")} placeholder="Your name" />
                </Field>
                <Field label="Phone number" error={errors.phone?.message}>
                  <input
                    {...register("phone")}
                    type="tel"
                    placeholder="Your phone number"
                  />
                </Field>
                <Field label="Email" error={errors.email?.message}>
                  <input
                    {...register("email")}
                    type="email"
                    placeholder="you@example.com"
                  />
                </Field>
                <Field
                  label="Treatment required"
                  error={errors.treatment?.message}
                >
                  <select {...register("treatment")}>
                    <option value="">Choose a treatment</option>
                    <option>Dental Implants</option>
                    <option>Root Canal Treatment</option>
                    <option>Teeth Whitening</option>
                    <option>Braces & Aligners</option>
                  </select>
                </Field>
                <Field label="Preferred date" error={errors.date?.message}>
                  <input {...register("date")} type="date" />
                </Field>
                <Field
                  label="Message (optional)"
                  error={errors.message?.message}
                  full
                >
                  <textarea
                    {...register("message")}
                    rows={3}
                    placeholder="Tell us anything helpful before your visit"
                  />
                </Field>
                <label className="col-span-full flex items-start gap-3 text-sm text-ink">
                  <input
                    {...register("consent")}
                    type="checkbox"
                    className="mt-1 accent-[#F4C400]"
                  />
                  <span>
                    I agree that Ethic Dental Clinic may use these details to
                    respond to my enquiry.
                    <span className="mt-1 block text-xs text-red-600">
                      {errors.consent?.message}
                    </span>
                  </span>
                </label>
                {submitError && (
                  <p
                    role="alert"
                    className="col-span-full rounded-xl bg-red-50 p-4 text-sm text-red-700"
                  >
                    {submitError}
                  </p>
                )}
                <button
                  disabled={isSubmitting}
                  className="col-span-full rounded-full bg-gold px-6 py-3.5 text-sm font-bold text-charcoal transition hover:bg-[#ffd52f] disabled:opacity-60"
                >
                  {isSubmitting ? "Sending enquiry…" : "Send enquiry"}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
function Field({
  label,
  error,
  full,
  children,
}: {
  label: string;
  error?: string;
  full?: boolean;
  children: ReactNode;
}) {
  return (
    <label
      className={`${full ? "sm:col-span-2" : ""} grid gap-2 text-sm font-semibold text-charcoal`}
    >
      {label}
      {children}
      {error && (
        <span className="text-xs font-normal text-red-600">{error}</span>
      )}
    </label>
  );
}
