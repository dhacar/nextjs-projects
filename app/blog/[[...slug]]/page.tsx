type Props = {
  params: Promise<{
    slug?: string[];
  }>;
};

export default async function BlogPage({ params }: Props) {
  const { slug } = await params;

  const path = slug?.join("/") || "";

  return (
    <div>
      <h1>You visited: /{path}</h1>
    </div>
  );
}