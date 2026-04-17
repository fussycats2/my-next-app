"use client";
import Image from "next/image";
import Counter from "@/components/Counter";
import useFetch from "@/hooks/useFetch";

export default function Home() {
  const { data, loading, error} = useFetch(
    "https://jsonplaceholder.typicode.com/posts/1"
  );

  return (
    <>
      <h1>Next.js</h1>
      <Counter/>
      <div>
        {loading && <p>로딩 중...</p>}
        {error && <p>에러 발생!</p>}
        {data && (
          <div>
            <h2>{data.title}</h2>
            <p>{data.body}</p>
          </div>
        )}
      </div>      
      <Image
        src="/next.svg"
        alt="logo"
        width={200}
        height={200}
      />
    </>
  );
}