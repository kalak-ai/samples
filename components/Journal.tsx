import { getStories } from '../lib/content';
import styles from './Journal.module.css';

// Stories from the content system. One of them has no summary.
export default async function Journal() {
  const stories = await getStories();
  return (
    <section className={styles.journal} aria-labelledby="journal-heading">
      <h2 id="journal-heading">From our journal</h2>
      {stories === null ? (
        <p className={styles.missing}>The journal is not available right now.</p>
      ) : (
        <ul className={styles.list}>
          {stories.map((story) => (
            <li key={story.id} data-testid="story">
              <h3>{story.title}</h3>
              <p className={story.summary ? undefined : styles.missing}>{story.summary ?? 'No summary yet.'}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
