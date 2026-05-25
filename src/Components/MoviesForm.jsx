import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function MoviesForm() {

  const navigate = useNavigate()

  const [movie, setMovie] = useState({
    tenPhim:'',
    daoDien:'',
    theLoai:'Hành động',
    namSX:'',
    diem:'',
    poster:'',
    ghiChu:'',
  })

  const handleChange = (e) => {

    setMovie({
      ...movie,
      [e.target.name]:e.target.value
    })

  }

  const handleSubmit = (e) => {

    e.preventDefault()

    const movies =
      JSON.parse(localStorage.getItem('movies')) || []

    movies.push({
      ...movie,
      id:Date.now()
    })

    localStorage.setItem(
      'movies',
      JSON.stringify(movies)
    )

    alert('✅ Thêm phim thành công')

    navigate('/')
  }

  return (

    <div className='movie-form-container'>

      <div className='movie-form-card'>

        {/* HEADER */}

        <div className='form-header'>

          <div>

            <h2 className='form-title'>
              🎬 Thêm Phim Mới
            </h2>

          </div>

        </div>

        {/* FORM */}

        <form onSubmit={handleSubmit}>

          <div className='row g-4'>

            {/* TÊN PHIM */}

            <div className='col-md-6'>

              <label className='form-label-custom'>
                Tên phim
              </label>

              <input
                type='text'
                className='form-control custom-input'
                placeholder='Ví dụ: Mưa đỏ'
                name='tenPhim'
                onChange={handleChange}
                required
              />

            </div>

            {/* ĐẠO DIỄN */}

            <div className='col-md-6'>

              <label className='form-label-custom'>
                Đạo diễn
              </label>

              <input
                type='text'
                className='form-control custom-input'
                placeholder='Tên đạo diễn'
                name='daoDien'
                onChange={handleChange}
                required
              />

            </div>

            {/* THỂ LOẠI */}

            <div className='col-md-4'>

              <label className='form-label-custom'>
                Thể loại
              </label>

              <select
                className='form-select custom-input'
                name='theLoai'
                onChange={handleChange}
              >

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

            {/* NĂM */}

            <div className='col-md-4'>

              <label className='form-label-custom'>
                Năm sản xuất
              </label>

              <input
                type='number'
                className='form-control custom-input'
                placeholder='2025'
                name='namSX'
                onChange={handleChange}
              />

            </div>

            {/* ĐIỂM */}

            <div className='col-md-4'>

              <label className='form-label-custom'>
                Điểm đánh giá
              </label>

              <input
                type='number'
                className='form-control custom-input'
                placeholder='1 - 10'
                name='diem'
                onChange={handleChange}
              />

            </div>

            {/* POSTER */}

            <div className='col-md-12'>

              <label className='form-label-custom'>
                Link Poster
              </label>

              <input
                type='text'
                className='form-control custom-input'
                placeholder='Dán link ảnh poster phim'
                name='poster'
                onChange={handleChange}
              />

            </div>

            {/* GHI CHÚ */}

            <div className='col-md-12'>

              <label className='form-label-custom'>
                Ghi chú
              </label>

              <textarea
                className='form-control custom-textarea'
                rows='5'
                placeholder='Nhập cảm nhận hoặc mô tả về bộ phim...'
                name='ghiChu'
                onChange={handleChange}
              ></textarea>

            </div>

          </div>

          {/* BUTTONS */}

          <div className='d-flex gap-3 mt-5'>

            <button className='save-btn w-100'>

              ➕ Thêm phim

            </button>

            <button
              type='button'
              className='cancel-btn w-100'
              onClick={() => navigate('/')}
            >

              Quay lại

            </button>

          </div>

        </form>

      </div>

    </div>
  )
}

export default MoviesForm