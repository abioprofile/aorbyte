import {
  Check,
  Fingerprint,
  GraduationCap,
  LayoutGrid,
  Link2,
  LockKeyhole,
  Nfc,
  Radio,
  ScanLine,
  ShieldCheck,
  UserRound,
  WalletCards,
} from "lucide-react";
import { BrandMark, NfcCard } from "./brand";
import type { ProductId } from "@/data/site";

export function ProductVisual({ id }: { id: ProductId }) {
  if (id === "abiosite")
    return (
      <div className="product-visual visual-identity" aria-hidden="true">
        <div className="identity-window">
          <div className="window-top">
            <BrandMark />
            <span>abiosite</span>
            <LayoutGrid size={13} />
          </div>
          <div className="identity-content">
            <div className="identity-sidebar">
              <span className="selected">
                <Fingerprint />
              </span>
              <span>
                <Link2 />
              </span>
              <span>
                <UserRound />
              </span>
            </div>
            <div className="profile-mini">
              <div className="profile-art">
                <UserRound size={28} strokeWidth={1.2} />
              </div>
              <strong>Your digital identity</strong>
              <span>Everything that makes you, you.</span>
              <div className="mini-verified">
                <ShieldCheck size={12} /> Connected profile
              </div>
              <div className="skeleton-line" />
              <div className="skeleton-line short" />
            </div>
          </div>
        </div>
        <div className="profile-chip">
          <Nfc size={16} /> One tap. New possibilities.
        </div>
      </div>
    );
  if (id === "astore")
    return (
      <div className="product-visual visual-hardware" aria-hidden="true">
        <div className="hardware-base" />
        <NfcCard className="store-card" />
        <div className="keychain">
          <div className="keychain-loop" />
          <div className="keychain-tag">
            <BrandMark />
            <Nfc size={22} />
          </div>
        </div>
      </div>
    );
  return (
    <div className="product-visual visual-education" aria-hidden="true">
      <div className="school-grid" />
      <div className="attendance-window">
        <div className="window-top">
          <BrandMark />
          <span>aedu</span>
          <GraduationCap size={18} />
        </div>
        <div className="school-time">A better start to the day.</div>
        <div className="attendance-tick">
          <Check size={30} strokeWidth={1.3} />
        </div>
        <strong>Attendance recorded</strong>
        <span>One tap. Ready to learn.</span>
        <div className="attendance-row">
          <span>Student card</span>
          <span>
            <Nfc size={14} /> Connected
          </span>
        </div>
      </div>
      <div className="school-stack">
        <div />
        <div />
        <div />
      </div>
    </div>
  );
}

export function SolutionVisual({ type }: { type: string }) {
  return (
    <div
      className={`solution-visual solution-${type}`}
      aria-label="Illustrative interface concept"
    >
      <div className="solution-pattern" />
      {type === "creators" && (
        <>
          <div className="creator-profile">
            <div className="creator-cover">
              <BrandMark />
              <span>ABIOSITE</span>
            </div>
            <div className="creator-avatar">
              <UserRound size={36} strokeWidth={1.1} />
            </div>
            <h4>Your name. Your world.</h4>
            <p>Creator. Builder. Original.</p>
            <div className="creator-link">
              <LayoutGrid size={16} /> My portfolio
            </div>
            <div className="creator-link">
              <Link2 size={16} /> Let’s connect
            </div>
            <span className="profile-url">YOUR DIGITAL HOME</span>
          </div>
          <div className="solution-floating-card">
            <NfcCard />
          </div>
        </>
      )}
      {type === "businesses" && (
        <div className="business-concept">
          <div className="concept-heading">
            <BrandMark />
            <span>Team identity</span>
            <ShieldCheck size={22} />
          </div>
          <div className="staff-card">
            <div className="staff-avatar">
              <UserRound size={40} />
            </div>
            <div>
              <span>STAFF IDENTITY</span>
              <strong>
                Your people.
                <br />
                One platform.
              </strong>
            </div>
            <Nfc size={26} />
          </div>
          <div className="business-features">
            <span>
              <Fingerprint />
              Identity
            </span>
            <span>
              <Radio />
              Attendance
            </span>
            <span>
              <LockKeyhole />
              Access
            </span>
          </div>
          <p>Enterprise platform in development</p>
        </div>
      )}
      {type === "schools" && (
        <div className="school-concept">
          <div className="concept-heading">
            <BrandMark />
            <span>aedu / school day</span>
            <GraduationCap />
          </div>
          <h4>
            Learning starts
            <br />
            with showing up.
          </h4>
          {[
            "Tap student card",
            "Record attendance",
            "Keep parents informed",
          ].map((item) => (
            <div className="school-step" key={item}>
              <Check size={20} />
              <span>{item}</span>
            </div>
          ))}
          <div className="school-concept-bottom">
            <Nfc />
            <span>A more connected school.</span>
          </div>
        </div>
      )}
      {type === "properties" && (
        <div className="property-concept">
          <div className="concept-heading">
            <BrandMark />
            <span>SEKURED / ACCESS</span>
          </div>
          <div className="door-outline">
            <div className="door-lock">
              <LockKeyhole size={23} />
              <div />
              <Nfc size={17} />
            </div>
          </div>
          <div className="access-badge">
            <ShieldCheck size={20} />
            <div>
              <strong>A smarter welcome</strong>
              <span>Connected property access</span>
            </div>
          </div>
        </div>
      )}
      <span className="visual-note">INTERFACE CONCEPT</span>
    </div>
  );
}
