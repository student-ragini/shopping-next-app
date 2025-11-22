
import Products from "../products/page";

export default async function Fakestore() {

    const data = await fetch('https://fakestoreapi.com/products/categories');
    const categories = await data.json();

    const productsData = await fetch('https://fakestoreapi.com/products');
    const products = await productsData.json();

    return(
        <div>
            <h2>Fakestore API</h2>
            <ul>
                {
                    categories.map(category=> <li key={category}>{category}</li>)
                }
            </ul>
            <main className="mt-4">
                <Products products={products} ></Products>
            </main>
        </div>
    )
}
