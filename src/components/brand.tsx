import Image from "next/image";
import { Nfc } from "lucide-react";

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <Image
      aria-hidden="true"
      alt=""
      className={`brand-mark ${className}`}
      src="/A.Bio.png"
      width={26}
      height={26}
    />
  );
}

export function Brand({ dark = false }: { dark?: boolean }) {
  return (
    <span className={`brand ${dark ? "brand-dark" : ""}`}>
      <BrandMark />
      <span>
        aorbyte<span className="brand-period">.</span>
      </span>
    </span>
  );
}

export function NfcCard({
  variant = "dark",
  className = "",
}: {
  variant?: "dark" | "lime";
  className?: string;
}) {
  return (
    <div
      className={`nfc-card nfc-card-${variant} ${className}`}
      aria-hidden="true"
    >
      <div className="card-top">
        <span className="apcard-word">apcard</span>
        <Nfc size={29} strokeWidth={1.5} />
      </div>
      <div className="card-chip">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="card-bottom">
        <span>Your world. One tap.</span>
        <BrandMark />
      </div>
    </div>
  );
}
