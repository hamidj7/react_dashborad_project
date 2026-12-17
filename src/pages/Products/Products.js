import { DataGrid } from "@mui/x-data-grid";
import { Link } from "react-router-dom";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { useState } from "react";
import { products } from '../../Datas';
import "./Products.css"


function Products() {
const [productsDatas , setProductsDatas] = useState(products)
 const productDelete = productID  => {
    setProductsDatas(productsDatas.filter(product => product.id != productID))
  }

const column = [
{field:'id',headerName:'ID', width:90},
{field:'title',headerName:'Name', width:200,
renderCell:(params)=>{
  return(
<Link to={`/product/${params.row.id}`}>
<div className="productListProduct">
<img src={`${params.row.avatar}`} alt=""  className="productListImg"/>
{params.row.title}
</div>
</Link>
  )
}
},
{field:'price',headerName:'Price', width:120},
{field:'action',headerName:'Action', width:150,
renderCell:(params)=>{
  return(
    <>
    <Link to={`/product/${params.row.id}`}>
    <button className="productListBtnEdit" >Edit</button>
    </Link>
    <DeleteForeverIcon
    className="productListIconDelete"
              onClick={() => productDelete(params.row.id)}

    />
    </>
  )
}
},

]

  return (
    <div className="productList">
    <DataGrid
    rows={productsDatas}
    columns={column}
    checkboxSelection
    pageSize={2}

    />
    </div>
  )
}

export default Products