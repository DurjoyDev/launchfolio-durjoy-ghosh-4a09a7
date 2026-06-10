"use client";

export default function Education() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <p className="text-sm font-semibold tracking-widest uppercase mb-4 block" style={{ color: "var(--color-primary)" }}>Education</p>
        <h2 className="text-3xl font-bold text-white mb-8">Academic Background</h2>
        <div>
          
        <div key={0} className="flex items-start justify-between py-6 border-b border-white/5">
          <div>
            <h3 className="font-semibold text-white">B.Sc in Computer Science and Engineering</h3>
            <p className="text-sm mt-1" style={{ color: "var(--color-primary)" }}>Jashore University of Science and Technology</p>
            <p className="text-sm text-gray-500 mt-2 max-w-lg">Lots of memories here....</p>
          </div>
          <span className="text-sm text-gray-600 whitespace-nowrap ml-4">2022 — 2026</span>
        </div>
        </div>
      </div>
    </section>
  );
}