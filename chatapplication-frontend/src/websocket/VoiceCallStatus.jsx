import { Client } from "@stomp/stompjs";
import { useEffect, useState } from "react";

const VoiceCallStatus = () => {
  const [status, setStatus] = useState("Connecting...");
  const [message, setMessage] = useState("");   // single value
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    // if (typeof window.global === "undefined") window.global = window;

    let stompClient;
    let isMounted = true;

    async function start() {
      try {
        const SockJSModule = await import("sockjs-client");
        const SockJS = SockJSModule.default || SockJSModule;

        stompClient = new Client({
          webSocketFactory: () =>
            new SockJS("https://chatms.financemagic.co.uk/api/mmwhatsappmicroservice/ws"),
          debug: (msg) => console.log("STOMP:", msg),
          reconnectDelay: 5000,
        });

        stompClient.onConnect = () => {
          if (!isMounted) return;
          setStatus("✅ Connected with STOMP");
          setErrorMessage("");

           stompClient.subscribe("/topic/updated-user-list/447965776666", (msg) => {
            //stompClient.subscribe("/topic/receive-user-message/447965776666", (msg) => {
            if (msg && msg.body) {
              console.log("Received message:", msg.body);
              setMessage(msg.body);  // overwrite with latest
            }
          });
        };

        stompClient.onStompError = (frame) => {
          console.error("STOMP error:", frame);
          setStatus("❌ STOMP error");
          setErrorMessage(frame.headers["message"] || frame.body || "Unknown STOMP error");
        };

        stompClient.onWebSocketError = (event) => {
          console.error("WebSocket error:", event);
          setStatus("❌ WebSocket error");
          setErrorMessage(event.message || JSON.stringify(event) || "Unknown WebSocket error");
        };

        stompClient.activate();
      } catch (e) {
        console.error("SockJS/STOMP load error:", e);
        setStatus("❌ Failed to load SockJS/STOMP");
        setErrorMessage(e.message || "Unknown error while loading SockJS/STOMP");
      }
    }

    start();

    return () => {
      isMounted = false;
      if (stompClient) stompClient.deactivate();
    };
  }, []);

  return (
    <div>
      <h2>Voice Call Status</h2>
      <p>Status: {status}</p>
      {errorMessage && (
        <p style={{ color: "red" }}>
          <strong>Error:</strong> {errorMessage}
        </p>
      )}

      <h3>Latest Message:</h3>
      <p>{message || "No message yet"}</p>
    </div>
  );
};

export default VoiceCallStatus;
