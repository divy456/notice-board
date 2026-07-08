import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import NoticeForm from "../../components/NoticeForm";

export default function NewNotice() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  async function createNotice(values) {
    setSubmitting(true);
    const response = await fetch("/api/notices", {
      method: "POST",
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
        <title>Add Notice</title>
      </Head>
      <main className="page-shell narrow">
        <div className="page-heading">
          <Link href="/">Back to notices</Link>
          <h1>Add Notice</h1>
        </div>
        <NoticeForm onSubmit={createNotice} submitting={submitting} />
      </main>
    </>
  );
}
