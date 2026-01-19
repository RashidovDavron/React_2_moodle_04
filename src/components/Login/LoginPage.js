import React, { useContext } from 'react'
import LoginWrapper from "./LoginWrapper"
import { useNavigate } from 'react-router-dom'
import { LoginContext } from '../../App';

export default function LoginPage() {
    const navigate = useNavigate();
    const { isLogin, setLogin } = useContext(LoginContext);

    return (
        <LoginWrapper>
            <h2 className='display-1'>Sing In</h2>
            <button className='btn btn-primary'
                onClick={() => {
                    setLogin(true);
                    navigate("/");
                }} >
                Sign In
            </button>
        </LoginWrapper >
    )
}
