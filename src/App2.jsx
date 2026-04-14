import {useEffect, useState} from "react";
import MovieItem from "./MovieItem";
import "./App.css";

function App2(){
    const [movies,setMovies] = useState([]);
    const [input,setInput] = useState("");
    const [search,setSearch] = useState("");

    const [editId, setEditId] = useState(null);
    const [editText, setEditText] = useState("");

    useEffect(() => {
        const data = localStorage.getItem("movies");
        setMovies(data ? JSON.parse(data) : []);
    }, []);

    useEffect(() => {
        localStorage.setItem("movies", JSON.stringify(movies));
    }, [movies]);

    

    const filteredMovies = movies.filter( (movie) => movie.title.toLowerCase().includes(search.toLowerCase().trim()));    // Derived state (no need to make a new state, it is stored in normal variable)

    function handleAddMovie() {

        if (input.trim() == '') return

        let movie = {
            id: crypto.randomUUID(),
            title: input.trim(),
            watchedStatus: false
        }

        setMovies([...movies,movie])

        console.log(movies)

        setInput("");
    }

    function handleDelete(id) {
        setMovies(movies.filter((movie) => movie.id !== id));
    }

    function handleEdit(movie) {
        setEditId(movie.id);
        setEditText(movie.title);
    }

    function handleUpdate(id) {
        if (editText.trim() === "") return;

        setMovies(
            movies.map((movie) =>
                movie.id === id ? { ...movie, title: editText.trim() } : movie
            )
        );

        setEditId(null);
        setEditText("");
    }

    function toggleWatched(id) {
        setMovies(
            movies.map((movie) =>
                movie.id === id
                    ? { ...movie, watchedStatus: !movie.watchedStatus }
                    : movie
            )
            );
    }


    return (
        <div className="container">
            <h1 className="title">🎥 Movie Watchlist</h1>

            <div className="input-group">
                <input
                    className="input"
                    type="text" 
                    placeholder="Add your movie.."
                    onChange={
                        (e) => setInput(e.target.value)
                    }
                    value={input}
                />

                <button className="add-btn" onClick={handleAddMovie}>Add</button>
            </div>

            <br/> <br/>

            <input
                className="search-box"
                type="text"
                placeholder="Search your movies.."
                onChange={ (e) => setSearch(e.target.value)}
                value={search}
            />

            <ul className="movie-list">
                {filteredMovies.map((movie) => (
                    <MovieItem
                        key={movie.id}
                        movie={movie}
                        onDelete={handleDelete}
                        onEdit={handleEdit}
                        onUpdate={handleUpdate}
                        editId={editId}
                        editText={editText}
                        setEditText={setEditText}
                        toggleWatched={toggleWatched}
                    />
                ))}
            </ul>

        </div>
    )
}

export default App2;