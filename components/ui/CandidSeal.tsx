export const CANDID_PROFILE_URL =
  "https://app.candid.org/profile/8307429/park-city-initiative-corporation-90-0074489";

export default function CandidSeal({ size = 96, className = "" }: { size?: number; className?: string }) {
  return (
    <a
      href={CANDID_PROFILE_URL}
      target="_blank"
      rel="noopener noreferrer"
      title="View our Candid profile"
      className={`inline-block rounded-lg bg-white p-1.5 shadow-sm transition-opacity hover:opacity-90 ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://widgets.candid.org/TransparencySeal/8307429/svg"
        alt="Candid 2026 Silver Seal of Transparency"
        width={size}
        height={size}
        loading="lazy"
      />
    </a>
  );
}
