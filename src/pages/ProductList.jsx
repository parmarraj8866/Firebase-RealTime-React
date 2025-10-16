import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteProduct, viewProduct } from "../Product Features/ProductSlice";
import { NavLink } from "react-router-dom";
import { AiFillDelete } from "react-icons/ai";
import { FaEdit, FaPlus } from "react-icons/fa";
import { LuView } from "react-icons/lu";
import Swal from "sweetalert2";

export default function ProductList() {
  const { productList } = useSelector((state) => state.ProductList);
  const dispatch = useDispatch();

  function trash(id) {
    Swal.fire({
      title: "Do you Want to Delete This Product?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Product Deleted!",
          icon: "success",
        });
        dispatch(deleteProduct(id));
        dispatch(viewProduct());
      } else {
        Swal.fire({
          title: "Product Not Deleted!",
          icon: "success",
        });
      }
    });
  }

  useEffect(() => {
    dispatch(viewProduct());
  }, [dispatch]);

  return (
    <>
      <div className="text-center mt-5">
        <NavLink
          className="btn btn-primary py-2 px-4 fs-5 shadow rounded-pill"
          to="/form"
        >
          <FaPlus className="mx-2 mb-1" />
          Add Product
        </NavLink>
      </div>

      <div className="d-flex flex-wrap justify-content-center mt-5">
        {productList?.length == 0 ? (
          <h4 className="text-muted mt-5">No Products Available</h4>
        ) : (
          productList.map((ele, index) => (
            <div
              className="card shadow-lg border-0 m-3"
              key={index}
              style={{
                width: "18rem",
              }}
            >
              <img
                src={ele.image}
                alt={ele.name}
                className="card-img-top"
                style={{
                  height: "180px",
                  objectFit: "cover",
                }}
              />

              <div className="card-body ">
                <h5 className="card-title mb-2">
                  Name : <strong className="text-primary">{ele.name}</strong>
                </h5>
                <p className="card-text text-dark mb-1">
                  <strong>Category:</strong> {ele.category}
                </p>
                <p className="card-text mb-3 fw-semibold text-dark">
                  Price: <span className="text-success fs-5">₹{ele.price}</span>
                </p>

                <div className="d-flex justify-content-between">
                  <NavLink
                    className="btn btn-danger mx-1 w-25"
                    onClick={() => trash(ele.id)}
                  >
                    <AiFillDelete className="me-1" />
                  </NavLink>
                  <NavLink
                    className="btn btn-warning text-white mx-1 w-25"
                    to={`/update/${ele.id}`}
                  >
                    <FaEdit className="me-1" />
                  </NavLink>
                  <NavLink
                    className="btn btn-info text-white mx-1 w-25"
                    to={`/view/${ele.id}`}
                  >
                    <LuView className="me-1" />
                  </NavLink>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}
