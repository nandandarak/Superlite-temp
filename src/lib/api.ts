export function getApiBaseUrl() {
  const explicitBaseUrl = import.meta.env.VITE_API_BASE_URL;
  if (typeof explicitBaseUrl === "string" && explicitBaseUrl.length > 0) {
    return explicitBaseUrl;
  }

  return import.meta.env.DEV ? "http://localhost:8000" : "https://superlite-backend-473987724493.asia-south1.run.app";
}

export type PresignUploadResponse = {
  upload_url: string;
  gcs_uri: string;
  object_path: string;
  expires_in: number;
};

export async function presignAndUploadImage(params: {
  apiBaseUrl: string;
  idToken: string;
  file: File;
}): Promise<PresignUploadResponse> {
  const { apiBaseUrl, idToken, file } = params;

  const presignResponse = await fetch(`${apiBaseUrl}/v1/chat/uploads/presign`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify({
      filename: file.name,
      content_type: file.type,
    }),
  });

  if (!presignResponse.ok) {
    const errorText = await presignResponse.text();
    throw new Error(errorText || `Presign request failed (${presignResponse.status})`);
  }

  const presignJson = (await presignResponse.json()) as PresignUploadResponse;

  const uploadResponse = await fetch(presignJson.upload_url, {
    method: "PUT",
    headers: {
      "Content-Type": file.type,
    },
    body: file,
  });

  if (!uploadResponse.ok) {
    const errorText = await uploadResponse.text();
    throw new Error(errorText || `Upload failed (${uploadResponse.status})`);
  }

  return presignJson;
}

export async function streamTextFromSseResponse(
  response: Response,
  onChunk: (chunk: string) => void,
  signal?: AbortSignal,
) {
  if (!response.body) {
    onChunk(await response.text());
    return;
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  let buffer = "";

  while (true) {
    if (signal?.aborted) {
      throw new DOMException("Request aborted", "AbortError");
    }

    const { value, done } = await reader.read();
    if (done) {
      break;
    }

    buffer += decoder.decode(value, { stream: true });

    while (true) {
      const newlineIndex = buffer.indexOf("\n");
      if (newlineIndex === -1) {
        break;
      }

      const line = buffer.slice(0, newlineIndex).replace(/\r$/, "");
      buffer = buffer.slice(newlineIndex + 1);

      if (line.trim().length === 0) {
        continue;
      }

      if (line.startsWith("data:")) {
        const data = line.slice(5).trimStart();

        if (data === "[DONE]") {
          return;
        }

        try {
          const parsed = JSON.parse(data) as Record<string, unknown>;
          const maybeOpenAiDeltaContent = (() => {
            const choices = parsed.choices;
            if (!Array.isArray(choices) || choices.length === 0) return null;
            const first = choices[0] as Record<string, unknown>;
            const delta = first.delta as Record<string, unknown> | undefined;
            const message = first.message as Record<string, unknown> | undefined;
            const finishReason = first.finish_reason;

            // Skip rendering final sentinel chunk with finish_reason: "stop"
            if (finishReason === "stop") return null;

            const contentFromDelta = delta?.content;
            if (typeof contentFromDelta === "string" && contentFromDelta.length > 0) {
              return contentFromDelta;
            }

            const contentFromMessage = message?.content;
            if (typeof contentFromMessage === "string" && contentFromMessage.length > 0) {
              return contentFromMessage;
            }

            return null;
          })();

          const maybeText =
            maybeOpenAiDeltaContent ||
            (typeof parsed.delta === "string" && parsed.delta) ||
            (typeof parsed.text === "string" && parsed.text) ||
            (typeof parsed.token === "string" && parsed.token) ||
            (typeof parsed.content === "string" && parsed.content);

          if (typeof maybeText === "string") {
            onChunk(maybeText);
          } else {
            onChunk(data);
          }
        } catch {
          onChunk(data);
        }
      } else {
        onChunk(line + "\n");
      }
    }
  }

  const remaining = buffer.trim();
  if (remaining.length > 0) {
    onChunk(remaining);
  }
}
