import React, { useState } from 'react';

const ProductForm = ({handleAddProduct}) => {
  const [error, setError] = useState('')
    const handleSubmit = e =>{
        e.preventDefault();
        const name = e.target.name.value;
        const price = e.target.price.value;
        const quantity = e.target.quantity.value;
        // console.log(name,price,quantity);

        if(name.length === 0){
           setError('Please provide a product name.')
           return;
        }
        else if(price.length === 0){
            setError('please provide a product price.')
            return;
        }
        else if(price.length < 0){
            setError('price canto be negative.')
            return;
        }
        // else if (quantity.legth === 0){
        //     setError('please provide a product quantity.')
        //     return;
        // }
        else{
            setError('');
        }

        const newProduct = {
            name,
            price,
            quantity
        }
       handleAddProduct( newProduct);
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" name='name' placeholder='product name' /> <br />
                <input type="text" name='price' placeholder='product price' /> <br />
                <input type="text" name='quantity' placeholder='product quantity' /> <br />
                <input type="submit" value="submit" />
            </form>
            <p>
                <small>{error}</small>
            </p>
        </div>
    );
};

export default ProductForm;