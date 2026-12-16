"use client";

import Image from "next/image";
import { ArrowDown, ArrowsLeftRight, ArrowRight, Copy, Desktop, DeviceMobile, FileText, ImageSquare, TextT } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useRef, useState, type FormEvent } from "react";

const sample = "Meet at the north entrance at 9:15.";
const modes = [
  { id: "text", label: "Text", icon: TextT },
  { id: "image", label: "Image", icon: ImageSquare },
  { id: "file", label: "File", icon: FileText },
] as const;
type Mode = typeof modes[number]["id"];
type Transfer = { mode: Mode; text: string };

function Attachment({ mode }: { mode: Exclude<Mode, "text"> }) {
  return mode === "image" ? (
    <div className="demo-attachment">
      <Image src="/product/trail-map.webp" alt="Sample map of the North Ridge walking route" width={640} height={380} sizes="200px" />
      <span>trail-map.webp</span>
    </div>
  ) : (
    <div className="demo-file">
      <FileText size={26} aria-hidden="true" />
      <span><strong>weekend-photos.zip</strong><small>12 MB · Sample file</small></span>
    </div>
  );
}

export function TransferDemo() {
  const [mode, setMode] = useState<Mode>("text");
  const [text, setText] = useState(sample);
  const [reverse, setReverse] = useState(false);
  const [received, setReceived] = useState<Transfer | null>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const transferId = useRef(0);
  const source = reverse ? "Phone browser" : "Windows PC";
  const destination = reverse ? "Windows PC" : "Phone browser";
  const SourceIcon = reverse ? DeviceMobile : Desktop;
  const DestinationIcon = reverse ? Desktop : DeviceMobile;
  const busy = progress !== null;

  useEffect(() => () => {
    if (timer.current !== null) clearInterval(timer.current);
  }, []);

  function clearTransfer() {
    transferId.current += 1;
    if (timer.current !== null) {
      clearInterval(timer.current);
      timer.current = null;
    }
    setProgress(null);
    setReceived(null);
    setMessage("");
  }

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || (mode === "text" && !text.trim())) return;
    clearTransfer();
    const item = { mode, text };
    const receive = () => {
      setReceived(item);
      setMessage(`Received on ${reverse ? "Windows" : "the phone"}.`);
    };
    if (mode !== "file") {
      receive();
      return;
    }

    setProgress(0);
    setMessage("Sending sample file.");
    const start = performance.now();
    timer.current = setInterval(() => {
      const percent = Math.min(100, Math.floor((performance.now() - start) / 22));
      if (percent < 100) {
        setProgress(percent);
        return;
      }
      if (timer.current !== null) clearInterval(timer.current);
      timer.current = null;
      setProgress(null);
      receive();
    }, 120);
  }

  async function copyText() {
    if (!received) return;
    const id = transferId.current;
    try {
      await navigator.clipboard.writeText(received.text);
      if (id === transferId.current) setMessage("Copied to your clipboard.");
    } catch {
      if (id === transferId.current) setMessage("Clipboard access is unavailable. You can select and copy the text.");
    }
  }

  return (
    <section className="section demo" id="demo" aria-labelledby="demo-title">
      <div className="section-intro">
        <h2 id="demo-title">Try a transfer.</h2>
        <p>This simulation runs in your browser. It connects to no devices and keeps anything you type on this page.</p>
      </div>
      <div className="demo-console">
        <div className="demo-toolbar">
          <div className="demo-modes" role="group" aria-label="Sample type">
            {modes.map(({ id, label, icon: Icon }) => (
              <button key={id} type="button" aria-pressed={mode === id} onClick={() => {
                if (mode === id) return;
                clearTransfer();
                setMode(id);
              }}>
                <Icon size={17} aria-hidden="true" /> {label}
              </button>
            ))}
          </div>
          <div className="demo-tools">
            <button type="button" className="demo-tool" onClick={() => {
              clearTransfer();
              setReverse(!reverse);
            }}><ArrowsLeftRight size={17} aria-hidden="true" /> Swap direction</button>
            <button type="button" className="demo-tool" onClick={() => {
              clearTransfer();
              setText(sample);
              setMode("text");
              setReverse(false);
              setMessage("Demo reset.");
            }}>Reset</button>
          </div>
        </div>
        <div className="demo-flow" data-transfer={busy ? "sending" : received ? "received" : undefined}>
          <form id="demo-send" className="demo-endpoint" onSubmit={send}>
            <div className="demo-endpoint-head">
              <SourceIcon size={20} aria-hidden="true" /> <strong>{source}</strong><span>Sender</span>
            </div>
            <div className="demo-endpoint-body">
              {mode === "text" ? (
                <>
                  <label htmlFor="demo-text">Text to share</label>
                  <textarea id="demo-text" value={text} onChange={(event) => setText(event.target.value)}
                    rows={3} maxLength={600} />
                  <button type="button" className="text-link example-link" onClick={() => setText(sample)}>
                    Use sample text
                  </button>
                </>
              ) : <Attachment mode={mode} />}
            </div>
          </form>
          <div className="demo-send-control">
            <button type="submit" form="demo-send" className="button button-primary"
              disabled={busy || (mode === "text" && !text.trim())}>
              <ArrowRight size={19} className="send-arrow-wide" aria-hidden="true" />
              <ArrowDown size={19} className="send-arrow-narrow" aria-hidden="true" />
              {busy ? "Sending…" : "Send"}
            </button>
          </div>
          <div className="demo-endpoint">
            <div className="demo-endpoint-head">
              <DestinationIcon size={20} aria-hidden="true" /> <strong>{destination}</strong><span>Receiver</span>
            </div>
            <div className="demo-endpoint-body">
              {progress !== null && (
                <div className="demo-progress">
                  <label htmlFor="demo-progress">Transferring weekend-photos.zip <span>{progress}%</span></label>
                  <progress id="demo-progress" max={100} value={progress} />
                  <button type="button" className="text-link" onClick={() => {
                    clearTransfer();
                    setMessage("Transfer cancelled.");
                  }}>Cancel transfer</button>
                </div>
              )}
              {!busy && !received && <p className="demo-empty">Shared items will appear here.</p>}
              {received?.mode === "text" && (
                <div className="demo-result">
                  <p>{received.text}</p>
                  <button type="button" className="button button-outline" onClick={copyText}>
                    <Copy size={16} aria-hidden="true" /> Copy text
                  </button>
                </div>
              )}
              {received && received.mode !== "text" && <Attachment mode={received.mode} />}
            </div>
          </div>
        </div>
        <p className="demo-status" role="status">{message}</p>
      </div>
    </section>
  );
}
