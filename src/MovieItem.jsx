function MovieItem({
    movie,
    onDelete,
    onEdit,
    onUpdate,
    toggleWatched,
    editId,
    editText,
    setEditText,
}) {
    return (
        <li className="movie-item">
            <input
                type="checkbox"
                className="checkbox"
                checked={movie.watchedStatus}
                onChange={() => toggleWatched(movie.id)}
            />

            {editId === movie.id ? (
                <>
                    <input
                        className="edit-input"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                    />
                    <button
                        className="save-btn"
                        onClick={() => onUpdate(movie.id)}
                    >
                        Save
                    </button>
                </>
            ) : (
                <>
                    <span
                        className={`movie-title ${
                            movie.watchedStatus ? "watched" : ""
                        }`}
                    >
                        {movie.title}
                    </span>

                    <button
                        className="edit-btn"
                        onClick={() => onEdit(movie)}
                    >
                        Edit
                    </button>
                </>
            )}
            
            <button
                className="delete-btn"
                onClick={() => onDelete(movie.id)}
            >
                Delete
            </button>
        </li>
    );
}

export default MovieItem;