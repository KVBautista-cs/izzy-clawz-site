const signatureLooks = [
  "Aura / Airbrush",
  "French / V-Cut",
  "Marble",
  "Gold Foil",
  "Milk Bath",
  "Photo Recreation",
];

export default function SignatureLooksSection() {
  return (
    <section className="px-5 py-16">
      <div className="mx-auto max-w-md">
        <p className="text-[11px] uppercase tracking-[0.35em] text-[#9a7286]">
          Choose your vibe
        </p>

        <h2 className="mt-3 font-serif text-3xl leading-tight text-[#2d1b25]">
          Signature looks
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-4">
          {signatureLooks.map((look) => (
            <div
              key={look}
              className="flex min-h-28 items-end rounded-[1.75rem] border border-[#ead0db] bg-gradient-to-br from-[#fff7fa] to-[#f7dde8] p-4 shadow-[0_8px_30px_rgba(205,153,177,0.1)]"
            >
              <p className="font-medium leading-5 text-[#4a3340]">{look}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}