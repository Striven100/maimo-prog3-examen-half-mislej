'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import Image from 'next/image';
import Link from 'next/link';

const IMAGE_BASE = 'https://image.tmdb.org/t/p/original'

export default function MovieDetail({ movie, id }) {
  const [movieDetail, setMovieDetail] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false)

  const API_URL = `https://api.themoviedb.org/3/movie/${id}?api_key=eb7e3fd7272143562cec959061b5eb32`;

  useEffect(() => {
    const fetchMovieDetail = async () => {
      setLoading(true)
      try {
        const response = await axios.get(API_URL)
        setMovieDetail(response.data)
      } catch (err) {
        console.error('MI ERROR', err)
        setError(true)
      } finally {
        setLoading(false)
      }      
    }
    fetchMovieDetail();
   
  }, [id]);

  return (
  <div>
      {loading && <p className="text-white">Loading...</p>}
      {error && <p className="text-red-500">HUBO UN ERROR</p>}
      {!loading && movieDetail && (
        <div className="min-h-screen flex flex-col bg-gray-900 text-white">
          <div className="flex flex-col md:flex-row items-start gap-6 mt-15 ml-20 mb-10 mt-10">
            <div className="md:w-1/3 flex-shrink-0">
              <Image
                src={`${IMAGE_BASE}${movieDetail.poster_path}`}
                alt={`${movieDetail.title} poster`}
                width={300}
                height={450}
                className="rounded-lg object-cover"
              />
            </div>
            <div className="md:flex-1 space-y-6">
              <div className="flex items-center gap-4">
                <h1 className="text-4xl font-bold truncate">{movieDetail.title}</h1>
              </div>
              <p className="text-gray-300">{movieDetail.tagline}</p>
              <p className="text-lg leading-relaxed">{movieDetail.overview}</p>
              <div className="flex flex-wrap gap-4">
                <span className="px-3 py-1 bg-blue-600 rounded-full text-sm">🗓️ {movieDetail.release_date}</span>
                <span className="px-3 py-1 bg-green-600 rounded-full text-sm">⭐ {movieDetail.vote_average}</span>
                {movieDetail.genres.map(g => (
                  <span key={g.id} className="px-3 py-1 bg-gray-700 rounded-full text-sm">{g.name}</span>
                ))}
              </div>
              <Link
                href="/"
                className="inline-block mt-8 px-6 py-2 bg-yellow-500 rounded-lg font-medium text-black hover:bg-yellow-600 transition-colors"
              >
                Volver al inicio
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
