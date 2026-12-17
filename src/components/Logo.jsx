
import Image from "next/image";

export default function Logo({ className = "" }) {
  return (
    <div className={`oktacon-logo ${className}`}>
      <Image
        src="/oktacon-logo.png"
        alt="Oktacon"
        width={200}
        height={67}
        priority
        className="oktacon-logo-image"
      />
    </div>
  );
}
