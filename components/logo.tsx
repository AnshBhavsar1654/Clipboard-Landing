import Image from "next/image";

export function Logo() {
  return (
    <span className="brand">
      <Image src="/brand.svg" alt="" width={30} height={30} />
      ClipBoardSync
    </span>
  );
}
