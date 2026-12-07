---
title: 'What “agentic” actually means in 2026'
description: 'Past the buzzword: tool calling, state contracts, escalation paths and why reliability beats clever demos.'
pubDate: 2026-12-06
---

“Agentic” gets used for almost anything that calls a tool. That looseness makes hiring and architecture conversations harder than they need to be.

## A useful definition

An agentic system plans and acts across steps, with tools, memory of state, and a way to stop or escalate when it is unsure. Chat with a single function call is useful. It is not the same problem as a multi-step workflow that can change business state.

## State contracts matter more than prompts

When parent and child agents hand work to each other, vague state is how you get non-deterministic outcomes. Treat those interfaces like APIs. Name the fields. Validate them. Log them.

## Escalation is a feature

Production agents need a path to a human or a safe fallback. The goal is not endless autonomy. The goal is reliable completion under uncertainty.

## Cost and latency are product constraints

Token spend, retries and time-to-first-action decide whether an agent can live in a customer journey. Optimise those early, not after the first invoice shock.

If a vendor pitch cannot explain tools, state, evaluation and failure modes, it is still a chatbot wearing a new label.
