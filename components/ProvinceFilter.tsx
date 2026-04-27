"use client";

import { useMemo, useState } from "react";
import { provinces } from "@/lib/site";

export default function ProvinceFilter() {
  const [province, setProvince] = useState("All Provinces");
  const [service, setService] = useState("Any Service");
  const [age, setAge] = useState("Any Age Group");

  const message = useMemo(() => `Directory is coming soon for ${province}, ${service}, ${age}.`, [province, service, age]);

  return (
    <div className="grid gap-4 rounded-2xl bg-white p-6 shadow-soft md:grid-cols-3">
      <label className="text-sm font-medium text-slate">Province<select className="mt-1 w-full rounded-lg border p-2" value={province} onChange={(e) => setProvince(e.target.value)}><option>All Provinces</option>{provinces.map((p) => <option key={p}>{p}</option>)}</select></label>
      <label className="text-sm font-medium text-slate">Service<select className="mt-1 w-full rounded-lg border p-2" value={service} onChange={(e) => setService(e.target.value)}><option>Any Service</option><option>Prosthetics</option><option>Orthotics</option><option>Paediatric Care</option><option>Rehabilitation Support</option></select></label>
      <label className="text-sm font-medium text-slate">Care type<select className="mt-1 w-full rounded-lg border p-2" value={age} onChange={(e) => setAge(e.target.value)}><option>Any Age Group</option><option>Adult</option><option>Paediatric</option></select></label>
      <p className="md:col-span-3 text-sm text-slate">{message}</p>
    </div>
  );
}
