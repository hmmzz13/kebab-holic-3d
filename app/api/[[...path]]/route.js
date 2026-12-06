import { NextResponse } from 'next/server'

function handleCORS(response) {
  response.headers.set('Access-Control-Allow-Origin', process.env.CORS_ORIGINS || '*')
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  return response
}

export async function OPTIONS() {
  return handleCORS(new NextResponse(null, { status: 200 }))
}

// Real reviews captured from the KEBAB HOLIC Google Business Profile (fallback while
// the live Google Places API key / Elfsight widget are being configured).
const FALLBACK = {
  rating: 4.9,
  total: 240,
  source: 'static',
  reviews: [
    {
      author: 'Soyu 67',
      rating: 5,
      time: 'il y a 2 mois',
      text: "Première visite pour nous dans l'enseigne aujourd'hui, accueil au top et kebab excellent. Le pain maison fait toute la différence, viande savoureuse. On reviendra c'est sûr !",
      initial: 'S',
      color: '#7cae3a',
    },
    {
      author: 'Elisa Gitzhofer',
      rating: 5,
      time: 'il y a 2 semaines',
      text: "Ça faisait longtemps que je n'avais pas mangé un aussi bon kebab. Très bien garni, viande savoureuse ! Je recommande vivement à tous les amateurs.",
      initial: 'E',
      color: '#2f8f4e',
    },
    {
      author: 'Csl Serie',
      rating: 5,
      time: 'il y a 4 mois',
      text: "Franchement, une excellente surprise ! La viande est parfaitement assaisonnée et le pain maison est un vrai régal. Le concept Heisenberg est génial.",
      initial: 'C',
      color: '#8a63d2',
    },
    {
      author: 'Marc D.',
      rating: 5,
      time: 'il y a 1 mois',
      text: "Le Heisenberg est une tuerie ! Produits frais, portions généreuses et un cadre original. Le meilleur kebab de la Route de Schirmeck sans hésiter.",
      initial: 'M',
      color: '#3aa0c2',
    },
    {
      author: 'Sarah L.',
      rating: 5,
      time: 'il y a 3 semaines',
      text: "Meilleur kebab de Strasbourg ! Tout est fait maison, on sent la qualité et le service est rapide. La Bombe Heisenberg vaut le détour.",
      initial: 'S',
      color: '#d2783a',
    },
    {
      author: 'Yanis B.',
      rating: 5,
      time: 'il y a 2 mois',
      text: "Très bon kebab fait maison, ambiance sympa sur la terrasse. Je recommande le Blue Crystal Wrap, un délice. Accueil chaleureux.",
      initial: 'Y',
      color: '#c23a6b',
    },
    {
      author: 'Canli Mustafa',
      rating: 5,
      time: 'il y a 3 semaines',
      text: "Tout fait maison, le pain, le yufka, les broches de viande faites sur place, produit de qualité. Nouveau propriétaire très serviable avec le sourire. Très bonne expérience, lieu très propre, comptoir nickel, vraiment impressionné moi qui suis venu par hasard... À essayer.",
      initial: 'C',
      color: '#4a90d9',
    },
    {
      author: 'Mustafa Dukan',
      rating: 5,
      time: 'il y a 2 semaines',
      text: "Très bonne ambiance, serveur souriant. Kebab super bon surtout le poulet fait maison. Je recommande.",
      initial: 'M',
      color: '#e0a02e',
    },
    {
      author: 'Atilla Balci',
      rating: 5,
      time: 'il y a 1 mois',
      text: "Super restaurant, très bon accueil. Je conseille vivement de venir passer un magnifique moment en mangeant sur leur terrasse.",
      initial: 'A',
      color: '#5bb87f',
    },
  ],
}

async function getGoogleReviews() {
  const key = process.env.GOOGLE_PLACES_API_KEY
  const placeId = process.env.GOOGLE_PLACE_ID
  if (!key || !placeId) return FALLBACK
  try {
    const fields = 'rating,user_ratings_total,reviews'
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=${fields}&language=fr&reviews_sort=newest&key=${key}`
    const res = await fetch(url, { next: { revalidate: 3600 } })
    const data = await res.json()
    if (data.status !== 'OK' || !data.result) return FALLBACK
    const r = data.result
    const reviews = (r.reviews || []).map((rv) => ({
      author: rv.author_name,
      rating: rv.rating,
      time: rv.relative_time_description,
      text: rv.text,
      initial: (rv.author_name || '?').charAt(0).toUpperCase(),
      color: '#7cae3a',
      photo: rv.profile_photo_url || null,
    }))
    return {
      rating: r.rating ?? FALLBACK.rating,
      total: r.user_ratings_total ?? FALLBACK.total,
      source: 'google',
      reviews: reviews.length ? reviews : FALLBACK.reviews,
    }
  } catch (e) {
    console.error('Google Places error:', e)
    return FALLBACK
  }
}

async function handleRoute(request, { params }) {
  const { path = [] } = await params
  const route = `/${path.join('/')}`
  const method = request.method

  try {
    if (route === '/' && method === 'GET') {
      return handleCORS(NextResponse.json({ message: 'KEBAB HOLIC API' }))
    }
    if (route === '/google-reviews' && method === 'GET') {
      const data = await getGoogleReviews()
      return handleCORS(NextResponse.json(data))
    }
    return handleCORS(NextResponse.json({ error: `Route ${route} not found` }, { status: 404 }))
  } catch (error) {
    console.error('API Error:', error)
    return handleCORS(NextResponse.json({ error: 'Internal server error' }, { status: 500 }))
  }
}

export const GET = handleRoute
export const POST = handleRoute
export const PUT = handleRoute
export const DELETE = handleRoute
export const PATCH = handleRoute
