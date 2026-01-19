import React, { useContext } from 'react'
import DashboardTemplateWrapper from './DashboardTemplateWrapper'
import { ListGroup } from 'react-bootstrap'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { LoginContext } from '../../App'

const Links = [
    { to: "", title: "Dashboard" },
    { to: "/dashboard/products", title: "Products" },
]

export default function DashboardTemplate() {
    const navigate = useNavigate();
    const { isLogin, setLogin } = useContext(LoginContext);

    return (
        <DashboardTemplateWrapper>
            <aside className="p-3 shadow">
                <h2 className='text-light text-center pb-4'>Menu</h2>
                <ListGroup>
                    {Links.map((link) => (
                        <ListGroup.Item>
                            <NavLink
                                to={link.to}
                            >
                                {link.title}
                            </NavLink>
                        </ListGroup.Item>
                    ))}
                </ListGroup>
            </aside>

            <div className="rightSide">
                <header className="p-3 shadow d-flex justify-content-between align-items-center px-4" >
                    <h1>logo</h1>
                    <div>
                        <Link to="/" className='btn btn-primary me-2'>Home</Link>
                        <button className='btn btn-primary'
                            onClick={() => {
                                setLogin(false);
                                navigate('/')
                            }}
                        >Log out</button>
                    </div>
                </header>
                <main className="p-3" ><Outlet /></main>
            </div>
        </DashboardTemplateWrapper >
    )
}
