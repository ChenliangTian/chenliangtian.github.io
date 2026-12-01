import Image from "next/image";

const sizes = {
  box: [725, 692],
  desk: [1150, 852],
  detective: [960, 841],
  judge: [982, 955],
  routing: [178, 143],
  scientist: [1155, 843],
  teaching: [178, 143],
} as const;

export function InkArt({
  name,
  alt = "",
}: {
  name: keyof typeof sizes;
  alt?: string;
}) {
  const [width, height] = sizes[name];
  return (
    <Image
      src={`/assets/illustrations/${name}.svg`}
      className={`art art-${name}`}
      alt={alt}
      width={width}
      height={height}
      unoptimized
    />
  );
}
