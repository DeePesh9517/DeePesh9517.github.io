---
title: 'How RAG systems fail in production'
description: 'The boring failure modes that show up after the demo: retrieval quality, chunking, access control and evaluation.'
pubDate: 2026-12-05
---

A RAG demo can look sharp and still fail the week after launch. The usual cause is not the model. It is the path between a user question and the evidence the system retrieves.

## Retrieval is the product

If the wrong chunks come back, a stronger model will still invent a confident answer. Measure recall on real questions. Keep a small golden set of queries with expected source documents and check it on every change.

## Chunking is a design choice

Large chunks keep context but bury the answer. Tiny chunks look precise but lose meaning. Start with a strategy that matches how people ask questions, then tune with evaluation instead of vibes.

## Access control belongs in the path

Enterprise knowledge is not a flat public corpus. Permissions, tenant boundaries and stale documents all belong in the retrieval design. Treat them as first-class, not a later hardening pass.

## Evaluate faithfulness

Fluency is easy. Faithfulness is harder. Score whether answers stay grounded in retrieved evidence, and fail the build when they do not.

The industry will keep shipping new embedding models and agent wrappers. The teams that win will still be the ones who can explain, measure and repair the retrieval loop.
