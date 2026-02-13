Smart Bookmark App

A simple bookmark manager built with Next.js (App Router), Supabase, and Tailwind CSS.

Features
	•	Google OAuth login (no email/password)
	•	Add bookmarks (title + URL)
	•	Bookmarks are private to each user
	•	Real-time updates across tabs (add/delete without refresh)
	•	Delete own bookmarks
	•	Deployed on Vercel

Tech Stack
	•	Next.js (App Router)
	•	Supabase (Auth, Database, Realtime)
	•	Tailwind CSS
	•	Vercel

⸻

Problems Faced & How I Solved Them

1. Google OAuth redirect errors (redirect_uri_mismatch)

Problem:
Google login failed with redirect_uri_mismatch and OAuth policy errors.

Solution:
	•	Added the correct Supabase callback URL in Google Cloud Console: