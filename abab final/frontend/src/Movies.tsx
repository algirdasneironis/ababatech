import { useEffect, useState } from 'react';
import { apiGet, apiPost } from './api';

type Movie = { id: number; title: string; director: string };

export default function Movies({
  token,
  username,
  onLogout,
}: {
  token: string;
  username: string;
  onLogout: () => void;
}) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('');

  const [title, setTitle] = useState('');
  const [director, setDirector] = useState('');
  const [error, setError] = useState('');

  const [showCat, setShowCat] = useState(false);
  const [showGuess, setShowGuess] = useState(false);
const [guess, setGuess] = useState('');
const [guessResult, setGuessResult] = useState('');

  async function loadMovies() {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (sort) params.set('sort', sort);
    const data = await apiGet('/movies?' + params.toString(), token);
    setMovies(data);
  }

  useEffect(() => {
    loadMovies();
  }, [search, sort]);
//rimciausia uzduoties dalys 
function checkGuess() {
  const favorite = 'kaciuks';
  if (guess.trim().toLowerCase() === favorite) {
    setGuessResult('Teisingai =^.^=');
  } else {
    setGuessResult('Neteisingai :(');
  }
}

  async function addMovie() {
    setError('');
    if (!title || !director) {
      setError('Please fill in both title and director');
      return;
    }
    try {
      await apiPost('/movies', { title, director }, token);
      setTitle('');
      setDirector('');
      loadMovies();
    } catch (e: any) {
      setError(e.message);
    }
  }

  return (
    <div className="container">
      <div className="topbar">
     <button className="link" onClick={onLogout}>Log out</button>
      </div>

      <div className="card">
        <h1>My Favorite Movies</h1>

        <div className="row" style={{ marginBottom: 16 }}>
          <input
            placeholder="Search by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="">Sort...</option>
            <option value="asc">Title A to Z</option>
            <option value="desc">Title Z to A</option>
          </select>
        </div>

        {movies.length === 0 && <p>No movies found.</p>}

        {movies.map((m) => (
          <div className="movie" key={m.id}>
            <div>
              <div className="movie-title">{m.title}</div>
              <div className="movie-director">{m.director}</div>
            </div>
            {m.title === 'kaciuks' && (
              <button onClick={() => setShowCat(true)}>More info</button>
            )}
          </div>
        ))}

        <h3 style={{ marginTop: 24 }}>Add a movie</h3>
        {error && <div className="error">{error}</div>}
        <div className="row" style={{ marginBottom: 12 }}>
          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            placeholder="Director"
            value={director}
            onChange={(e) => setDirector(e.target.value)}
          />
        </div>
        <button onClick={addMovie}>Add movie</button>

        <button style={{ marginTop: 16 }} onClick={() => { setShowGuess(true); setGuess(''); setGuessResult(''); }}>
          Atspek megstamiausia filma
        </button>
      </div>

      {showCat && (
        <div className="modal-backdrop" onClick={() => setShowCat(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>kaciuks</h2>
            <p className="movie-director">Directed by Algirdas Neironis</p>
            <img src="/kaciuks.gif" alt="cat" className="cat-gif" />
            <br />
            <button onClick={() => setShowCat(false)}>Close</button>
          </div>
        </div>
      )}

      {showGuess && (
        <div className="modal-backdrop" onClick={() => setShowGuess(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Atspek megstamiausia filma</h2>
            <input
              placeholder="Ivesk filmo pavadinima"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
            />
            <br />
            <button style={{ marginTop: 12 }} onClick={checkGuess}>Tikrinti</button>
            {guessResult && <p style={{ marginTop: 12 }}>{guessResult}</p>}
            <br />
            <button style={{ marginTop: 12 }} onClick={() => setShowGuess(false)}>Uzdaryti</button>
          </div>
        </div>
      )}
    </div>
  );
}
