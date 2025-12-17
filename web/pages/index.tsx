import { GetStaticProps } from 'next';
import Head from 'next/head';
import { Entry } from '../types/cms';

interface HomeProps {
  posts: Entry[];
  error?: string;
}

export default function Home({ posts, error }: HomeProps) {
  return (
    <>
      <Head>
        <title>Mini-CMS</title>
        <meta name="description" content="Multi-tenant headless CMS" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="min-h-screen p-8 max-w-4xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-bold mb-2">Mini-CMS</h1>
          <p className="text-gray-600">
            Multi-tenant headless CMS built with Next.js, NestJS, and PostgreSQL
          </p>
        </header>

        {error && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8">
            <p className="text-yellow-800">
              <strong>Note:</strong> {error}
            </p>
            <p className="text-yellow-700 text-sm mt-2">
              Make sure the API is running at{' '}
              <code className="bg-yellow-100 px-1 rounded">
                {process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}
              </code>
            </p>
          </div>
        )}

        <section>
          <h2 className="text-2xl font-semibold mb-6">Published Content</h2>
          
          {posts.length === 0 ? (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
              <p className="text-gray-600 mb-4">No published entries yet.</p>
              <p className="text-gray-500 text-sm">
                Create your first entry using the API at{' '}
                <a
                  href={`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}/docs`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  Swagger UI
                </a>
              </p>
            </div>
          ) : (
            <ul className="space-y-6">
              {posts.map((post) => (
                <li
                  key={post.id}
                  className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                      {post.contentType?.name || post.contentType?.apiKey}
                    </span>
                    <span className="text-xs text-gray-500">
                      Rev {post.rev}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">
                    {post.data.title || post.data.name || 'Untitled'}
                  </h3>
                  {post.data.body && (
                    <p className="text-gray-600 line-clamp-3">{post.data.body}</p>
                  )}
                  {post.data.tags && post.data.tags.length > 0 && (
                    <div className="mt-4 flex gap-2">
                      {post.data.tags.map((tag: string, index: number) => (
                        <span
                          key={index}
                          className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>

        <footer className="mt-16 pt-8 border-t border-gray-200 text-center text-gray-500 text-sm">
          <p>
            Built with{' '}
            <a
              href="https://nextjs.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Next.js
            </a>
            {' • '}
            <a
              href="https://nestjs.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              NestJS
            </a>
            {' • '}
            <a
              href="https://www.postgresql.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              PostgreSQL
            </a>
          </p>
        </footer>
      </main>
    </>
  );
}

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
    const res = await fetch(`${apiUrl}/entries?contentTypeKey=blogPost`);
    
    if (!res.ok) {
      // API might not be running or no entries exist
      return {
        props: {
          posts: [],
          error: 'Could not fetch entries from the API.',
        },
        revalidate: 60,
      };
    }

    const posts: Entry[] = await res.json();
    
    return {
      props: {
        posts,
      },
      revalidate: 60, // ISR: revalidate every 60 seconds
    };
  } catch (error) {
    return {
      props: {
        posts: [],
        error: 'API is not reachable. Make sure the backend is running.',
      },
      revalidate: 60,
    };
  }
};
