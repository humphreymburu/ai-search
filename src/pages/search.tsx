import axios from "axios";
import Head from "next/head";
import Link from "next/link";
import { useState, useCallback } from "react";
import { UnepSearchQuery } from "@unep/bundles/search/builder/v2";
import KnowledgeNav from "@unep/components/KnowledgeNav";
import "@unep/styles/kb.css";

const TYPE_FILTERS = [
  { label: "All", value: "" },
  { label: "Publications", value: "resource" },
  { label: "Speeches", value: "speech" },
  { label: "Press Releases", value: "pressrelease" },
  { label: "Stories", value: "story" },
  { label: "Events", value: "event" },
  { label: "Videos", value: "video" },
];

const TYPE_COLORS: Record<string, string> = {
  resource: "#1a2ccc",
  speech: "#f5c542",
  pressrelease: "#e8394e",
  story: "#3A7D52",
  event: "#e8394e",
  video: "#1a2ccc",
  default: "#bbb",
};

const PAGE_SIZE = 10;

type Hit = {
  _source: {
    title?: string;
    body?: string;
    field_summary?: string;
    type?: string;
    content_type?: string;
    created?: string;
    url?: string;
  };
  _score: number;
};

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [activeType, setActiveType] = useState("");
  const [sortBy, setSortBy] = useState("relevance");
  const [page, setPage] = useState(1);
  const [hits, setHits] = useState<Hit[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const runSearch = useCallback(
    async (kw: string, type: string, sort: string, p: number) => {
      if (!kw.trim()) return;
      setLoading(true);
      setSearched(true);
      try {
        const filterObject: any = {
          keywords: kw.replace(/\s+/g, "+"),
          langcode: "en",
          page: p - 1,
          sort_by: "publication_date",
          sort_order: sort === "oldest" ? "asc" : "desc",
        };
        if (type) filterObject.type = type;

        const payload = UnepSearchQuery(filterObject);
        const { data } = await axios.post("/api/search", payload);
        const result = data?.results?.[0];
        setHits(result?.hits?.hits ?? []);
        setTotal(result?.hits?.total?.value ?? 0);
      } catch {
        setHits([]);
        setTotal(0);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const handleSearch = () => {
    setPage(1);
    runSearch(query, activeType, sortBy, 1);
  };

  const handleTypeToggle = (value: string) => {
    const next = activeType === value ? "" : value;
    setActiveType(next);
    if (searched) {
      setPage(1);
      runSearch(query, next, sortBy, 1);
    }
  };

  const handleSort = (value: string) => {
    setSortBy(value);
    if (searched) {
      setPage(1);
      runSearch(query, activeType, value, 1);
    }
  };

  const handlePage = (p: number) => {
    setPage(p);
    runSearch(query, activeType, sortBy, p);
  };

  const totalPages = Math.min(Math.ceil(total / PAGE_SIZE), 2000);

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "";
    const d = new Date(Number(dateStr) * 1000 || dateStr);
    return d.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const typeLabel = (src: Hit["_source"]) =>
    src.content_type ?? src.type ?? "Article";
  const dotColor = (src: Hit["_source"]) =>
    TYPE_COLORS[src.content_type ?? src.type ?? ""] ?? TYPE_COLORS.default;
  const snippet = (src: Hit["_source"]) =>
    src.field_summary ?? src.body?.replace(/<[^>]+>/g, "").slice(0, 160) ?? "";

  return (
    <>
      <Head>
        <title>Keyword Search — UNEP Knowledge</title>
      </Head>

      <div className="kb-root">
        <KnowledgeNav />

        <div className="kb-wrap">
          {/* ── Single centred column ── */}
          <div className="kb-summary-hero">
            <div className="kb-eyebrow" style={{ textAlign: "center" }}>
              01 — Keyword Search
            </div>
            <h1
              className="kb-h1"
              style={{ textAlign: "center", marginBottom: 10 }}
            >
              Find exactly <em>what you need.</em>
            </h1>
            <p
              className="kb-sub"
              style={{
                textAlign: "center",
                maxWidth: 480,
                margin: "0 auto 32px",
              }}
            >
              Search across 10,000+ publications, speeches, press releases, and
              reports. Filter by type and date to surface precisely the right
              document.
            </p>

            {/* Search box */}
            <div className="kb-search-box">
              <div className="kb-search-top">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="#bbb"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <circle cx="8.5" cy="8.5" r="5.5" />
                  <line x1="13" y1="13" x2="18" y2="18" />
                </svg>
                <input
                  className="kb-search-input"
                  placeholder="e.g. climate policy Europe 2025…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                />
                <button className="kb-btn-primary" onClick={handleSearch}>
                  Search
                </button>
              </div>

              <div className="kb-divider" />

              <div className="kb-filters">
                <span className="kb-filter-label">Type:</span>
                {TYPE_FILTERS.map(({ label, value }) => (
                  <button
                    key={value}
                    className={`kb-tag${activeType === value ? " on" : ""}`}
                    onClick={() => handleTypeToggle(value)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {searched && (
                <div className="kb-search-meta">
                  <span className="kb-search-meta-left">
                    {loading
                      ? "Searching…"
                      : `Showing ${(page - 1) * PAGE_SIZE + 1}–${Math.min(
                          page * PAGE_SIZE,
                          total
                        )} of ${total.toLocaleString()} records`}
                  </span>
                  <select
                    className="kb-sort-select"
                    value={sortBy}
                    onChange={(e) => handleSort(e.target.value)}
                  >
                    <option value="relevance">Relevance</option>
                    <option value="newest">Newest first</option>
                    <option value="oldest">Oldest first</option>
                  </select>
                </div>
              )}
            </div>

            {/* Loading skeleton */}
            {loading && (
              <div className="kb-results-list">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="kb-result-row" style={{ gap: 12 }}>
                    <div
                      className="kb-skeleton"
                      style={{
                        width: 6,
                        height: 6,
                        marginTop: 6,
                        borderRadius: "50%",
                        flexShrink: 0,
                      }}
                    />
                    <div
                      style={{
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                        gap: 6,
                      }}
                    >
                      <div
                        className="kb-skeleton"
                        style={{ height: 10, width: "30%" }}
                      />
                      <div
                        className="kb-skeleton"
                        style={{ height: 13, width: "80%" }}
                      />
                      <div
                        className="kb-skeleton"
                        style={{ height: 11, width: "60%" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Empty state */}
            {!loading && searched && hits.length === 0 && (
              <div
                style={{
                  background: "#fff",
                  borderRadius: 16,
                  padding: "32px 24px",
                  border: "0.5px solid rgba(0,0,0,0.09)",
                  textAlign: "center",
                  color: "#bbb",
                  fontSize: 13,
                }}
              >
                No results found. Try different keywords.
              </div>
            )}

            {/* Results */}
            {!loading && hits.length > 0 && (
              <>
                <div className="kb-results-list">
                  {hits.map((hit, i) => (
                    <a
                      key={i}
                      className="kb-result-row"
                      href={hit._source.url ?? "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <div
                        className="kb-rr-dot"
                        style={{ background: dotColor(hit._source) }}
                      />
                      <div className="kb-rr-body">
                        <div className="kb-rr-type">
                          {typeLabel(hit._source)}
                        </div>
                        <div className="kb-rr-title">
                          {hit._source.title ?? "Untitled"}
                        </div>
                        <div className="kb-rr-snippet">
                          {snippet(hit._source)}
                        </div>
                        <div className="kb-rr-date">
                          {formatDate(hit._source.created)}
                        </div>
                      </div>
                      <span className="kb-rr-arrow">→</span>
                    </a>
                  ))}
                </div>

                <div className="kb-pagination">
                  <span className="kb-pag-info">
                    Page {page} of {totalPages.toLocaleString()}
                  </span>
                  <div className="kb-pag-btns">
                    {page > 1 && (
                      <button
                        className="kb-pag-btn"
                        onClick={() => handlePage(page - 1)}
                      >
                        ← Prev
                      </button>
                    )}
                    {[page, page + 1, page + 2]
                      .filter((p) => p >= 1 && p <= totalPages)
                      .map((p) => (
                        <button
                          key={p}
                          className={`kb-pag-btn${p === page ? " active" : ""}`}
                          onClick={() => handlePage(p)}
                        >
                          {p}
                        </button>
                      ))}
                    {page < totalPages && (
                      <button
                        className="kb-pag-btn"
                        onClick={() => handlePage(page + 1)}
                      >
                        Next →
                      </button>
                    )}
                  </div>
                </div>
              </>
            )}

            {/* Cross-links (shown before first search) */}
            {!searched && (
              <div
                style={{
                  marginTop: 24,
                  display: "flex",
                  gap: 8,
                  justifyContent: "center",
                }}
              >
                <Link
                  href="/summary"
                  className="kb-tag"
                  style={{ textDecoration: "none" }}
                >
                  ✦ Try AI Summary →
                </Link>
                <Link
                  href="/chat"
                  className="kb-tag"
                  style={{ textDecoration: "none" }}
                >
                  ✦ Open Research Chat →
                </Link>
              </div>
            )}
          </div>
        </div>

        <KbFooter />
      </div>
    </>
  );
}

function KbFooter() {
  return (
    <>
      <footer className="kb-footer">
        <div>
          <div className="kb-ft-brand">
            UNEP <span>Knowledge</span>
          </div>
          <div className="kb-ft-tag">
            Research at the speed
            <br />
            of curiosity.
          </div>
        </div>
        <div className="kb-ft-col">
          <h5>Navigate</h5>
          <ul>
            <li>
              <Link href="/search">Search</Link>
            </li>
            <li>
              <Link href="/summary">AI Summary</Link>
            </li>
            <li>
              <Link href="/chat">Chat</Link>
            </li>
          </ul>
        </div>
        <div className="kb-ft-col">
          <h5>Platform</h5>
          <ul>
            <li>
              <Link href="/resources">Classic search</Link>
            </li>
            <li>
              <a href="#">API access</a>
            </li>
            <li>
              <a href="#">Embed search</a>
            </li>
          </ul>
        </div>
        <div className="kb-ft-col">
          <h5>Legal</h5>
          <ul>
            <li>
              <a href="#">Privacy policy</a>
            </li>
            <li>
              <a href="#">Terms of use</a>
            </li>
            <li>
              <a href="#">Contact</a>
            </li>
          </ul>
        </div>
      </footer>
      <div className="kb-footer-bar">
        <span>© {new Date().getFullYear()} UNEP Knowledge Platform.</span>
        <span>Built for researchers, policymakers, and curious minds.</span>
      </div>
    </>
  );
}
