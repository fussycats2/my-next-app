export const dynamic = "force-dynamic";

export default function Time() {
    const now = new Date().toLocaleString();
    return <p>현재 서버 시간: {now}</p>;
}