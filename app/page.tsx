"use client";

import { useEffect, useState } from "react";

const GOOGLE_URL = "https://www.google.com/search?q=Qwen+chat";
const QWEN_CHAT_URL = "https://qianwen.aliyun.com/";

export default function HomePage() {
  const [status, setStatus] = useState<string>("Preparing to launch…");

  useEffect(() => {
    const launch = async () => {
      try {
        setStatus("Opening Google search for Qwen Chat…");
        window.open(GOOGLE_URL, "_blank", "noopener");

        await new Promise((resolve) => setTimeout(resolve, 800));

        setStatus("Opening Qwen Chat…");
        window.open(QWEN_CHAT_URL, "_blank", "noopener");

        setStatus("Launch commands sent. Check your new tabs.");
      } catch (error) {
        console.error(error);
        setStatus("Failed to open tabs. Please allow pop-ups and retry.");
      }
    };

    launch();
  }, []);

  const handleRetry = () => {
    setStatus("Retrying launch sequence…");
    window.open(GOOGLE_URL, "_blank", "noopener");
    window.open(QWEN_CHAT_URL, "_blank", "noopener");
    setStatus("Launch commands re-sent. Check your new tabs.");
  };

  return (
    <main className="page">
      <div className="card">
        <h1>Launching Qwen Chat</h1>
        <p>{status}</p>
        <button type="button" onClick={handleRetry}>
          Retry launch
        </button>
      </div>
    </main>
  );
}
