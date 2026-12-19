import React, { useEffect } from 'react';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { blogs, mediumProfile } from '../data/blogs';
import './Blog.css';

const formatDate = (iso) =>
    new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

const Blog = () => {
    useEffect(() => {
        document.title = 'Blog — Mohammed Diab, PhD';
        window.scrollTo(0, 0);
    }, []);

    const posts = [...blogs].sort((a, b) => new Date(b.date) - new Date(a.date));

    return (
        <main className="blog-container">
            <header className="blog-header">
                <h1>Blog<span className="dot">.</span></h1>
                <p className="blog-subtitle">
                    Writing on robotics, embodied AI and neuro-symbolic reasoning.
                </p>
            </header>

            {posts.length === 0 ? (
                <p className="blog-empty">Posts are on their way.</p>
            ) : (
                <ul className="blog-list">
                    {posts.map((post) => (
                        <li key={post.url}>
                            <a className="blog-post" href={post.url} target="_blank" rel="noopener noreferrer">
                                <div className="blog-post-meta">
                                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                                    {post.readTime && <span>{post.readTime}</span>}
                                    {post.source && <span className="blog-source">{post.source}</span>}
                                </div>
                                <h2 className="blog-post-title">
                                    {post.title} <FaExternalLinkAlt />
                                </h2>
                                {post.summary && <p className="blog-post-summary">{post.summary}</p>}
                                {post.tags?.length > 0 && (
                                    <div className="blog-tags">
                                        {post.tags.map((tag) => (
                                            <span key={tag} className="blog-tag">{tag}</span>
                                        ))}
                                    </div>
                                )}
                            </a>
                        </li>
                    ))}
                </ul>
            )}

            <a className="blog-more" href={mediumProfile} target="_blank" rel="noopener noreferrer">
                Follow on Medium <FaExternalLinkAlt />
            </a>
        </main>
    );
};

export default Blog;
