"use client";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <h1>Next.js</h1>
      <Image
        src="/next.svg"
        alt="logo"
        width={200}
        height={200}
      />
    </>
  );
}