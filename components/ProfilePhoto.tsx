import { existsSync } from "fs";
import { join } from "path";

const CANDIDATES = ["profile.jpg", "profile.jpeg", "profile.png", "profile.webp"];

export default function ProfilePhoto() {
  const file = CANDIDATES.find((name) =>
    existsSync(join(process.cwd(), "public", name)),
  );

  if (!file) {
    return (
      <div className="flex h-44 w-44 shrink-0 items-center justify-center rounded-full border border-border bg-bg-elev text-4xl font-bold text-text-dimmer sm:h-55 sm:w-55">
        WG
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/${file}`}
      alt=""
      className="h-44 w-44 shrink-0 rounded-full border border-border object-cover sm:h-55 sm:w-55"
    />
  );
}
