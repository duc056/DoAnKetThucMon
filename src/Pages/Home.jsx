import { useEffect, useState } from 'react'
import MoviesList from '../Components/MoviesList'

function Home() {

  const [movies, setMovies] = useState([])
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('')
  const [genre, setGenre] = useState('')

  useEffect(() => {

    const data =
      JSON.parse(localStorage.getItem('movies')) || []

    setMovies(data)

  }, [])

  useEffect(() => {

    let data =
      JSON.parse(localStorage.getItem('movies')) || []

    // SEARCH

    if(search){

      data = data.filter(
        (movie) =>

          movie.tenPhim
            .toLowerCase()
            .includes(search.toLowerCase())

          ||

          movie.daoDien
            .toLowerCase()
            .includes(search.toLowerCase())
      )
    }

    // GENRE

    if(genre){

      data = data.filter(
        (movie) =>
          movie.theLoai === genre
      )
    }

    // SORT

    if(sort === 'name'){

      data.sort((a,b) =>
        a.tenPhim.localeCompare(b.tenPhim)
      )
    }

    if(sort === 'rating'){

      data.sort((a,b) =>
        b.diem - a.diem
      )
    }

    if(sort === 'year'){

      data.sort((a,b) =>
        b.namSX - a.namSX
      )
    }

    setMovies(data)

  }, [search, sort, genre])

  return (

    <div className='home-page'>

      {/* HERO */}

      <div className='hero-section'>

        <div>

          <h1 className='hero-title'>
            Discover Movies 🍿
          </h1>

          <p className='hero-subtitle'>
            Quản lý bộ phim yêu thích hiện đại
          </p>

        </div>

      </div>

      {/* FILTER */}

      <div className='filter-bar'>

        <input
          type='text'
          className='search-input'
          placeholder='🔍 Tìm phim...'
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          className='filter-select'
          onChange={(e) =>
            setSort(e.target.value)
          }
        >

          <option value=''>
            Sắp xếp
          </option>

          <option value='name'>
            Tên A-Z
          </option>

          <option value='rating'>
            Điểm cao nhất
          </option>

          <option value='year'>
            Mới nhất
          </option>

        </select>

        <select
          className='filter-select'
          onChange={(e) =>
            setGenre(e.target.value)
          }
        >

          <option value=''>
            Thể loại
          </option>
                <option>Hành động</option>
                <option>Khoa học viễn tưởng</option>
                <option>Siêu anh hùng</option>
                <option>Hoạt hình</option>
                <option>Kinh dị</option>
                <option>Hài</option>
                <option>Tình cảm</option>
                <option>Phiêu lưu</option>
                <option>Tâm lý</option>
                <option>Anime</option>
        </select>

      </div>

      {/* MOVIES */}

      <MoviesList
        movies={movies}
        setMovies={setMovies}
      />

    </div>
  )
}

export default Home