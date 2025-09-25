type Props = { params: { id: string } };

export default function BlogPostPage({ params }: Props) {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-sm text-gray-500">Blog • Post {params.id}</div>
      <h1 className="text-3xl font-semibold mt-2">How to craft the perfect resume</h1>
      <div className="prose max-w-none mt-6">
        <p>Write a compelling summary, quantify achievements, and tailor to the job.</p>
        <p>This is a placeholder blog post. Content will be fetched from the backend API.</p>
      </div>
    </div>
  );
}

