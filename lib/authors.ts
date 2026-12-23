export interface Credential {
    name: string;
    issuer: string;
    /** Public page where a reader can check the credential. */
    verifyUrl?: string;
}

export interface Author {
    slug: string;
    name: string;
    role: string;
    bio: string;
    credentials: Credential[];
    profileUrl?: string;
}

/**
 * Real, named people only. Add an entry once the person has agreed to be listed
 * and each credential has been checked. Never add invented or composite profiles.
 */
export const AUTHORS: Author[] = [];

/** Article slug -> author slug. Articles not listed carry the organisation byline. */
export const ARTICLE_AUTHORS: Record<string, string> = {};

export function getArticleAuthor(slug: string): Author | undefined {
    return AUTHORS.find((author) => author.slug === ARTICLE_AUTHORS[slug]);
}
