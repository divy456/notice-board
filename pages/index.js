import Head from "next/head";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

function formatDate(date) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(date));
}

export default function Home() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const loadNotices = useCallback(async () => {
    setLoading(true);
    const response = await fetch("/api/notices");
    const data = await response.json();
    setNotices(data.notices || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadNotices();
  }, [loadNotices]);

  async function deleteNotice(notice) {
    const confirmed = window.confirm(`Delete "${notice.title}"? This cannot be undone.`);
    if (!confirmed) return;

    const response = await fetch(`/api/notices/${notice.id}`, { method: "DELETE" });
    if (response.ok) {
      setMessage("Notice deleted.");
      await loadNotices();
      return;
    }

    const data = await response.json().catch(() => ({}));
    setMessage(data.error || "Could not delete the notice.");
  }

  return (
    <>
      <Head>
        <title>Notice Board</title>
        <meta name="description" content="A CRUD notice board built with Next.js Pages Router and Prisma." />
      </Head>

      <main className="page-shell">
        <header className="topbar">
          <div>
            <p className="eyebrow">Campus Updates</p>
            <h1>Notice Board</h1>
          </div>
          <Link className="primary-button" href="/notices/new">
            Add Notice
          </Link>
        </header>

        {message ? <p className="status-message">{message}</p> : null}

        {loading ? (
          <section className="empty-state">Loading notices...</section>
        ) : notices.length === 0 ? (
          <section className="empty-state">
            <h2>No notices yet</h2>
            <p>Create the first notice to publish it here.</p>
            <Link className="primary-button" href="/notices/new">
              Add Notice
            </Link>
          </section>
        ) : (
          <section className="notice-grid" aria-label="All notices">
            {notices.map((notice) => (
              <article className="notice-card" key={notice.id}>
                {notice.image ? (
                  <img className="notice-image" src={notice.image} alt="" />
                ) : (
                  <div className="notice-image placeholder" aria-hidden="true">
                    {notice.category}
                  </div>
                )}
                <div className="notice-content">
                  <div className="card-meta">
                    <span className="category">{notice.category}</span>
                    {notice.priority === "Urgent" ? <span className="urgent-badge">Urgent</span> : null}
                  </div>
                  <h2>{notice.title}</h2>
                  <p>{notice.body}</p>
                  <time dateTime={notice.publishDate}>{formatDate(notice.publishDate)}</time>
                  <div className="card-actions">
                    <Link className="secondary-button" href={`/notices/${notice.id}/edit`}>
                      Edit
                    </Link>
                    <button className="danger-button" type="button" onClick={() => deleteNotice(notice)}>
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>
    </>
  );
}
