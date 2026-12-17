import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const clientId = process.env.SPOTIFY_CLIENT_ID?.trim();
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET?.trim();
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN?.trim();

  if (!clientId || !clientSecret || !refreshToken) {
    return NextResponse.json(
      { error: 'Missing Spotify environment variables', nowPlaying: null, topTracks: [] },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

  try {
    const tokenRes = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${basic}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'refresh_token',
        refresh_token: refreshToken,
      }),
      cache: 'no-store',
    });

    const tokenData = await tokenRes.json();

    if (!tokenRes.ok || !tokenData.access_token) {
      return NextResponse.json(
        {
          error: 'Failed to refresh Spotify token',
          details: tokenData,
          nowPlaying: null,
          topTracks: [],
        },
        { status: tokenRes.status || 500, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    const headers = { Authorization: `Bearer ${tokenData.access_token}` };

    const [nowPlayingRes, shortTermRes] = await Promise.all([
      fetch('https://api.spotify.com/v1/me/player/currently-playing', {
        headers,
        cache: 'no-store',
      }),
      fetch('https://api.spotify.com/v1/me/top/tracks?limit=5&time_range=short_term', {
        headers,
        cache: 'no-store',
      }),
    ]);

    let nowPlaying = null;
    if (nowPlayingRes.status === 200) {
      const nowPlayingJson = await nowPlayingRes.json();
      nowPlaying = nowPlayingJson?.item ?? null;
    }

    let topTracks = [];
    let tracksError = null;

    if (shortTermRes.ok) {
      const shortTermJson = await shortTermRes.json();
      topTracks = shortTermJson?.items ?? [];

      // Fallback to medium_term if no tracks in the past 4 weeks
      if (topTracks.length === 0) {
        const mediumTermRes = await fetch(
          'https://api.spotify.com/v1/me/top/tracks?limit=5&time_range=medium_term',
          { headers, cache: 'no-store' }
        );
        if (mediumTermRes.ok) {
          const mediumTermJson = await mediumTermRes.json();
          topTracks = mediumTermJson?.items ?? [];
        }
      }
    } else {
      tracksError = {
        status: shortTermRes.status,
        body: await shortTermRes.text(),
      };
    }

    return NextResponse.json(
      {
        nowPlaying,
        topTracks,
        ...(tracksError ? { tracksError } : {}),
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    console.error('Error fetching Spotify data:', error);
    return NextResponse.json(
      { error: 'Error fetching Spotify data', nowPlaying: null, topTracks: [] },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}