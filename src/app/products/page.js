'use client'
import { useEffect, useState } from "react"

export default function Products({products}){


    const [filtered, setFiltered] = useState([]);

    useEffect(()=>{
       
    },[])

    function handleChange(e){
        const result = products.filter(product=> product.title.toLowerCase().includes(e.target.value));
        setFiltered(result);
    }

    return(
        <div>
            <h4>Products</h4>
            <div className="my-2">
                <input type="text" onChange={handleChange} placeholder="Search product" />
            </div>
            <div className="d-flex">
                {
                    filtered.map(product=> <div key={product.id} className="d-flex">
                        <img  src={product.image} width={100} height={100} />
                    </div>)
                }
            </div>
        </div>
    )
}