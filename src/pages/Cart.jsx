import React from "react";
import { useParams } from "react-router-dom";
import product from "../Data/Products";
import { useSelector } from "react-redux";

function Cart() {
  const cartItem = useSelector((state) => state.cart.cartItem);

  return (
    
      {cartItem.map((item) => {
        return (
         <div
                  key={product.id}
                  className="bg-white rounded-xl shadow-lg overflow-hidden"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-64 w-full object-cover"
                  />

                  <div className="p-5">
                    <h3 className="text-xl font-bold">
                      {product.name}
                    </h3>

                    <p className="text-blue-600 font-bold text-lg mt-2">
                      ${product.price}
                    </p>
                  </div>
         </div>
  );
}


 )
}
  )
}


export default Cart
