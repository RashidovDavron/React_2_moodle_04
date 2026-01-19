import React from 'react'
import ImageProductWrapper from './ImageProductWrapper'
import { useParams } from 'react-router-dom'
import GetProducts from '../../../data/products';

export default function ImageProduct() {
    const params = useParams();
    console.log(params.id);

    const products = GetProducts();
    const product = products.find(item => item.id == params.id)

    if (product) return <ImageProductWrapper src={product.img} />
    else return <h3>Not found product by Id</h3>
}
