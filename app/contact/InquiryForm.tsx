
"use client";

import { useState } from "react";

export default function InquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Frontend prototype only: no enquiry is sent or stored yet.
    setSubmitted(true);
  }

  const inputClass =
    "w-full border border-[#D5D7CE] bg-white px-4 py-3 text-sm outline-none focus:border-[#263B32]";

  const labelClass = "block text-sm font-medium mb-2";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className={labelClass} htmlFor="fullName">Full Name *</label>
          <input className={inputClass} id="fullName" name="fullName" required placeholder="Your full name" />
        </div>

        <div>
          <label className={labelClass} htmlFor="email">Work Email *</label>
          <input className={inputClass} id="email" name="email" type="email" required placeholder="name@organisation.com" />
        </div>

        <div>
          <label className={labelClass} htmlFor="organisation">Organisation *</label>
          <input className={inputClass} id="organisation" name="organisation" required placeholder="Organisation name" />
        </div>

        <div>
          <label className={labelClass} htmlFor="organisationType">Organisation Type *</label>
          <select className={inputClass} id="organisationType" name="organisationType" required defaultValue="">
            <option value="" disabled>Select organisation type</option>
            <option>Government / Public Institution</option>
            <option>Corporate / Enterprise</option>
            <option>Non-profit / NGO</option>
            <option>Academic / Research Institution</option>
            <option>Development Partner / Donor</option>
            <option>Individual</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="practiceArea">Practice Area *</label>
          <select className={inputClass} id="practiceArea" name="practiceArea" required defaultValue="">
            <option value="" disabled>Select practice area</option>
            <option>Business Consulting</option>
            <option>Value Services</option>
            <option>Operational Strategy</option>
            <option>Research & Knowledge</option>
            <option>Fellowship / Learning</option>
            <option>Other / Not Sure</option>
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="timeline">Expected Timeline *</label>
          <select className={inputClass} id="timeline" name="timeline" required defaultValue="">
            <option value="" disabled>Select expected timeline</option>
            <option>Immediately</option>
            <option>Within 1 month</option>
            <option>1–3 months</option>
            <option>3–6 months</option>
            <option>Exploratory / Not decided</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label className={labelClass} htmlFor="budget">Indicative Budget Band</label>
          <select className={inputClass} id="budget" name="budget" defaultValue="">
            <option value="">Prefer not to disclose / Not decided</option>
            <option>Below ₹5 lakh</option>
            <option>₹5–15 lakh</option>
            <option>₹15–50 lakh</option>
            <option>₹50 lakh–1 crore</option>
            <option>Above ₹1 crore</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label className={labelClass} htmlFor="brief">Brief Description *</label>
          <textarea
            className={`${inputClass} min-h-36 resize-y`}
            id="brief"
            name="brief"
            required
            minLength={20}
            placeholder="Describe the challenge, objectives and support you are looking for..."
          />
        </div>

        <div className="md:col-span-2">
          <label className="flex items-start gap-3 text-sm text-[#62675F] leading-6">
            <input
              type="checkbox"
              name="privacyConsent"
              required
              className="mt-1 accent-[#263B32]"
            />
            <span>
              I acknowledge that the information provided may be used to
              respond to this enquiry, subject to the applicable privacy notice. *
            </span>
          </label>
        </div>
      </div>

      <button
        type="submit"
        className="bg-[#263B32] text-white px-7 py-3 rounded-full text-sm hover:bg-[#354D42] transition"
      >
        Submit Enquiry ↗
      </button>

      {submitted && (
        <p role="status" className="text-sm text-[#263B32] border border-[#C9CBC2] bg-[#EEEFE9] p-4">
          Form validation successful. This is a frontend prototype; your enquiry
          has not been sent or stored.
        </p>
      )}

      <p className="text-xs text-[#777B72]">
        Fields marked * are required. This prototype does not yet transmit enquiry data.
      </p>
    </form>
  );
}
