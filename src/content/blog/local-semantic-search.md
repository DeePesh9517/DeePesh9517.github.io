---
title: "Local semantic search, without the jargon fog"
description: "A casual walkthrough of what semantic search actually is, how a tiny offline-first version works, and where the optional API backend fits."
pubDate: 2026-12-07
heroImage: ../../assets/blog/semantic-search-pipeline.jpg
---

If keyword search is “find these exact words,” semantic search is closer to “find the bit that *means* this.”

That sounds fancy. The implementation does not have to be.

I built a small offline-first toolkit for searching your own markdown/text notes. Default path: local embeddings. Optional path: an OpenAI-compatible embeddings API. No chat UI. No agents. Just retrieval.

![Pipeline from notes to search hits](/blog/local-semantic-search/pipeline.jpg)

## The core idea in plain English

You take a pile of notes, split them into chunks, turn each chunk into a vector (an embedding), and store those vectors.

When you ask a question, you embed the question the same way, then find the chunk vectors that sit closest to it.

![Query landing near similar chunks in embedding space](/blog/local-semantic-search/embeddings.jpg)

That “closest” part is usually cosine similarity. If vectors are L2-normalized, a dot product is enough.

Classic information retrieval has been ranking documents for a long time. Dense embedding search is one modern way to do the ranking step when meaning matters more than exact tokens.<sup>1</sup>

## What the repo actually does

The flow is boring on purpose:

1. Load `.md` / `.txt` files
2. Chunk them
3. Embed the chunks
4. Save `vectors.npy` + `index.json`
5. Embed the query and rank

### 1) Chunking

We prefer paragraph boundaries, then fall back to windows with overlap so sentences near a cut don’t vanish.

```python
chunks = chunk_text(text, chunk_size=600, overlap=100)
```

Chunk size is a product choice, not a sacred constant. Too big and the answer gets buried. Too small and you lose context. Same tradeoff shows up in retrieval-augmented generation systems, where chunking is part of the retrieval design.<sup>2</sup>

### 2) Embeddings: local first, API if you want

![Local offline embeddings versus optional API embeddings](/blog/local-semantic-search/offline-vs-api.jpg)

There are three backends:

- **`local`** — sentence-transformers model on your machine (default quality path)
- **`api`** — OpenAI-compatible `/embeddings` endpoint
- **`hashing`** — tiny deterministic embedder for tests / first smoke runs

The local path uses a Sentence Transformers model such as `all-MiniLM-L6-v2`. Sentence Transformers is a widely used framework for turning sentences into dense vectors.<sup>3</sup>

The API path is intentionally thin: send texts, get vectors back, normalize them. OpenAI’s embeddings API (and compatible servers) expose that shape over HTTP.<sup>4</sup>

```python
embedder = create_embedder("local")   # or "api" / "hashing"
vectors = embedder.embed(["how do offline embeddings work?"])
```

### 3) Search

Once everything is normalized, search is basically:

```python
query_vec = embedder.embed([query])[0]
scores = index.vectors @ query_vec
# then take top-k
```

That’s it. No vector database service in v1. A NumPy matrix is enough to learn the shape of the problem.

## Try it

```bash
git clone https://github.com/DeePesh9517/local-semantic-search
cd local-semantic-search
python -m venv .venv && source .venv/bin/activate
pip install -e ".[local,dev]"

semantic-search index --docs sample_docs --out .semantic_index --backend local
semantic-search search "offline embeddings for private notes" --index .semantic_index
```

Need a no-download smoke test?

```bash
semantic-search index --docs sample_docs --out .semantic_index --backend hashing
semantic-search search "chunk size and overlap" --index .semantic_index --backend hashing
```

## Why start here before “full RAG”

RAG adds generation on top of retrieval. If retrieval is messy, the generator just sounds confident about the wrong passage.

So this project stops at search. Get chunking, embeddings, and ranking right first. Then you can grow it into grounded answering later.

## GitHub

Code, sample docs, and CLI:

**[https://github.com/DeePesh9517/local-semantic-search](https://github.com/DeePesh9517/local-semantic-search)**

---

### Sources

1. Manning, C. D., Raghavan, P., & Schütze, H. (2008). *Introduction to Information Retrieval*. Cambridge University Press. https://nlp.stanford.edu/IR-book/
2. Lewis, P., et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. *NeurIPS*. https://arxiv.org/abs/2005.11401
3. Reimers, N., & Gurevych, I. (2019). Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks. *EMNLP*. https://arxiv.org/abs/1908.10084 — and the Sentence Transformers docs: https://www.sbert.net/
4. OpenAI. *Embeddings* API reference. https://platform.openai.com/docs/guides/embeddings
