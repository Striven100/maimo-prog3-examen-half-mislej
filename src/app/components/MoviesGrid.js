import Card from '@/app/components/Card';

export default function MoviesGrid({ movies, loading, id }) {
  return (
    <div className='grid'>
      <Card movies={movies} id={id} />
    </div>
  );
}
