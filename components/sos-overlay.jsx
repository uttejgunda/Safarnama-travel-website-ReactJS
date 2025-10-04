// Play a default sound for SOS
function playSosSound() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = 660;
    g.gain.value = 0.15;
    o.connect(g).connect(ctx.destination);
    o.start();
    setTimeout(() => {
      g.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.2);
      o.stop(ctx.currentTime + 0.2);
    }, 350);
  } catch {}
}
import React, { useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";
import { auth } from "../lib/firebase";

const SOS_TYPES = [
  {
    key: "safety",
    label: "Safety & Security SOS", // Suggestion: "Police/Personal Safety SOS"
    notification:
      "SOS MODE ACTIVATED, DISTRESS NOTIFICATION INITIATED, YOU CAN ALSO CALL 100 IF POSSIBLE",
    previewTitle: "Safety & Security SOS Email Preview",
    previewBody: (geo, dt) => `Distress alert!\nLocation: ${geo}\nTime: ${dt}`,
    previewHtml: (geo, dt) =>
      `<h2>Distress Alert: Safety & Security</h2><p><b>Location:</b> ${geo}</p><p><b>Time:</b> ${dt}</p>`,
  },
  {
    key: "health",
    label: "Health SOS", // Suggestion: "Medical Emergency SOS"
    notification:
      "SOS MODE ACTIVATED, DISTRESS NOTIFICATION INITIATED, YOU CAN ALSO CALL 108 IF POSSIBLE",
    previewTitle: "Health SOS Email Preview",
    previewBody: (geo, dt) =>
      `Medical emergency!\nLocation: ${geo}\nTime: ${dt}\nNearest hospital: City Hospital (mocked)`,
    previewHtml: (geo, dt) =>
      `<h2>Medical Emergency Alert</h2><p><b>Location:</b> ${geo}</p><p><b>Time:</b> ${dt}</p><p><b>Nearest hospital:</b> City Hospital (mocked)</p>`,
  },
  {
    key: "travel",
    label: "Travel SOS", // Suggestion: "Transport/Stranded SOS"
    notification:
      "SOS MODE ACTIVATED, DISTRESS NOTIFICATION INITIATED, CHECK YOUR EMAIL FOR CONTACTS",
    previewTitle: "Travel SOS Email Preview",
    previewBody: (geo, dt) =>
      `Travel emergency!\nLocation: ${geo}\nTime: ${dt}\nNearest cab: FastCab (mocked)`,
    previewHtml: (geo, dt) =>
      `<h2>Travel Emergency Alert</h2><p><b>Location:</b> ${geo}</p><p><b>Time:</b> ${dt}</p><p><b>Nearest cab:</b> FastCab (mocked)</p>`,
  },
];

function vibrate(pattern = [200, 100, 200]) {
  if (navigator.vibrate) navigator.vibrate(pattern);
}

function notify(msg) {
  if (window.Notification && Notification.permission === "granted") {
    new Notification(msg);
  } else if (window.Notification && Notification.permission !== "denied") {
    Notification.requestPermission().then((p) => {
      if (p === "granted") new Notification(msg);
    });
  }
}

function getGeoAndTime() {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve({ geo: "Unknown", dt: new Date().toLocaleString() });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        resolve({
          geo: `${latitude}, ${longitude}`,
          dt: new Date().toLocaleString(),
        });
      },
      () => resolve({ geo: "Unknown", dt: new Date().toLocaleString() })
    );
  });
}

function openPreviewHtml(title, html) {
  const win = window.open();
  win.document
    .write(`<!DOCTYPE html><html lang="en"><head><meta charset='UTF-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>${title}</title>
      <style>
        body { background: #f6f8fa; color: #222; font-family: 'Segoe UI', Arial, sans-serif; margin: 0; padding: 0; display: flex; align-items: center; justify-content: center; min-height: 100vh; }
        .preview-container { background: #fff; border-radius: 18px; box-shadow: 0 6px 32px #0002; padding: 2.5rem 2rem; max-width: 420px; width: 100%; text-align: center; }
        h2 { color: #e53935; margin-bottom: 1.2rem; }
        p { margin: 0.7em 0; font-size: 1.1em; }
        .close-btn { margin-top: 2rem; background: #e53935; color: #fff; border: none; border-radius: 8px; padding: 0.7em 2em; font-size: 1.1em; font-weight: 600; cursor: pointer; transition: background 0.2s; }
        .close-btn:hover { background: #b71c1c; }
      </style>
    </head><body><div class='preview-container'>${html}<button class='close-btn' onclick='window.close()'>Close</button></div></body></html>`);
  win.document.close();
}

export default function SOSOverlay({ open, onClose }) {
  const [step, setStep] = React.useState(0); // 0: choose, 1: sent, 2: preview
  const [active, setActive] = React.useState(null);
  const [geo, setGeo] = React.useState("");
  const [dt, setDt] = React.useState("");
  const [address, setAddress] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [geoError, setGeoError] = React.useState("");
  const overlayRef = useRef();

  function handleOverlayClick(e) {
    if (e.target === overlayRef.current) onClose();
  }

  async function handleSOS(type) {
    setActive(type.key);
    vibrate();
    playSosSound();
    notify(type.notification);
    setLoading(true);
    setGeo("");
    setDt(new Date().toLocaleString());
    setAddress("");
    setGeoError("");
    setStep(1);
    let geo = "Could not be fetched";
    let address = "Could not be fetched";
    let lat = null,
      lon = null;
    let dt = new Date().toLocaleString();
    // Try to get geolocation
    if (navigator.geolocation) {
      await new Promise((resolve) => {
        navigator.geolocation.getCurrentPosition(
          async (pos) => {
            lat = pos.coords.latitude;
            lon = pos.coords.longitude;
            geo = `${lat}, ${lon}`;
            setGeo(geo);
            try {
              const resp = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
              );
              if (resp.ok) {
                const data = await resp.json();
                address = data.display_name || "Could not be fetched";
                setAddress(address);
              } else {
                setGeoError("Could not fetch address.");
              }
            } catch {
              setGeoError("Could not fetch address.");
            }
            setLoading(false);
            resolve();
          },
          (err) => {
            setGeo("Could not be fetched");
            setGeoError("Location permission denied or unavailable.");
            setLoading(false);
            resolve();
          }
        );
      });
    } else {
      setGeo("Could not be fetched");
      setGeoError("Geolocation not supported.");
      setLoading(false);
    }
    // Send email regardless of geo success
    try {
      // Get current user from Firebase Auth
      const user = auth.currentUser;
      let userName = "Anonymous User";
      let userEmail = "";
      if (user) {
        userName = user.displayName || user.email || "User";
        userEmail = user.email || "";
      }
      // Set subject based on SOS button type
      let subject = "";
      if (type.key === "safety") subject = "Distress Alert: Safety & Security";
      else if (type.key === "health") subject = "Medical Emergency Alert";
      else if (type.key === "travel") subject = "Travel Emergency Alert";
      else subject = "Distress Alert";

      await emailjs.send(
        "service_zn5jasm",
        "template_neqcjha",
        {
          name: userName,
          email: userEmail,
          title: type.label,
          subject,
          geo,
          dt,
          address,
          details: "", // Add more details if needed
        },
        {
          publicKey: "Eo17VJ8F0ZxxPNl-k",
        }
      );
      // Optionally show a toast or message for success
      console.log("✅ Distress email sent successfully");
    } catch (error) {
      console.error("❌ Failed to send distress email:", error);
    }
  }

  function handlePreview() {
    const type = SOS_TYPES.find((t) => t.key === active);
    openPreviewHtml(type.previewTitle, type.previewHtml(geo, dt));
  }

  // Only render overlay if open is true
  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in"
      style={{ width: "100vw", height: "100vh" }}
    >
      <div className="absolute inset-0 w-full h-full bg-black/70 backdrop-blur-sm z-0" />
      <div className="relative z-10 flex flex-col items-center justify-center w-full h-full">
        {step === 0 && (
          <div className="flex flex-col items-center gap-8 w-full">
            <div className="text-3xl font-bold text-white mb-6 animate-pulse">
              SOS
            </div>
            <div className="flex flex-col md:flex-row gap-8 items-center justify-center w-full">
              {SOS_TYPES.map((type, i) => (
                <button
                  key={type.key}
                  onClick={() => handleSOS(type)}
                  className={`bg-[#b71c1c] hover:bg-[#a31515] text-white font-bold py-6 px-8 rounded-2xl shadow-lg text-lg focus:outline-none focus:ring-4 focus:ring-[#b71c1c]/50 transition-transform duration-300 animate-zoom-in${i}`}
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>
        )}
        {step === 1 && (
          <div className="fixed inset-0 flex items-center justify-center z-20">
            <div className="bg-white rounded-xl p-8 shadow-xl flex flex-col items-center max-w-[90vw] w-[350px]">
              <div className="text-2xl font-bold text-red-600 mb-2">
                Email sent!
              </div>
              <div className="mb-4 text-gray-700 text-center">
                A distress email has been (mock) sent.
                <br />
                {loading ? (
                  <>
                    <span className="text-blue-600 font-semibold">
                      Fetching location...
                    </span>
                  </>
                ) : geoError ? (
                  <>
                    <span className="text-red-600 font-semibold">
                      {geoError}
                    </span>
                  </>
                ) : (
                  <>
                    Location: {geo}
                    {address && (
                      <>
                        <br />
                        <span className="block text-xs text-gray-500 mt-1">
                          {address}
                        </span>
                      </>
                    )}
                    <br />
                    Time: {dt}
                  </>
                )}
              </div>
              <button
                onClick={handlePreview}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold mb-2"
              >
                Preview Email
              </button>
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-gray-700 underline"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
      <style jsx>{`
        .animate-fade-in {
          animation: fadeIn 0.3s;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-zoom-in0 {
          animation: zoomIn 0.4s cubic-bezier(0.4, 2, 0.6, 1) 0s both;
        }
        .animate-zoom-in1 {
          animation: zoomIn 0.4s cubic-bezier(0.4, 2, 0.6, 1) 0.1s both;
        }
        .animate-zoom-in2 {
          animation: zoomIn 0.4s cubic-bezier(0.4, 2, 0.6, 1) 0.2s both;
        }
        @keyframes zoomIn {
          from {
            transform: scale(0.7);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
  // End of component
}
