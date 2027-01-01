import type { IncomingMessage, ServerResponse } from "http";
import { productService, createProduct } from '../service/product.service';
import type { IProduct } from "../types/product";
import { bodyParser } from "../utils/parseBody";

const productController = async (req: IncomingMessage, res: ServerResponse) => {

  const url = req.url;
  const method = req.method;
  
  const urlParams = url?.split("/");
//   console.log(urlParams); => ["", "products", "1"]
  const id = urlParams && urlParams[1] === "products" ? Number(urlParams[2]) : null;
//   console.log(id);



//   Get All Product
  if (url === "/products" && method === "GET") {
    // const products = [
    //     {
    //         id: 1,
    //         name: "Persian Cat",
    //         price: 5000
    //     },
    //     {
    //         id: 2,
    //         name: "Blazer",
    //         price: 2000
    //     },
    //     {
    //         id: 3,
    //         name: "Gifts",
    //         price: 1500
    //     },
    // ];
    const products = productService();

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ 
        message: "Products retrived succesfully!!",
        data: products,
     }));
  }


//   Get Single Product
  else if (method === "GET" && id !== null) {
    const products = productService();
    const product = products.find((p: IProduct) => p.id === id);

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ 
        message: "Product retrived succesfully!!",
        data: product,
     }));
  }


//   Create Product
  else if (url === "/products" && method === "POST") {
    const body = await bodyParser(req)
    // console.log(body);
    const newProduct = {
        id: Date.now(),
        ...body,
    }
    // console.log(newProduct);

    const products = productService(); 
    products.push(newProduct);
    createProduct(products);

    res.writeHead(201, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ 
        message: "Product created succesfully!!",
        data: newProduct,
     }));
  }


//   Update Product
  else if (method === "PUT" && id!== null) {
    const body = await bodyParser(req);
    const products = productService();

    const index = products.findIndex((p: IProduct) => p.id === id);
    // console.log(index);
    // id error handling
    if (index < 0) {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ 
        message: "Product not found!!",
     }));
    }
    // console.log(products[2]);

    products[index] = { id: products[index].id, ...body};
    createProduct(products);


    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ 
        message: "Product updated succesfully!!",
        data: products[index]
     }));
  }
};


export default productController;
