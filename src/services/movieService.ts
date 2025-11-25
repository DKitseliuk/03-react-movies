import axios from 'axios';
import type { Movie } from '../types/movie';

interface MoviesHttpResponse {
  results: Movie[];
}

const API_KEY = import.meta.env.VITE_TMDB_TOKEN;

const axiosInstance = axios.create({
  baseURL: 'https://api.themoviedb.org',
  headers: {
    Authorization: `Bearer ${API_KEY}`,
  },
});

const SEARCH_URL = '/3/search/movie';

async function fetchMovies(query: string): Promise<Movie[]> {
  if (!query.trim()) return [];

  const params = {
    query,
    include_adult: false,
    language: 'en-US',
  };

  const { data } = await axiosInstance.get<MoviesHttpResponse>(SEARCH_URL, {
    params,
  });
  return data.results;
}

export { fetchMovies };
