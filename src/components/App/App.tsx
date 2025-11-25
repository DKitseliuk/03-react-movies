import { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import SearchBar from '../SearchBar/SearchBar';
import MovieGrid from '../MovieGrid/MovieGrid';
import Loader from '../Loader/Loader';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import MovieModal from '../MovieModal/MovieModal';
import { fetchMovies } from '../../services/movieService';
import type { Movie } from '../../types/movie';

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  function openMovieModal(movie: Movie): void {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  }

  function closeMovieModal(): void {
    setSelectedMovie(null);
    setIsModalOpen(false);
  }

  async function onSubmit(query: string): Promise<void> {
    try {
      setMovies([]);
      setIsError(false);
      setIsLoading(true);

      const moviesArr = await fetchMovies(query);

      if (moviesArr.length === 0)
        toast.error('No movies found for your request.', {
          duration: 2000,
          position: 'top-center',
        });

      setMovies(moviesArr);
    } catch {
      setIsError(true);
      setMovies([]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <Toaster />
      <SearchBar onSubmit={onSubmit} />
      {isLoading && <Loader />}
      {isError && <ErrorMessage />}
      {movies.length > 0 && (
        <MovieGrid movies={movies} onSelected={openMovieModal} />
      )}
      {isModalOpen && selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={closeMovieModal} />
      )}
    </>
  );
}

export default App;
