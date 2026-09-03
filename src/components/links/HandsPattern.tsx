import growupLogo from "@/assets/links/growup-logo.png";

const marks = [
  { className: "top-[4%] -left-[8%] w-28 -rotate-12 opacity-[0.12] sm:w-44 sm:opacity-[0.14]" },
  { className: "top-[2%] right-[2%] w-24 rotate-6 opacity-[0.11] sm:w-32 sm:opacity-[0.12]" },
  { className: "top-[22%] -right-[10%] w-28 -rotate-[18deg] opacity-[0.12] sm:w-40 sm:opacity-[0.13]" },
  { className: "top-[40%] left-[1%] w-20 rotate-12 opacity-[0.10] sm:w-28 sm:opacity-[0.11]" },
  { className: "top-[48%] right-[4%] w-24 -rotate-6 opacity-[0.12] sm:w-36 sm:opacity-[0.14]" },
  { className: "hidden sm:block top-[58%] left-[38%] w-24 rotate-3 opacity-[0.10]" },
  { className: "bottom-[22%] -left-[8%] w-24 rotate-[14deg] opacity-[0.12] sm:w-36 sm:opacity-[0.13]" },
  { className: "bottom-[8%] right-[0%] w-28 -rotate-[20deg] opacity-[0.11] sm:w-44 sm:opacity-[0.12]" },
  { className: "bottom-[3%] left-[14%] w-20 rotate-6 opacity-[0.10] sm:w-28 sm:opacity-[0.11]" },
  { className: "hidden sm:block top-[72%] right-[28%] w-20 -rotate-12 opacity-[0.10]" },
];

export function HandsPattern() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute inset-0 links-gradient-hero" />

      {marks.map((mark) => (
        <img
          key={mark.className}
          src={growupLogo}
          alt=""
          className={`absolute object-contain ${mark.className}`}
        />
      ))}

      <div className="absolute -left-16 top-16 h-40 w-40 rounded-full bg-[hsl(168_65%_38%/0.08)] blur-3xl sm:-left-20 sm:top-20 sm:h-64 sm:w-64" />
      <div className="absolute -right-16 bottom-28 h-48 w-48 rounded-full bg-[hsl(25_85%_65%/0.08)] blur-3xl sm:-right-20 sm:bottom-40 sm:h-80 sm:w-80" />
      <div className="absolute left-1/2 top-1/3 h-32 w-32 -translate-x-1/2 rounded-full bg-[hsl(45_90%_70%/0.08)] blur-3xl sm:h-48 sm:w-48" />
    </div>
  );
}
