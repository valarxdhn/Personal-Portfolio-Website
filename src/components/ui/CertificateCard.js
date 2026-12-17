"use client";

import { useRef, useState } from "react";
import Image from "next/image";

/** @param {{ certificate: import("@/data/certificates").Certificate }} props */
export default function CertificateCard({ certificate }) {
  const [opened, setOpened] = useState(false);
  const [preview, setPreview] = useState("loading");
  const dialog = useRef(null);
  const trigger = useRef(null);
  const { title, issuer, issueDate, credentialId, previewUrl, fileUrl, verificationUrl } = certificate;

  return (
    <article className="credential">
      <h4>{title}</h4>
      <p>{issuer} · {issueDate}</p>
      {credentialId && <p>Credential ID · {credentialId}</p>}
      <div className="record-links">
        <button type="button" ref={trigger} aria-haspopup="dialog"
          aria-label={`Preview certificate for ${title}`}
          onClick={() => { setOpened(true); dialog.current.showModal(); }}>Preview</button>
        <a href={fileUrl} aria-label={`Download PDF for ${title}`} download>Download PDF</a>
        {verificationUrl && <a href={verificationUrl} aria-label={`Verification portal for ${title}`}>Verification portal</a>}
      </div>
      <dialog ref={dialog} aria-label={`Enlarged certificate: ${title}`}
        onClose={() => trigger.current?.focus({ preventScroll: true })}
        onClick={event => {
          if (event.target === dialog.current) dialog.current.close();
        }}>
        <div>
          <div className="dialog-heading">
            <strong>{title}</strong>
            <button type="button" className="btn btn-secondary"
              onClick={() => dialog.current.close()}>Close</button>
          </div>
          <div className="certificate-preview" data-preview={preview}>
            {preview !== "ready" && (
              <p role="status">{preview === "error"
                ? "Preview unavailable. You can still open the PDF below."
                : "Loading certificate…"}</p>
            )}
            {opened && <Image src={previewUrl} width={1080} height={800}
              sizes="(max-width: 66rem) calc(94vw - 2rem - 2px), calc(60rem - 2px)"
              alt={`${title} from ${issuer}`}
              onLoad={() => setPreview("ready")} onError={() => setPreview("error")} />}
          </div>
          {issuer === "Infosys Springboard" && <p>Scan the QR code on the certificate at the verification portal.</p>}
          <a href={fileUrl}>Open certificate (PDF)</a>
        </div>
      </dialog>
    </article>
  );
}
