import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';

const Dashboard = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    handleGet();
  }, [])
  const handleGet = async () => {
    const token = JSON.parse(localStorage.getItem('token'));
    const res = await axios.get(`http://localhost:4002/api/get_product`, { headers: { authorization: `Bearer ${token}` } });
    setData(res.data.data);
  }
  const handleDel = async (id) => {
    const token = JSON.parse(localStorage.getItem('token'));
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then(async (result) => {
      if (result.isConfirmed) {
        const res = await axios.delete(`http://localhost:4002/api/del_product/${id}`, { headers: { authorization: `Bearer ${token}` } });
        handleGet();
        Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success"
        });
      }
    });
  }
  return (
    <div className="row">
      <div className="col-sm-10 mx-auto">
        <h1 className='text-center my-3'>!User <span className='text-info' >Details</span></h1>
        <table className='table ' >
          <thead className='table-dark' >
            <tr>
              <th>S.No</th>
              <th>Title</th>
              <th>Description</th>
              <th>Prize</th>
              <th>Stock</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {
              data.map((item, ind) => {
                return (
                  <tr key={ind} >
                    <td>{ind + 1}</td>
                    <td>{item?.title}</td>
                    <td>{item?.description}</td>
                    <td>{item?.prize}</td>
                    <td>{item?.stock}</td>
                    <td><button value='Submit' className='btn btn-success me-2' ><Link state={{product:item}} to='/addProduct' className='text-white text-decoration-none' >Edit</Link></button><button onClick={() => handleDel(item?._id)} className='btn btn-danger' >delete</button></td>
                  </tr>
                )
              })
            }
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Dashboard
