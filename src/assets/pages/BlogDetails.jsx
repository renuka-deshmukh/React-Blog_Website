
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import useBlog from '../../hooks/useBlog'

const BlogDetails = () => {
  const [b_details, setB_Details] = useState()
  const { ID } = useParams()
  const { GetBlogByID } = useBlog()

  function fetchData() {
    const getData = GetBlogByID(ID)
    setB_Details(getData)
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div>
      <h1>Blog Details</h1>
      {b_details ? (
        <>
          <div className="card mb-4" style={{ width: "18rem" }}>
            <img src={b_details.image} alt="" />
            <div className="card-body">
              <h5 className="card-title">{b_details.title}</h5>
              <p className='lead'>{b_details.description}</p>

            </div>
          </div> </>
      ) : (<h2> No such blog</h2>)}


    </div>
  )
}

export default BlogDetails
