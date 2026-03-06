import React from 'react';

const ProductTable = ({product}) => {
    console.log(product);
    return (
        <div>
            <table>
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Product Name</th>
                        <th>Product Price</th>
                        <th>Action</th>
                    </tr>
                   
                </thead>
                <tbody>
                  
                     {
                        product.map((newPd, index)=> <tr key={index}>
                    <td>{index}</td>
                    <td>{newPd.name}</td>
                    <td>{newPd.price}</td>
                    <td>{newPd.quantity}</td>
                    </tr>
                    )
                     }

                    
                </tbody>
            </table>
        </div>
    );
};

export default ProductTable;