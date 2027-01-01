import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './index.module.css';

// the newest posts of the blog, read from news/ by docusaurus.config.js
export default function FromTheLab() {
  const { latestPosts } = useDocusaurusContext().siteConfig.customFields;

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div>
          <h2>From the lab</h2>
          <p>What we are working on now. In development, not released yet.</p>
        </div>
        <Link to="/blog">All posts</Link>
      </div>
      <div className={styles.grid}>
        {latestPosts.map((post) => (
          <Link key={post.to} to={post.to} className={styles.post}>
            <img src={post.image} alt="" loading="lazy" />
            <h3>{post.title}</h3>
            <p>{post.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
