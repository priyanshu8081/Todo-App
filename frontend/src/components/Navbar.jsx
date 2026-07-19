import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const Navbar = () => {
    const [auth, setAuth] = useState(null);
    const lock = useLocation();
    const navigate = useNavigate();
    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('token'));
        setAuth(token);
    }, [lock])
    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/')
    }
    return (
        <div>
            <nav className="navbar navbar-expand-lg navbar-light bg-light">
                <div className="container-fluid">
                    <a className="navbar-brand" href="#">
                        Navbar
                    </a>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"
                        aria-controls="navbarNav"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav">
                            {
                                auth ?
                                    <>
                                        <li className="nav-item">
                                            <Link className="nav-link" to='/dashboard'>
                                                Dashboard
                                            </Link>
                                        </li>
                                        <li className="nav-item" onClick={handleLogout} >
                                            <Link className="nav-link active" aria-current="page">
                                                Logout
                                            </Link>
                                        </li>
                                        <li className="nav-item">
                                            <Link className="nav-link" to='/addProduct'>
                                                Add Product
                                            </Link>
                                        </li>
                                    </>
                                    :
                                    <>
                                        <li className="nav-item">
                                            <Link className="nav-link active" aria-current="page" to='/'>
                                                Login
                                            </Link>
                                        </li>
                                        <li className="nav-item">
                                            <Link className="nav-link" to='/register'>
                                                Register
                                            </Link>
                                        </li>
                                    </>
                            }
                        </ul>
                    </div>
                </div>
            </nav>

        </div>
    )
}

export default Navbar
