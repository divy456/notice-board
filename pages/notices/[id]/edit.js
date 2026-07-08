import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import NoticeForm from "../../../components/NoticeForm";

export default function EditNotice() {
  const router = useRouter();
  const { id } = router.query;
  const [notice, setNotice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    async function loadNotice() {
      setLoading(true);
      const response = await fetch(`/api/notices/${id}`);
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data.error || "Notice not found.");
      } else {
        setNotice(data.notice);
      }
      setLoading(false);
    }

    loadNotice();
  }, [id]);

  async function updateNotice(values) {
    setSubmitting(true);
    const response = await fetch(`/api/notices/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values)
    });
    const data = await response.json().catch(() => ({}));
    setSubmitting(false);

    if (!response.ok) return data;
    router.push("/");
    return {};
  }

  return (
    <>
      <Head>
        <title>Edit Notice</title>
      </Head>
      <main className="page-shell narrow">
        <div className="page-heading">
          <Link href="/">Back to notices</Link>
          <h1>Edit Notice</h1>
        </div>

        {loading ? <section className="empty-state">Loading notice...</section> : null}
        {!loading && error ? <section className="empty-state">{error}</section> : null}
        {!loading && notice ? (
          <NoticeForm notice={notice} onSubmit={updateNotice} submitting={submitting} />
        ) : null}
      </main>
    </>
  );
}
