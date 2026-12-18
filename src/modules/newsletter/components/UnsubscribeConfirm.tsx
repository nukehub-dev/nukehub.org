import * as React from "react";

import { Button } from "@components/ui/Button";

type Status = "confirm" | "working" | "done" | "error";

function decodeEmailFromToken(token: string): string | null {
  const [payload] = token.split(".");
  if (!payload) return null;
  try {
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    return atob(base64);
  } catch {
    return null;
  }
}

function readTokenFromUrl(): string | null {
  return new URLSearchParams(window.location.search).get("token");
}

export function UnsubscribeConfirm() {
  // Read once on mount; this island is client-only (`client:only="react"`),
  // so `window` is always available during render.
  const [token] = React.useState<string | null>(readTokenFromUrl);
  const [status, setStatus] = React.useState<Status>("confirm");
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  if (token === null)
    return (
      <>
        <h1 className="section-title">Incomplete link</h1>
        <p className="page-lead mt-5">
          Open the unsubscribe link in a recent NukeHub email, or use the
          unsubscribe option in the website footer.
        </p>
        <a className="page-action mt-8" href="/">
          Return home
        </a>
      </>
    );
  const email = decodeEmailFromToken(token);

  const handleConfirm = async () => {
    setStatus("working");
    setErrorMessage(null);
    try {
      const base = (import.meta.env.PUBLIC_API_URL || "/api").replace(
        /\/$/,
        "",
      );
      const response = await fetch(`${base}/newsletter/unsubscribe/confirm`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(
          typeof data.message === "string"
            ? data.message
            : `Unsubscribe failed (${response.status})`,
        );
      }
      setStatus("done");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : String(err));
      setStatus("error");
    }
  };

  if (status === "done")
    return (
      <div role="status">
        <h1 className="section-title">You’re unsubscribed</h1>
        <p className="page-lead mt-5">
          {email
            ? `We’ve removed ${email} from the newsletter list.`
            : "You’ll no longer receive the NukeHub newsletter."}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="page-primary" href="/">
            Return home
          </a>
          <a href="https://blog.nukehub.org" className="page-action">
            Visit the blog ↗
          </a>
        </div>
      </div>
    );
  return (
    <>
      <h1 className="section-title">Unsubscribe from the newsletter?</h1>
      <p className="page-lead mt-5">
        {email
          ? `We’ll stop sending newsletter emails to ${email}.`
          : "We’ll stop sending you newsletter emails."}
      </p>
      {status === "error" && errorMessage && (
        <p role="alert" className="mt-4 text-destructive">
          {errorMessage}
        </p>
      )}
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button onClick={handleConfirm} loading={status === "working"}>
          Confirm unsubscribe
        </Button>
        <a className="page-action" href="/">
          Keep my subscription
        </a>
      </div>
    </>
  );
}
