import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { LoginContext } from '../../App';

export default function WelcomePage() {
    const { isLogin, setLogin } = useContext(LoginContext);
    return (
        <div className="container py-3">
            {isLogin ?
                <Link to="/dashboard" className='btn btn-primary me-3'>Dashboard</Link>
                : <Link to="/login" className='btn btn-primary'>Sign In</Link>
            }


            <h1 className="text-center display-1">Welcome to Shopilay</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore</p>
        </div>
    )
}
