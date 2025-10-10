import Image from "next/image";

import Link from "next/link";
export default function Home() {
  return (
    <>
      <h1>this is homepage</h1>
      <Link href="/register" className="mr-[100px]">
        register
      </Link>
      <Link href="/login">login</Link>
    </>
  );
}
