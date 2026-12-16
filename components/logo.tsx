import Image from "next/image";

export function Logo() {
  return (
    <span className="brand">
      <Image src="/icon.png" alt="" width={30} height={30} />
      ClipBoardSync
    </span>
  );
}
