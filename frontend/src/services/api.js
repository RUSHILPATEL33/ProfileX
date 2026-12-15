const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000"
).replace(/\/+$/, "");

export class ApiError extends Error {
  constructor(message, kind, status = null) {
    super(message);
    this.name = "ApiError";
    this.kind = kind;
    this.status = status;
  }
}

async function probeBackend() {
  try {
    await fetch(API_BASE_URL, {
      method: "GET",
      mode: "no-cors",
      cache: "no-store",
    });
    return true;
  } catch {
    return false;
  }
}

async function classifyNetworkError(error, endpoint) {
  const reachable = await probeBackend();
  const kind = reachable ? "cors" : "unavailable";
  const message = reachable
    ? "The frontend origin is blocked by the backend CORS configuration."
    : "The backend is unavailable. Start the backend and verify port 8000.";

  console.error("[ProfileX API]", {
    endpoint,
    kind,
    error: error instanceof Error ? error.message : "Network failure",
  });
  throw new ApiError(message, kind);
}

async function parseResponse(response, endpoint) {
  let data;
  try {
    data = await response.json();
  } catch (error) {
    console.error("[ProfileX API]", {
      endpoint,
      kind: "invalid-response",
      status: response.status,
      error: error instanceof Error ? error.message : "Invalid JSON",
    });
    throw new ApiError(
      "The server returned an invalid response.",
      "invalid-response",
      response.status,
    );
  }
  if (!response.ok) {
    const message =
      typeof data.detail === "string"
        ? data.detail
        : data.detail?.[0]?.msg || "The request failed.";
    console.error("[ProfileX API]", {
      endpoint,
      kind: "http",
      status: response.status,
    });
    throw new ApiError(message, "http", response.status);
  }
  return data;
}

async function fetchJson(url, options, endpoint) {
  let response;
  try {
    response = await fetch(url, options);
  } catch (error) {
    return classifyNetworkError(error, endpoint);
  }
  return parseResponse(response, endpoint);
}

export async function health() {
  return fetchJson(`${API_BASE_URL}/health`, {}, "/health");
}

export async function chat(sessionId, question) {
  return fetchJson(
    `${API_BASE_URL}/chat`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ session_id: sessionId, question }),
    },
    "/chat",
  );
}

export async function streamChat(sessionId, question, callbacks) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}/chat/stream`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ session_id: sessionId, question }),
    });
  } catch (error) {
    return classifyNetworkError(error, "/chat/stream");
  }

  if (!response.ok) return parseResponse(response, "/chat/stream");
  if (!response.body) {
    throw new ApiError(
      "Streaming is not supported by this browser.",
      "stream-unavailable",
      response.status,
    );
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let completed = false;

  function processEvent(event) {
    const dataLine = event
      .split("\n")
      .find((line) => line.startsWith("data: "));
    if (!dataLine) return;
    const data = dataLine.slice(6);
    if (data === "[DONE]") {
      completed = true;
      callbacks.onDone?.();
      return;
    }

    try {
      const payload = JSON.parse(data);
      if (payload.error) {
        callbacks.onError?.(payload.error);
        completed = true;
      }
      if (payload.content) callbacks.onToken?.(payload.content);
    } catch (error) {
      console.error("[ProfileX API]", {
        endpoint: "/chat/stream",
        kind: "invalid-stream-event",
        error: error instanceof Error ? error.message : "Invalid SSE JSON",
      });
      callbacks.onError?.("The server returned an invalid streaming response.");
      completed = true;
    }
  }

  try {
    while (!completed) {
      const { done, value } = await reader.read();
      if (done) {
        buffer += decoder.decode();
        break;
      }
      buffer += decoder.decode(value, { stream: true });
      const events = buffer.split("\n\n");
      buffer = events.pop() || "";
      events.forEach(processEvent);
    }

    if (buffer.trim()) processEvent(buffer);
    if (!completed) {
      callbacks.onError?.("The streaming connection ended unexpectedly.");
    }
  } catch (error) {
    console.error("[ProfileX API]", {
      endpoint: "/chat/stream",
      kind: "stream-interrupted",
      error: error instanceof Error ? error.message : "Stream interrupted",
    });
    callbacks.onError?.("The streaming connection was interrupted.");
  } finally {
    reader.releaseLock();
  }
}

export async function clearChat(sessionId) {
  return fetchJson(
    `${API_BASE_URL}/chat/${encodeURIComponent(sessionId)}`,
    { method: "DELETE" },
    "/chat/{session_id}",
  );
}

export async function matchJob(jobDescription) {
  return fetchJson(
    `${API_BASE_URL}/match`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ job_description: jobDescription }),
    },
    "/match",
  );
}
