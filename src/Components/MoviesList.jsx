function MoviesList({ movies,setMovies }) {

  const deleteMovie = (id) => {

    const confirmDelete =
      window.confirm(
        'Bạn có chắc muốn xóa phim này?'
      )

    if(!confirmDelete) return

    const updated =
      movies.filter(movie => movie.id !== id)

    localStorage.setItem(
      'movies',
      JSON.stringify(updated)
    )

    setMovies(updated)
  }

  if(movies.length === 0){

    return(

      <div className='empty-box'>

        <h2>🎬 Chưa có phim nào</h2>

        <p className='note mt-3'>
          Hãy thêm bộ phim đầu tiên của bạn
        </p>

      </div>
    )
  }

  return (

    <div className='row'>

      {movies.map((movie) => (

        <div
          className='col-lg-3 col-md-4 col-sm-6 mb-4'
          key={movie.id}
        >

          <div className='card h-100'>

            <img
              src={movie.poster}
              className='card-img-top'
            />

            <div className='card-body'>

              <h5 className='movie-title'>
                {movie.tenPhim}
              </h5>

              <p className='movie-info'>
                🎬 Đạo diễn:
                <b> {movie.daoDien}</b>
              </p>

              <p className='movie-info'>
                📅 Năm:
                <b> {movie.namSX}</b>
              </p>

              <p className='rating'>
                ⭐ {movie.diem}/10
              </p>
              <p className='movie-note'>
                {movie.ghiChu
                  ? movie.ghiChu
                  : 'Chưa có ghi chú cho phim này'
                }

              </p>
              <div className='d-flex justify-content-between align-items-center mt-3'>

                <span className='badge bg-primary'>
                  {movie.theLoai}
                </span>

                <button
                  className='btn btn-danger'
                  onClick={() => deleteMovie(movie.id)}
                >
                  🗑
                </button>

              </div>

            </div>

          </div>

        </div>

      ))}

    </div>
  )
}

export default MoviesList