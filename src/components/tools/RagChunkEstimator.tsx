import { useMemo, useState } from "react";

export function RagChunkEstimator() {
  const [characters, setCharacters] = useState(50000);
  const [chunkSize, setChunkSize] = useState(1000);
  const [overlap, setOverlap] = useState(150);
  const estimate = useMemo(() => {
    const step = chunkSize - overlap;
    if (characters < 1 || chunkSize < 1 || overlap < 0 || step < 1) return null;
    return Math.max(1, Math.ceil(Math.max(0, characters - overlap) / step));
  }, [characters, chunkSize, overlap]);
  return <main className="content-page"><nav className="content-breadcrumb" aria-label="Breadcrumb"><a href="/">Portfolio</a><span aria-hidden="true">/</span><span>RAG chunk estimator</span></nav><header><p className="content-kicker">Free local tool</p><h1>RAG chunk-count estimator</h1><p>Estimate how many overlapping text chunks a document will produce before embedding.</p></header><section className="estimator" aria-labelledby="estimator-heading"><h2 id="estimator-heading">Document settings</h2><label>Document characters<input type="number" min="1" value={characters} onChange={(event) => setCharacters(Number(event.target.value))} /></label><label>Chunk size in characters<input type="number" min="1" value={chunkSize} onChange={(event) => setChunkSize(Number(event.target.value))} /></label><label>Overlap in characters<input type="number" min="0" value={overlap} onChange={(event) => setOverlap(Number(event.target.value))} /></label><output aria-live="polite">{estimate === null ? "Chunk size must be larger than overlap, and all values must be valid." : `Estimated chunks: ${estimate.toLocaleString()}`}</output><p>The estimate uses <code>ceil((characters − overlap) ÷ (chunk size − overlap))</code>. Real parsers may produce a different count when they preserve headings, pages, tables, or semantic boundaries.</p></section><p><a href="/insights/rag-pipelines/chunking-strategies">Read the chunking strategy guide</a>.</p></main>;
}
