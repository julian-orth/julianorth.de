import Image from "next/image";

export function GermanFlag({ size = 20 }: { size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        border: "0.5px solid rgba(255, 255, 255, 0.125)",
        overflow: "hidden",
        position: "relative",
        cursor: "pointer",
      }}
    >
      <Image
        src="/flags/de.svg"
        alt="German flag"
        fill
        sizes="20px"
        style={{ objectFit: "cover" }}
      />
    </div>
  );
}

export function BritishFlag({ size = 20 }: { size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        border: "0.5px solid rgba(255, 255, 255, 0.125)",
        overflow: "hidden",
        position: "relative",
        cursor: "pointer",
      }}
    >
      <Image
        src="/flags/en.svg"
        alt="British flag"
        fill
        sizes="20px"
        style={{ objectFit: "cover" }}
      />
    </div>
  );
}

export function BavarianFlag({ size = 20 }: { size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        border: "0.5px solid rgba(255, 255, 255, 0.125)",
        overflow: "hidden",
        position: "relative",
        cursor: "pointer",
      }}
    >
      <Image
        src="/flags/by.svg"
        alt="Bavarian flag"
        fill
        sizes="20px"
        style={{ objectFit: "cover" }}
      />
    </div>
  );
}
