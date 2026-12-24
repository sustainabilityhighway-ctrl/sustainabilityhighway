import Link from 'next/link';
import { notFound } from 'next/navigation';
import { supabase } from '../../../services/supabaseClient'; // Adjusted path: app/blog/[slug]/ -> ../../../
import { STATIC_BLOGS } from '../../../staticBlogs';
import { Metadata } from 'next';
import { ARTICLES_UPDATED, ARTICLE_SOURCES, isLeedV4Article } from '../../../content/articleReferences';
import { getArticleAuthor } from '../../../lib/authors';
import { SITE } from '../../../lib/site';

// In Next.js 15, params is a Promise. We'll type it defensively or assume async.
type Props = {
    params: Promise<{ slug: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export async function generateStaticParams() {
    return STATIC_BLOGS.map((blog) => ({
        slug: blog.slug,
    }));
}

async function getBlog(slug: string) {
    // 1. Try fetching from the NestJS Backend API (Local SQLite)
    try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === 'development' ? 'http://localhost:3001/api/v1' : '');

        if (!apiUrl) throw new Error('API URL not configured');

        // Use the specific by-slug endpoint for better reliability and performance
        let res = await fetch(`${apiUrl}/blogs/slug/${slug}`, {
            // Ensure fresh data on preview or post-publish visits
            next: { revalidate: 60 }
        });

        // Fallback to ID-based fetch if slug fails and the slug looks like an ID
        if (!res.ok && /^\d+$/.test(slug)) {
            res = await fetch(`${apiUrl}/blogs/${slug}`, {
                next: { revalidate: 60 }
            });
        }

        if (res.ok) {
            return await res.json();
        }
    } catch (e) {
        // Silent fallback
    }

    // 2. Fallback to Supabase
    try {
        let query = supabase.from('Blog').select('*');

        // If slug is numeric, check both slug and id. Otherwise, only check slug.
        // This prevents Postgres errors when comparing a string slug with an integer ID column.
        if (/^\d+$/.test(slug)) {
            query = query.or(`slug.eq.${slug},id.eq.${slug}`);
        } else {
            query = query.eq('slug', slug);
        }

        const { data, error } = await query.single();

        if (error) {
            console.error('Supabase fetch error:', error);
        }

        if (data) return data;
    } catch (e) {
        console.error('Supabase exception:', e);
    }

    // 3. Fallback to static content
    return STATIC_BLOGS.find(b => b.slug === slug || b.id.toString() === slug);
}

export async function generateMetadata(
    props: Props,
): Promise<Metadata> {
    const params = await props.params;
    const blog = await getBlog(params.slug);

    if (!blog) return { title: 'Article Not Found' };

    return {
        title: blog.meta_title || blog.title,
        description: blog.meta_description,
        alternates: { canonical: `/blogs/${blog.slug}` },
        openGraph: {
            title: blog.meta_title || blog.title,
            description: blog.meta_description,
            images: blog.image_url ? [blog.image_url] : [],
            url: `https://sustainabilityhighway.com/blogs/${blog.slug}`,
            type: 'article',
        },
        // Schema logic could be added here or via script in body
    }
}

const formatDate = (value: string) =>
    new Date(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const ARTICLE_TYPES = ['Article', 'TechArticle', 'BlogPosting', 'NewsArticle'];

/** Keeps the article's stored structured data, with an accurate author and modified date. */
function withArticleFacts(node: any, facts: Record<string, unknown>): any {
    if (Array.isArray(node)) return node.map((item) => withArticleFacts(item, facts));
    if (!node || typeof node !== 'object') return node;
    if (Array.isArray(node['@graph'])) return { ...node, '@graph': withArticleFacts(node['@graph'], facts) };
    return ARTICLE_TYPES.includes(node['@type']) ? { ...node, ...facts } : node;
}

export default async function BlogPage(props: Props) {
    const params = await props.params;
    const blog = await getBlog(params.slug);

    if (!blog) {
        notFound();
    }

    // Ensure faq_data is an array (backend returns stringified JSON)
    if (typeof blog.faq_data === 'string') {
        try {
            blog.faq_data = JSON.parse(blog.faq_data);
        } catch (e) {
            blog.faq_data = [];
        }
    }

    const sources = ARTICLE_SOURCES[blog.slug] || [];
    const updated = sources.length > 0 ? ARTICLES_UPDATED : blog.created_at;
    const author = getArticleAuthor(blog.slug);
    const authorHref = `/authors#${author ? author.slug : 'sustainability-highway'}`;
    const schema = withArticleFacts(blog.schema_data, {
        author: { '@type': author ? 'Person' : 'Organization', name: author ? author.name : SITE.name, url: `${SITE.url}${authorHref}` },
        dateModified: new Date(updated).toISOString(),
    });
    // The page title is the only H1, so headings inside the article start at H2.
    const content = (blog.content || '').replace(/<(\/?)h1\b/g, '<$1h2');

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#041612] to-[#0B2B24]">
            {/* Hero Section */}
            {blog.image_url && (
                <div className="h-60 md:h-96 relative overflow-hidden">
                    <img
                        src={blog.image_url}
                        alt={blog.title}
                        className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#041612] to-transparent"></div>
                </div>
            )}

            {/* Content */}
            <div className="max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-12 relative z-10 -mt-20">
                <Link
                    href="/insights"
                    className="inline-flex items-center text-[#4CAF50] hover:text-[#45a049] mb-5 md:mb-8 font-bold uppercase tracking-widest text-xs md:text-sm bg-black/50 px-4 py-2 rounded-full backdrop-blur-md"
                >
                    ← Back to Insights
                </Link>

                <article className="md:bg-[#041612]/80 md:backdrop-blur-md md:border border-white/10 md:p-10 rounded-2xl md:shadow-2xl">
                    <h1 className="text-[1.75rem] md:text-5xl font-black text-white mb-4 md:mb-6 leading-tight font-heading">
                        {blog.title}
                    </h1>

                    <p className="text-sm text-white/60 mb-8">
                        By <Link href={authorHref} className="text-[#4CAF50] underline">{author ? author.name : SITE.name}</Link>
                        {' · '}Published {formatDate(blog.created_at)}
                        {' · '}Updated {formatDate(updated)}
                    </p>

                    {isLeedV4Article(blog.slug) && (
                        <p className="text-sm text-white/80 border-l-4 border-[#C5A059] bg-white/5 p-4 mb-8">
                            <strong>Version note:</strong> unless stated otherwise, credit names, points and thresholds here refer to LEED v4 BD+C. LEED v5 is also open for registration and differs, so check the version your project is registered under.
                        </p>
                    )}

                    <div
                        className="article-body prose prose-invert prose-lg max-w-none
                               prose-headings:text-white prose-headings:font-heading
                               prose-p:text-white/80 prose-p:leading-relaxed
                               prose-a:text-[#4CAF50] prose-a:no-underline hover:prose-a:underline
                               prose-strong:text-[#C5A059] prose-strong:font-bold
                               prose-ul:text-white/80 prose-li:marker:text-[#4CAF50]
                               prose-img:rounded-xl prose-img:border prose-img:border-white/10"
                        dangerouslySetInnerHTML={{ __html: content }}
                    />

                    {/* FAQ Section */}
                    {blog.faq_data && blog.faq_data.length > 0 && (
                        <div className="mt-10 md:mt-16 border-t border-white/10 pt-8 md:pt-12">
                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-5 md:mb-8 font-heading">Frequently Asked Questions</h2>
                            <div className="space-y-4 md:space-y-6">
                                {blog.faq_data.map((faq: any, index: number) => (
                                    <div key={index} className="bg-white/5 border border-white/10 rounded-lg p-4 md:p-6">
                                        <h3 className="text-lg font-bold text-[#4CAF50] mb-2">
                                            {faq.question}
                                        </h3>
                                        <p className="text-white/80">
                                            {faq.answer}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    {sources.length > 0 && (
                        <section className="mt-10 md:mt-16 border-t border-white/10 pt-8 md:pt-10">
                            <h2 className="text-2xl font-bold text-white mb-4 font-heading">Sources and further reading</h2>
                            <ul className="list-disc pl-6 space-y-2 text-white/80">
                                {sources.map((source) => (
                                    <li key={source.url}>
                                        <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-[#4CAF50] underline">{source.title}</a>
                                    </li>
                                ))}
                            </ul>
                            <p className="text-sm text-white/60 mt-6">
                                Found an error? <Link href="/contact" className="underline">Tell us</Link>. See our <Link href="/editorial-standards" className="underline">editorial standards</Link>.
                            </p>
                        </section>
                    )}
                </article>
            </div>

            {/* Schema markup */}
            {schema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
                />
            )}
        </div>
    );
}
