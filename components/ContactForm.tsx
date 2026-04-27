"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { provinces } from "@/lib/site";

const schema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Phone is required"),
  province: z.string().min(1),
  enquiryFor: z.string().min(1),
  serviceNeeded: z.string().min(1),
  message: z.string().min(10, "Please provide enough detail"),
  consent: z.literal(true, { errorMap: () => ({ message: "Consent is required" }) })
});

type FormData = z.infer<typeof schema>;

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    await fetch("/api/contact", { method: "POST", body: JSON.stringify(data) });
    setSent(true);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 rounded-2xl bg-white p-6 shadow-soft">
      <label>Full name<input className="mt-1 w-full rounded-lg border p-2" {...register("fullName")} /></label>{errors.fullName ? <p className="text-sm text-red-600">{errors.fullName.message}</p> : null}
      <label>Email<input className="mt-1 w-full rounded-lg border p-2" {...register("email")} /></label>{errors.email ? <p className="text-sm text-red-600">{errors.email.message}</p> : null}
      <label>Phone<input className="mt-1 w-full rounded-lg border p-2" {...register("phone")} /></label>
      <label>Province<select className="mt-1 w-full rounded-lg border p-2" {...register("province")}><option value="">Select province</option>{provinces.map((p) => <option key={p}>{p}</option>)}</select></label>
      <label>I am enquiring for<select className="mt-1 w-full rounded-lg border p-2" {...register("enquiryFor")}><option value="">Select</option><option>Myself</option><option>My child</option><option>A family member</option><option>A patient</option><option>Other</option></select></label>
      <label>Service needed<select className="mt-1 w-full rounded-lg border p-2" {...register("serviceNeeded")}><option value="">Select service</option><option>Prosthetics</option><option>Orthotics</option><option>Paediatric Care</option><option>Rehabilitation Support</option></select></label>
      <label>Message<textarea rows={4} className="mt-1 w-full rounded-lg border p-2" {...register("message")} /></label>
      <label className="flex items-start gap-2 text-sm"><input type="checkbox" className="mt-1" {...register("consent")} />I consent to ProsthetiLink processing my personal information for the purpose of responding to my enquiry, in line with the Privacy Policy.</label>{errors.consent ? <p className="text-sm text-red-600">{errors.consent.message}</p> : null}
      <button disabled={isSubmitting} className="rounded-full bg-orange px-5 py-3 font-semibold text-white disabled:opacity-60">{isSubmitting ? "Sending..." : "Submit enquiry"}</button>
      {sent ? <p className="text-sm text-green-700">Thank you. Your enquiry was submitted.</p> : null}
    </form>
  );
}
