export default async function PostPage({ params }) {
    const { id } = await params;
    return <h1>게시글 ID: {id}</h1>;
  }