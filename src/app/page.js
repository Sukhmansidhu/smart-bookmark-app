'use client';

import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function Home() {
  const [user, setUser] = useState(null);
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
    });

    const { data: { subscription } } =
      supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ?? null);
      });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (user) fetchBookmarks();
  }, [user]);

  useEffect(() => {
    if (!user) return;

    const channel = supabase
      .channel('realtime-bookmarks')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'bookmarks' },
        () => fetchBookmarks()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  const signInWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin },
    });
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setBookmarks([]);
  };

  const fetchBookmarks = async () => {
    const { data } = await supabase
      .from('bookmarks')
      .select('*')
      .order('created_at', { ascending: false });

    setBookmarks(data || []);
  };

  const addBookmark = async () => {
    if (!title || !url) return;

    const temp = {
      id: crypto.randomUUID(),
      title,
      url,
      user_id: user.id,
      created_at: new Date().toISOString(),
    };

    setBookmarks((prev) => [temp, ...prev]);
    setTitle('');
    setUrl('');

    const { data } = await supabase
      .from('bookmarks')
      .insert({ title, url, user_id: user.id })
      .select()
      .single();

    if (data) {
      setBookmarks((prev) =>
        prev.map((b) => (b.id === temp.id ? data : b))
      );
    }
  };

  const deleteBookmark = async (id) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== id));
    await supabase.from('bookmarks').delete().eq('id', id);
  };

  if (!user) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-6 rounded-lg shadow w-full max-w-sm">
          <h1 className="text-xl text-gray-600 font-semibold mb-4 text-center">
            Smart Bookmark App
          </h1>
          <button
            onClick={signInWithGoogle}
            className="w-full bg-black text-white py-2 rounded hover:opacity-90"
          >
            Sign in with Google
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-xl mx-auto bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl text-gray-600 font-semibold">My Bookmarks</h1>
          <button
            onClick={signOut}
           className="text-lg font-bold text-gray-600 hover:text-black underline underline-offset-4 transition"
          >
            Logout
          </button>
        </div>

        <div className="mb-6">
     <label className="block text-4xl font-semibold text-blue-700 underline decoration-2 decoration-blue-700 mb-4">
  Smart BookMark App
</label>
<label className='block text-gray-600 text-2xl font-medium mb-1'>Enter BookMark Title : </label>
<input
  className="w-full border border-gray-600 text-gray-900 rounded px-3 py-2 mb-4
             focus:outline-none focus:ring-1 focus:ring-blue-500
             placeholder-gray-400"
  placeholder="Enter bookmark title"
  value={title}
  onChange={(e) => setTitle(e.target.value)}
/>

<label className="block text-gray-600 text-2xl font-medium mb-1">
  Bookmark URL :
</label>
<input
  className="w-full border border-gray-600 text-gray-900 rounded px-3 py-2 mb-4
             focus:outline-none focus:ring-1 focus:ring-blue-500
             placeholder-gray-400"
  placeholder="https://example.com"
  value={url}
  onChange={(e) => setUrl(e.target.value)}
/>
          <button
            onClick={addBookmark}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Add Bookmark
          </button>
        </div>

        {bookmarks.length === 0 ? (
          <p className="text-center text-gray-500">
            No bookmarks added yet
          </p>
        ) : (
          <ul className="space-y-3">
            {bookmarks.map((b) => (
              <li
                key={b.id}
                className="border-gray-600 border rounded px-4 py-3 flex justify-between items-center"
              >
                <a
                  href={b.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline break-all"
                >
                  {b.title}
                </a>
                <button
                  onClick={() => deleteBookmark(b.id)}
                  className="text-red-500 text-sm hover:underline"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}