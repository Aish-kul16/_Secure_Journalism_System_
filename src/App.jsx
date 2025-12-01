import React, { useEffect, useRef, useState } from "react";

const styles = {
  // FULL PAGE BACKGROUND
  page: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: "100vw",
    height: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
    fontFamily: "Inter, Segoe UI, Roboto, Arial, sans-serif",
    overflow: "hidden",
  },

  // TITLE BAR
  titleBar: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    height: 56,
    backgroundColor: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 24px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    zIndex: 10,
  },
  titleBarLogo: {
    fontWeight: 700,
    fontSize: 18,
    color: "#123",
  },
  titleBarNav: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  navButton: {
    padding: "8px 14px",
    borderRadius: 999,
    border: "1px solid #b3e0ff",
    backgroundColor: "#e3f4ff",
    color: "#0b3b66",
    fontSize: 13,
    fontWeight: 500,
    cursor: "pointer",
    transition: "background-color 0.15s ease, transform 0.1s ease",
  },
  navButtonActive: {
    padding: "8px 14px",
    borderRadius: 999,
    border: "1px solid #2575fc",
    backgroundColor: "#2575fc",
    color: "#ffffff",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    boxShadow: "0 3px 10px rgba(37,117,252,0.35)",
    transition: "background-color 0.15s ease, transform 0.1s ease",
  },

  // MAIN AREA BELOW TITLE BAR
  mainArea: {
    marginTop: 72, // space for title bar
    width: "100%",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  // ORIGINAL SIGN / VERIFY CARD
  container: {
    width: 900,
    maxWidth: "96%",
    background: "#fff",
    borderRadius: 16,
    boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
    padding: 28,
    transition: "transform 0.2s ease-in-out",
  },
  header: {
    marginBottom: 16,
    textAlign: "center",
  },
  logo: {
    fontSize: 24,
    fontWeight: 800,
    color: "#1b365d",
  },
  subtitle: {
    fontSize: 14,
    color: "#555",
    marginTop: 6,
  },
  tabbar: {
    display: "flex",
    gap: 10,
    alignItems: "center",
    marginTop: 18,
    borderBottom: "1px solid #eee",
    paddingBottom: 8,
  },
  tab: {
    padding: "8px 16px",
    borderRadius: 8,
    background: "#70cdf5ff",
    cursor: "pointer",
    border: "none",
    fontWeight: 500,
    transition: "all 0.2s",
  },
  tabActive: {
    padding: "8px 16px",
    borderRadius: 8,
    background: "linear-gradient(90deg, #6a11cb, #2575fc)",
    color: "#fff",
    cursor: "pointer",
    border: "none",
    fontWeight: 600,
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
    transition: "all 0.2s",
  },
  content: { marginTop: 22 },
  sectionTitle: { margin: 0, marginBottom: 10, color: "#123", fontSize: 18 },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 329px",
    gap: 200,
    alignItems: "start",
  },
  label: {
    fontSize: 14,
    color: "#000000ff",
    display: "block",
    marginTop: 12,
    marginBottom: 6,
  },
  input: {
    width: "100%",
    padding: 12,
    borderRadius: 8,
    border: "1px solid #ddd",
    fontSize: 14,
    transition: "border-color 0.2s",
  },
  fileInput: { width: "100%", marginBottom: 6 },
  previewBox: {
    border: "2px dashed #ccc",
    borderRadius: 10,
    padding: 14,
    minHeight: 200,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background: "#fafafa",
  },
  previewImage: {
    maxWidth: "100%",
    maxHeight: 320,
    borderRadius: 10,
    boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
  },
  previewEmpty: { color: "#999" },
  primaryButton: {
    marginTop: 14,
    width: "100%",
    padding: "12px 14px",
    background: "linear-gradient(90deg, #6a11cb, #2575fc)",
    color: "#fffafaff",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: 600,
    fontSize: 15,
    transition: "opacity 0.2s",
  },
  successBox: {
    marginTop: 14,
    padding: 12,
    borderRadius: 8,
    background: "#e6ffed",
    color: "#0a7a3f",
    border: "1px solid #b4f5c1",
  },
  failBox: {
    marginTop: 14,
    padding: 12,
    borderRadius: 8,
    background: "#ffeaea",
    color: "#a32b2b",
    border: "1px solid #f5b4b4",
  },

  /* ABOUT PAGE STYLES */
  aboutContainer: {
    width: 900,
    maxWidth: "96%",
    background: "#ffffff",
    borderRadius: 16,
    boxShadow: "0 12px 40px rgba(0,0,0,0.15)",
    overflow: "hidden",
  },
  // header area is gradient + title/tag
  aboutImageWrap: {
    width: "100%",
    height: 160,
    background: "linear-gradient(90deg, #6a11cb, #9f7aea, #e0f2ff)",
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },

  // NEW: header row and logo
  aboutHeaderRow: {
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    gap: 20,
    paddingLeft: 28,
    paddingRight: 28,
  },
  aboutHeaderLogo: {
    height: 60,
    width: "auto",
    borderRadius: 12,
    objectFit: "cover",
  },

  aboutHeaderContent: {
    height: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  aboutHeaderTitle: {
    margin: 0,
    fontSize: 26,
    fontWeight: 800,
    color: "#ffffff",
  },
  aboutHeaderTag: {
    marginTop: 6,
    padding: "6px 12px",
    background: "rgba(255,255,255,0.22)",
    backdropFilter: "blur(6px)",
    color: "#fff",
    borderRadius: 999,
    fontSize: 11,
    fontWeight: 600,
    width: "fit-content",
    letterSpacing: "0.05em",
  },

  aboutInner: {
    padding: "20px 28px 16px",
  },
  aboutLead: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 1.55,
    color: "#444",
    marginBottom: 18,
  },

  // horizontal sliding row of cards – ONE AT A TIME
  aboutCardsRow: {
    display: "flex",
    gap: 0,
    overflowX: "auto",
    scrollSnapType: "x mandatory",
    width: "100%",
    padding: "0 0 12px 0",
  },
  aboutCard: {
    flex: "0 0 100%", // full width card -> one visible per view
    maxWidth: "100%",
    scrollSnapAlign: "start",
    background: "#f8faff",
    padding: 18,
    borderRadius: 12,
    boxShadow: "0 4px 10px rgba(0,0,0,0.06)",
    border: "1px solid #e5e7eb",
    boxSizing: "border-box",
  },
  aboutCardTitle: {
    fontSize: 17,
    fontWeight: 700,
    color: "#123",
    marginBottom: 10,
  },
  aboutCardText: {
    fontSize: 14,
    color: "#444",
    marginBottom: 8,
    lineHeight: 1.55,
  },
  aboutCardList: {
    fontSize: 14,
    color: "#333",
    marginLeft: 20,
    marginBottom: 8,
    lineHeight: 1.55,
  },

  aboutChipRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 12,
  },
  aboutChip: {
    background: "#d8e9ff",
    padding: "6px 10px",
    fontSize: 12,
    borderRadius: 10,
    color: "#0b3b66",
    fontWeight: 600,
  },

  aboutFooterNote: {
    marginTop: 14,
    fontSize: 12,
    color: "#666",
    textAlign: "center",
  },

  /* READER PAGE STYLES */
  readerWrapper: {
    width: "100%",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  readerContainer: {
    width: 820,
    maxWidth: "92%",
    background: "#ffffff",
    borderRadius: 20, // smoother and matches news cards
    padding: 28,
    boxShadow: "0 10px 32px rgba(0,0,0,0.15)",
  },
  newsHeaderRow: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    marginBottom: 6,
  },
  newsHeaderIcon: {
    width: 26,
    height: 16,
    borderRadius: 8,
    background: "linear-gradient(135deg,#6a11cb,#2575fc)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontSize: 15,
  },
  newsHeaderTitle: {
    fontSize: 26,
    fontWeight: 700,
    color: "#123",
  },
  newsHeaderSub: {
    fontSize: 13,
    color: "#666",
    marginBottom: 18,
  },
  newsList: {
    display: "flex",
    flexDirection: "column",
    gap: 14,
  },
  newsCard: {
    background: "#97b0fdff",
    borderRadius: 14,
    padding: 14,
    boxShadow: "0 4px 10px rgba(0,0,0,0.06)",
    border: "1px solid #e3e7ff",
    transition: "transform 0.18s ease, box-shadow 0.18s ease, background 0.18s",
  },
  newsCardHover: {
    transform: "translateY(-2px)",
    boxShadow: "0 8px 18px rgba(0,0,0,0.16)",
    background: "#eef3ff",
  },
  newsTitle: {
    fontSize: 15,
    fontWeight: 600,
    color: "#0b3b66",
    textDecoration: "none",
  },
  newsMetaRow: {
    marginTop: 6,
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
    alignItems: "center",
    fontSize: 12,
    color: "#666",
  },
  sourceBadge: {
    padding: "4px 8px",
    borderRadius: 999,
    background: "#e3f2ff",
    color: "#0b3b66",
    fontWeight: 600,
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: "0.04em",
  },
};

export default function App() {
  const [tab, setTab] = useState("sign");
  const [ledger, setLedger] = useState([]);
  const [signedImage, setSignedImage] = useState(null);
  const [page, setPage] = useState("home"); // 'home' | 'about' | 'reader'

  function addLedgerRecord(record) {
    setLedger((prev) => [record, ...prev]);
    setSignedImage(record.signedUrl);
  }

  return (
    <>
      {/* Hide horizontal scrollbar for the about cards (Chrome/Edge) */}
      <style>{`
        .about-cards-row::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      <div
        style={{
          ...styles.page,
          flexDirection: "column",
          justifyContent: "flex-start",
        }}
      >
        {/* TITLE BAR */}
        <div style={styles.titleBar}>
          <div style={styles.titleBarLogo}>Secure Journalism</div>
          <div style={styles.titleBarNav}>
            <button
              type="button"
              onClick={() => setPage("about")}
              style={
                page === "about" ? styles.navButtonActive : styles.navButton
              }
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => setPage("home")}
              style={
                page === "home" ? styles.navButtonActive : styles.navButton
              }
            >
              Journalists
            </button>
            <button
              type="button"
              onClick={() => setPage("reader")}
              style={
                page === "reader" ? styles.navButtonActive : styles.navButton
              }
            >
              Reader
            </button>
          </div>
        </div>

        {/* PAGE SWITCH */}
        {page === "about" ? (
          <AboutPage />
        ) : page === "reader" ? (
          <ReaderPage />
        ) : (
          <div style={styles.mainArea}>
            <div style={styles.container}>
              <div style={styles.header}>
                <div style={styles.logo}>🛡 Secure Journalism</div>
                <div style={styles.subtitle}>
                  Image Signing & Verification — backend integrated
                </div>
              </div>

              <div style={styles.tabbar}>
                <Tab
                  label="Sign Image"
                  active={tab === "sign"}
                  onClick={() => setTab("sign")}
                />
                <Tab
                  label="Verify Image"
                  active={tab === "verify"}
                  onClick={() => setTab("verify")}
                />
                <div
                  style={{ marginLeft: "auto", fontSize: 12, color: "#666" }}
                >
                  Ledger: {ledger.length} record
                  {ledger.length !== 1 ? "s" : ""}
                </div>
              </div>

              <div style={styles.content}>
                {tab === "sign" ? (
                  <SignPanel onSigned={addLedgerRecord} />
                ) : (
                  <VerifyPanel signedImage={signedImage} />
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

/* ABOUT PAGE – gradient header + logo + ONE-CARD-AT-A-TIME slider */
function AboutPage() {
  return (
    <div style={styles.mainArea}>
      <div style={styles.aboutContainer}>
        {/* Gradient header bar with logo + title + tag */}
        <div style={styles.aboutImageWrap}>
          <div style={styles.aboutHeaderRow}>
            {/* LEFT – logo image (bg1.jpeg) */}
            <img
              src="bg1.jpeg"
              alt="Company Logo"
              style={styles.aboutHeaderLogo}
            />

            {/* RIGHT – title + tag */}
            <div style={styles.aboutHeaderContent}>
              <h2 style={styles.aboutHeaderTitle}>About Secure Journalism</h2>
              <span style={styles.aboutHeaderTag}>Trusted Digital Evidence</span>
            </div>
          </div>
        </div>

        <div style={styles.aboutInner}>
          <p style={styles.aboutLead}>
            Secure Journalism is built to protect photos and visual evidence in
            the newsroom era of deepfakes, instant sharing, and fast-moving
            stories. We combine image signing, transparent metadata, and clear
            rights management so truth keeps its receipts.
          </p>

          {/* HORIZONTAL SLIDING CARDS – one full card per view */}
          <div style={styles.aboutCardsRow} className="about-cards-row">
            {/* CARD 1 – DRM */}
            <div style={styles.aboutCard}>
              <div style={styles.aboutCardTitle}>
                Journalism & Digital Rights Management (DRM)
              </div>
              <div style={styles.aboutCardText}>
                Modern journalism runs on digital assets: photos, video frames,
                screenshots, and documents. Digital Rights Management (DRM) is
                the toolbox that helps newsrooms:
              </div>
              <ul style={styles.aboutCardList}>
                <li>Control who can use or download sensitive images</li>
                <li>Track when and where assets are published</li>
                <li>Prevent silent editing or tampering after publication</li>
                <li>Attach clear ownership, source, and context to every file</li>
              </ul>
              <div style={styles.aboutCardText}>
                Instead of locking journalism down, this approach aims to make
                ethical sharing easier: protect the source, preserve the story,
                and still allow the public to verify what they see.
              </div>
            </div>

            {/* CARD 2 – Copyright */}
            <div style={styles.aboutCard}>
              <div style={styles.aboutCardTitle}>
                Copyright & Regulation Basics
              </div>
              <div style={styles.aboutCardText}>
                Images created by photojournalists are usually protected by
                copyright from the moment they are captured. Secure workflows
                help newsrooms:
              </div>
              <ul style={styles.aboutCardList}>
                <li>Prove who created a photo and when</li>
                <li>
                  Respect licenses, local copyright laws, and fair
                  use/fair-dealing limits
                </li>
                <li>
                  Document consent and usage permissions for sensitive material
                </li>
                <li>
                  Respond to takedown or correction requests with verified logs
                </li>
              </ul>
              <div style={styles.aboutCardText}>
                Our signing and verification flow is designed to plug into
                existing editorial policies, helping editors show that images
                are authentic and legally used, not just visually compelling.
              </div>
              <div style={styles.aboutChipRow}>
                <span style={styles.aboutChip}>Authenticity</span>
                <span style={styles.aboutChip}>Source Protection</span>
                <span style={styles.aboutChip}>Chain of Custody</span>
                <span style={styles.aboutChip}>Ethical Use</span>
              </div>
            </div>
          </div>

          {/* FOOTNOTE – visible */}
          <div style={styles.aboutFooterNote}>
            This page is a simplified overview and not legal advice. Real-world
            deployments should be reviewed with newsroom lawyers, editors, and
            security teams.
          </div>
        </div>
      </div>
    </div>
  );
}

/* READER PAGE – same layout, ONLY 5 news cards */
function ReaderPage() {
  const [news, setNews] = useState([]);
  const [hoverIndex, setHoverIndex] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/news/trending")
      .then((res) => res.json())
      .then((data) => {
        // only keep first 5 items
        const items = (data.items || []).slice(0, 5);
        setNews(items);
      })
      .catch((err) => {
        console.error("Error loading news", err);
      });
  }, []);

  return (
    <div style={styles.readerWrapper}>
      <div style={styles.readerContainer}>
        <div style={styles.newsHeaderRow}>
          <div style={styles.newsHeaderIcon}>📰</div>
          <div style={styles.newsHeaderTitle}>Top / Trending News</div>
        </div>
        <div style={styles.newsHeaderSub}>
          Live headlines from Hindustan Times, Times of India & Bangalore Times.
        </div>

        {news.length === 0 ? (
          <div style={{ color: "#666", fontSize: 13 }}>
            Loading or no headlines available right now.
          </div>
        ) : (
          <div style={styles.newsList}>
            {news.slice(0, 5).map((item, index) => {
              const cardStyle =
                hoverIndex === index
                  ? { ...styles.newsCard, ...styles.newsCardHover }
                  : styles.newsCard;
              return (
                <div
                  key={index}
                  style={cardStyle}
                  onMouseEnter={() => setHoverIndex(index)}
                  onMouseLeave={() => setHoverIndex(null)}
                >
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={styles.newsTitle}
                  >
                    {item.title}
                  </a>
                  <div style={styles.newsMetaRow}>
                    <span style={styles.sourceBadge}>{item.source}</span>
                    {item.timestamp && <span>{item.timestamp}</span>}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

/* SIGN PANEL – same logic as your original */
function SignPanel({ onSigned }) {
  const fileRef = useRef(null);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [owner, setOwner] = useState("");
  const [location, setLocation] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  function handleFile(e) {
    const f = e.target.files?.[0] || null;
    setFile(f);
    setMessage("");
    if (preview) URL.revokeObjectURL(preview);
    setPreview(f ? URL.createObjectURL(f) : null);
  }

  async function handleSign() {
    if (!file) return setMessage("Choose an image first.");
    if (!owner.trim() || !location.trim())
      return setMessage("Enter owner and location.");

    setBusy(true);
    try {
      const formData = new FormData();
      formData.append("image", file);
      formData.append("owner", owner.trim());
      formData.append("location", location.trim());

      const response = await fetch("http://127.0.0.1:5000/sign", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Backend error");

      const data = await response.json();

      const record = {
        owner: owner.trim(),
        location: location.trim(),
        signedUrl: data.signed_image,
        imageName: file.name,
      };

      onSigned(record);

      setPreview(data.signed_image);
      setMessage("✅ Image signed successfully!");
    } catch (err) {
      console.error(err);
      setMessage("❌ Signing failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <h3 style={styles.sectionTitle}>Sign & Embed Hash</h3>
      <div style={styles.grid}>
        <div>
          <label style={styles.label}>Choose image</label>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleFile}
            style={styles.fileInput}
          />
          <label style={styles.label}>Owner</label>
          <input
            value={owner}
            onChange={(e) => setOwner(e.target.value)}
            placeholder="Reporter name"
            style={styles.input}
          />
          <label style={styles.label}>Location</label>
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="City / Venue"
            style={styles.input}
          />
          <button
            onClick={handleSign}
            disabled={busy}
            style={styles.primaryButton}
          >
            {busy ? "Signing…" : "Sign Image"}
          </button>
          <div
            style={{
              marginTop: 10,
              color: message.startsWith("✅") ? "green" : "#b33",
            }}
          >
            {message}
          </div>
        </div>

        <div style={styles.previewBox}>
          {preview ? (
            <img src={preview} alt="preview" style={styles.previewImage} />
          ) : (
            <div style={styles.previewEmpty}>Image preview</div>
          )}
          <div style={{ fontSize: 12, color: "#555", marginTop: 8 }}>
            {file ? file.name : "No file chosen"}
          </div>
        </div>
      </div>
    </div>
  );
}

/* VERIFY PANEL – same logic as your original */
function VerifyPanel({ signedImage }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(signedImage ? signedImage : null);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (signedImage) setPreview(signedImage);
  }, [signedImage]);

  function handleFile(e) {
    const f = e.target.files?.[0] || null;
    setFile(f);
    setResult(null);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(f ? URL.createObjectURL(f) : null);
  }

  async function handleVerify() {
    if (!file && !preview)
      return setResult({ ok: false, message: "Choose a signed image first." });

    setBusy(true);
    try {
      const formData = new FormData();
      formData.append("image", file || preview);

      const res = await fetch("http://127.0.0.1:5000/verify", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.result.verified) {
        setResult({
          ok: true,
          record: { owner: data.result.owner, location: data.result.location },
          hash: data.result.hash,
        });
      } else {
        setResult({
          ok: false,
          message: data.result.message,
          hash: data.result.hash,
        });
      }
    } catch (err) {
      console.error(err);
      setResult({ ok: false, message: "Error verifying image" });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <h3 style={styles.sectionTitle}>Verify Authenticity</h3>
      <div style={styles.grid}>
        <div>
          <label style={styles.label}>Signed image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFile}
            style={styles.fileInput}
          />
          <button
            onClick={handleVerify}
            disabled={busy}
            style={styles.primaryButton}
          >
            {busy ? "Verifying…" : "Verify"}
          </button>

          <div style={{ marginTop: 12 }}>
            {result ? (
              result.ok ? (
                <div style={styles.successBox}>
                  <strong>✅ Authentic</strong>
                  <div style={{ fontSize: 13, marginTop: 6 }}>
                    Owner: {result.record.owner}
                  </div>
                  <div style={{ fontSize: 13 }}>
                    Location: {result.record.location}
                  </div>
                  {result.hash && (
                    <div
                      style={{ fontSize: 12, color: "#666", marginTop: 6 }}
                    >
                      Hash: {result.hash}
                    </div>
                  )}
                </div>
              ) : (
                <div style={styles.failBox}>
                  <strong>❌ Not Verified</strong>
                  <div style={{ fontSize: 12, color: "#666", marginTop: 6 }}>
                    {result.message}
                  </div>
                  {result.hash && (
                    <div
                      style={{ fontSize: 12, color: "#666", marginTop: 6 }}
                    >
                      Hash: {result.hash}
                    </div>
                  )}
                </div>
              )
            ) : (
              <div style={{ color: "#666" }}>
                No verification attempted yet.
              </div>
            )}
          </div>
        </div>

        <div style={styles.previewBox}>
          {preview ? (
            <img src={preview} alt="preview" style={styles.previewImage} />
          ) : (
            <div style={styles.previewEmpty}>Image preview</div>
          )}
        </div>
      </div>
    </div>
  );
}

/* TAB BUTTON */
function Tab({ label, active, onClick }) {
  return (
    <button onClick={onClick} style={active ? styles.tabActive : styles.tab}>
      {label}
    </button>
  );
}
