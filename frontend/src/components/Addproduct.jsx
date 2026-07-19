import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { useLocation, useNavigate } from 'react-router-dom';

const schema = yup
    .object()
    .shape({
        title: yup.string().required(),
        description: yup.string().required(),
        prize: yup.number().required(),
        stock: yup.number().required(),
    })

const Addproduct = () => {

    const lock = useLocation();
    const [editId, setEditId] = useState();
    const [btnval, setBtnval] = useState('Submit');
    const navigate = useNavigate();
    const { register, handleSubmit, reset, formState: { errors }, setValue } = useForm({
        resolver: yupResolver(schema),
    });
    const product = lock?.state?.product;
    useEffect(() => {
        if (product) {
            setValue('title', product?.title)
            setValue('description', product?.description)
            setValue('prize', product?.prize)
            setValue('stock', product?.stock);
            setBtnval('edit');
            setEditId(product?._id);
        }
    }, [])
    const handleData = async (data) => {
        const token = JSON.parse(localStorage.getItem('token'));
        if (btnval == 'Submit') {
            const res = await axios.post('http://localhost:4002/api/create_product', data, { headers: { authorization: `Bearer ${token}` } });
            if (res?.data?.code == 200 && res?.data?.success == true) {
                toast.success(res?.data?.message);
                navigate('/dashboard');
            }
            else {
                toast.error(res?.data?.message);
            }
        }
        else {
            const res = await axios.put(`http://localhost:4002/api/edit_product/${editId}`, data, { headers: { authorization: `Bearer ${token}` } });
            if (res?.data?.code == 200 && res?.data?.success == true) {
                toast.success(res?.data?.message);
                reset()
                setBtnval('Submit');
                navigate('/dashboard')
            }
            else {
                toast.error(res?.data?.message)
            }

        }
    }
    return (
        <div className="row">
            <ToastContainer />
            <div className="col-sm-10 mx-auto">
                <h1 className='text-center my-3' >#Add <span className='text-success' >Product</span></h1>
                <form onSubmit={handleSubmit(handleData)} >
                    <input {...register('title')} type="text" className='form-control mb-3' placeholder='enter the product title...' />
                    {errors?.title && <p className='text-danger mb-2' >{errors?.title?.message}</p>}
                    <input {...register('description')} type="text" className='form-control mb-3' placeholder='enter the product description...' />
                    {errors?.description && <p className='text-danger mb-2' >{errors?.description?.message}</p>}
                    <input {...register('prize')} type="text" className='form-control mb-3' placeholder='enter the product prize...' />
                    {errors?.prize && <p className='text-danger mb-2' >{errors?.prize?.message}</p>}
                    <input {...register('stock')} type="text" className='form-control mb-3' placeholder='enter the product stock...' />
                    {errors?.stock && <p className='text-danger mb-2' >{errors?.stock?.message}</p>}
                    <input type="submit" value={btnval} className='btn btn-danger form-control' />
                </form>
            </div>
        </div>
    )
}

export default Addproduct
