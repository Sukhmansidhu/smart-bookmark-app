# Smart Bookmark App

A simple bookmark manager built as part of a screening assignment.

Live App: https://smart-bookmark-app-dusky.vercel.app  
GitHub Repo: https://github.com/Sukhmansidhu/smart-bookmark-app

---

## Features

- Google OAuth login (no email/password)
- Add bookmarks (title + URL)
- Bookmarks are private to each user
- Delete own bookmarks
- Bookmark list updates in real time (across tabs)
- Deployed on Vercel

---

## Tech Stack

- Next.js (App Router)
- Supabase (Auth, Database, Realtime)
- Tailwind CSS
- Vercel

---

## Environment Variables

The app uses Supabase credentials stored in environment variables:

```
NEXT_PUBLIC_SUPABASE_URL=https://dnlshrkrhroqjgjkcsds.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_yni-ZqlyKsq20Dhi0HNrDg_wafVQOHB
```

---

## Problems Faced & How I Solved Them

### 1. Google OAuth redirect errors (redirect_uri_mismatch)
**Problem:**  
Google login was failing with redirect URI mismatch and DNS errors.

**Solution:**  
- Corrected the Supabase project URL format
- Added the exact callback URL in Google Cloud Console:
  ```
  https://dnlshrkrhroqjgjkcsds.supabase.co/auth/v1/callback
  ```
- Set Site URL and Redirect URLs correctly in Supabase Authentication settings
- Used `redirectTo` explicitly in `signInWithOAuth`

---

### 2. Bookmarks visible to all users
**Problem:**  
Initially, all users could see all bookmarks.

**Solution:**  
- Enabled Row Level Security (RLS) on the `bookmarks` table
- Added RLS policies so users can only:
  - Select their own bookmarks
  - Insert their own bookmarks
  - Delete their own bookmarks

---

### 3. Bookmark list not updating instantly
**Problem:**  
After adding or deleting a bookmark, updates appeared only after switching tabs or refreshing.

**Solution:**  
- Used Supabase Realtime subscriptions on the `bookmarks` table
- Also triggered a local fetch immediately after insert/delete to ensure same-tab instant updates

This ensured:
- Instant updates in the same tab
- Real-time sync across multiple tabs

---

### 4. Deployment environment issues
**Problem:**  
App worked locally but failed after deployment.

**Solution:**  
- Added Supabase environment variables in Vercel dashboard
- Redeployed the project
- Verified Google OAuth worked with the live domain

---

## Final Status

- All assignment requirements completed
- App is fully functional and deployed
- Google OAuth, privacy, real-time updates, and UI are working correctly

---

Thank you for reviewing the assignment.