import React from "react";
import { useParams } from "react-router-dom";
import { products } from "../../Datas";
import { Link } from "react-router-dom";
import Chart from "../../components/Chart/Chart";
import { productsData } from "../../Datas";
import PublishIcon from "@mui/icons-material/Publish";
import "./Product.css";

function Product() {
  let params = useParams().productID;
  let chosenProduct = products.find((product)=> product.id == params);

  
  return (
    <div className="product">
      <div className="productTitleContainer">
        <h1 className="productTitle">Product</h1>
        <Link to="/newProduct">
          <button className="productAddButton">Create</button>
        </Link>
      </div>

      <div className="productTop">
        <div className="productTopLeft">
          <Chart title="Sale In Month" data={productsData} dataKey="sales" />
        </div>

        <div className="productTopRight">
          <div className="productInfoTop">
            <img
              src={`/${chosenProduct.avatar}`}
              alt="Dell LapTop"
              className="productInfoImg"
            />
            <span className="productName">{chosenProduct.title} LapTop</span>
          </div>

          <div className="productInfoBottom">
            <div className="productInfoItem">
              <div className="productInfoKey">ID: </div>
              <div className="productInfoValue">{chosenProduct.id}</div>
            </div>
            <div className="productInfoItem">
              <div className="productInfoKey">Name: </div>
              <div className="productInfoValue">{chosenProduct.title} Laptop</div>
            </div>
            <div className="productInfoItem">
              <div className="productInfoKey">Sales: </div>
              <div className="productInfoValue">${chosenProduct.price}</div>
            </div>
            <div className="productInfoItem">
              <div className="productInfoKey">Active: </div>
              <div className="productInfoValue">Yes</div>
            </div>
            <div className="productInfoItem">
              <div className="productInfoKey">In Stock: </div>
              <div className="productInfoValue">No</div>
            </div>
          </div>
        </div>
      </div>

      <div className="productBottom">
        <form className="productForm">
          <div className="productFormLeft">
            <label>Product Name</label>
            <input type="text" placeholder={`${chosenProduct.title} Laptop`} />

            <label>In Stock</label>
            <select id="inStock">
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>

            <label>Active</label>
            <select id="inStock">
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>

          <div className="productFormRight">
            <div className="productUploader">
              <img
                src={`/${chosenProduct.avatar}`}
                alt=""
                className="productUploaderImg"
              />
              <label>
                <PublishIcon />
              </label>
              <input type="file" style={{ display: "none" }} />
            </div>

            <button className="productButton">Upload (Edit)</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Product;
