# AI Agent Tutorial: No-Code Guide - PRD

## Description

A mobile-first, single-page tutorial web app that teaches non-technical professionals how to build their first AI agent in 10 minutes without writing code. Shared via LinkedIn DM to users who comment "AGENT" on the carousel post.

## Goals

- Deliver a polished, shareable tutorial that converts LinkedIn commenters into followers
- Load in under 2 seconds on mobile (most LinkedIn traffic is mobile)
- Provide copy-to-clipboard prompt templates so users can take immediate action
- Drive traffic back to the LinkedIn profile with clear CTAs

## Primary Users

Non-technical LinkedIn professionals (product managers, marketers, founders, consultants) who are curious about AI agents but assume they need to code. They want a fast, practical guide they can follow today.

## Key Features

1. **Hero section** - Hook headline, reading time badge, scroll indicator
2. **6-step tutorial** - Animated step cards that appear on scroll, each with explanation, examples, and tips
3. **Copy-to-clipboard prompts** - Role definition template, workflow template, and agent blueprint. Click to copy with visual feedback
4. **Tool comparison cards** - Visual grid of no-code tools (CrewAI, n8n, Make.com, Claude Code) with tags and descriptions
5. **Agent pattern gallery** - Grid showing 6 use cases (email triage, meeting prep, content research, data analysis, lead qualification, learning assistant)
6. **CTA section** - Follow button linking to LinkedIn profile, share-friendly design

## User Stories

- As a LinkedIn user, I want a clear step-by-step guide so that I can build an AI agent without coding experience
- As a busy professional, I want copy-paste prompt templates so that I can start building immediately without writing from scratch
- As a mobile user, I want the tutorial to load fast and be easy to scroll so that I can read it on my phone
- As someone exploring AI tools, I want tool comparisons so that I can pick the right platform for my skill level

## Tech Stack

- Frontend: Next.js (App Router, TypeScript)
- Styling: Tailwind CSS
- Animations: CSS animations + Intersection Observer for scroll reveals
- Deployment: Vercel
- No backend needed (static site)

## Design Direction

- Dark navy background (#0F172A) with bright green (#10B981) accents
- Clean, modern, tech aesthetic
- Mobile-first responsive layout
- Smooth scroll animations
- Monospace font for prompt/code blocks
