import React from 'react'
import DashboardTemplate from '../../components/DashboardTemplate/DashboardTemplate'
import GetProducts from '../../data/products'
import { Link, Route, Routes, useLocation, useSearchParams } from 'react-router-dom';
import ImageProduct from '../../components/DashboardTemplate/ImgProduct/ImageProduct';

export default function ProductsPage() {
    const products = GetProducts();
    const [searchParams, setSearchParams] = useSearchParams();

    const location = useLocation();
    console.log(location);




    return (
        <>
            <h3 className='text-center'>Products</h3>

            <input className='form-control mb-4'
                type='text' placeholder='filter'
                value={searchParams.get("filter")}
                onChange={(e) => {
                    console.log(e.target.value);
                    const filter = e.target.value;
                    if (filter) setSearchParams({ filter: e.target.value })
                    else setSearchParams({})
                }}
            />

            <table className='table'>
                <thead></thead>
                <tbody>
                    {products.filter((item) => {
                        const filter = searchParams.get("filter");
                        return !filter || item.title.toLowerCase().includes(filter)
                    })
                        .map((item, index) => (
                            <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{item.title}</td>
                                <td>{item.price} $</td>
                                <td>
                                    <Link
                                        to={`/dashboard/products/${item.id}${location.search}`}
                                        className="btn btn-primary"
                                    >
                                        show
                                    </Link>

                                </td>
                            </tr>
                        ))}
                </tbody>
            </table>
            <Routes>
                <Route index element={<h1 className='text-center'>Plase Select Product for see image!</h1>} />
                <Route path=":id" element={<ImageProduct />} />
            </Routes>
        </>
    )
}
