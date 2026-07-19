import React from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const schema = yup
    .object()
    .shape({
        name: yup.string().required(),
        password: yup.string().required(),
        address: yup.string().required(),
    })

const Register = () => {
    const navigate=useNavigate();
    const { register, handleSubmit } = useForm({
        resolver: yupResolver(schema),
    });
    const handleData = async (data) => {
        const res=await axios.post('http://localhost:4002/api/register',data);
        if(res?.data?.code==200 && res?.data?.success==true )
        {
            toast.success(res?.data?.message);
            navigate('/');
        }
        else
        {
            toast.error(res?.data?.message);
        }
    }
    return (
        <div className="row">
            <ToastContainer/>
            <div className="col-sm-10 mx-auto">
                <h1 className='text-center my-2' >#Registration <span className='text-danger' >form</span></h1>
                <form onSubmit={handleSubmit(handleData)}>
                    <input {...register('name')} type="text" className='form-control mb-3' placeholder='enter your name..' />
                    <input {...register('address')} type="text" className='form-control mb-3' placeholder='enter your address..' />
                    <input {...register('password')} type="text" className='form-control mb-3' placeholder='enter your Password..' />
                    <input type="submit" value='register' className='form-control mb-3 btn btn-danger' />
                </form>
            </div>
        </div>
    )
}

export default Register
