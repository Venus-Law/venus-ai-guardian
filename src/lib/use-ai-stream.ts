import { useCallback, useRef, useState } from "react";

export type AiStreamState = {
  text: string;
  isStreaming: boolean;
  error: string | null;
};

export function useAiStream(endpoint: string) {
  const [text, setText] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [headers, setHeaders] = useState<Headers | null>(null);
  const controllerRef = useRef<AbortController | null>(null);

  const stop = useCallback(() => {
    controllerRef.current?.abort();
    controllerRef.current = null;
    setIsStreaming(false);
  }, []);

  const run = useCallback(
    async (body: unknown) => {
      controllerRef.current?.abort();
      const controller = new AbortController();
      controllerRef.current = controller;

      setText("");
      setError(null);
      setHeaders(null);
      setIsStreaming(true);

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
          signal: controller.signal,
        });

        if (!response.ok || !response.body) {
          let message = `Request failed (${response.status})`;
          try {
            const json = (await response.json()) as { error?: string };
            if (json.error) message = json.error;
          } catch {
            /* keep default message */
          }
          throw new Error(message);
        }

        setHeaders(response.headers);
        const reader = response.body.getReader();
        const decoder = new TextDecoder();

        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          setText((current) => current + chunk);
        }
      } catch (streamError) {
        if ((streamError as Error).name !== "AbortError") {
          setError((streamError as Error).message);
        }
      } finally {
        setIsStreaming(false);
        controllerRef.current = null;
      }
    },
    [endpoint],
  );

  const reset = useCallback(() => {
    setText("");
    setError(null);
    setHeaders(null);
  }, []);

  return { text, isStreaming, error, headers, run, stop, reset };
}
