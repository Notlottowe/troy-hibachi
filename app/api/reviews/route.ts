// app/api/reviews/route.ts
import { NextResponse } from 'next/server';

// MAGIC CACHE: This tells Next.js to only fetch new data every 2 days (172800 seconds).
// For 48 hours, it will serve a saved copy. Zero API cost, instant loading!
export const revalidate = 172800;

export async function GET() {
  try {
    const PLACE_ID = "ChIJ_9ld0lbtjYgRYZ7EUbTbF48"; 
    const API_KEY = process.env.GOOGLE_PLACES_API_KEY;

    if (!API_KEY) {
      console.error("Missing GOOGLE_PLACES_API_KEY");
      return NextResponse.json({ reviews: [], rating: 0, totalReviews: 0 });
    }

    // Notice we added 'rating' and 'user_ratings_total' to the fields list here!
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${PLACE_ID}&fields=reviews,rating,user_ratings_total&key=${API_KEY}`;
    
    const res = await fetch(url);
    const data = await res.json();

    if (data.status !== "OK") {
      console.error("Google Places Error:", data.error_message || data.status);
      return NextResponse.json({ reviews: [], rating: 0, totalReviews: 0 });
    }

    // We now send back a neat package with all three pieces of information
    return NextResponse.json({
      reviews: data.result.reviews || [],
      rating: data.result.rating || 0,
      totalReviews: data.result.user_ratings_total || 0
    });

  } catch (error) {
    console.error("Fatal Fetch Error:", error);
    return NextResponse.json({ reviews: [], rating: 0, totalReviews: 0 }); 
  }
}