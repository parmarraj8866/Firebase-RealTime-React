import React from "react";
import { useSelector } from "react-redux";
import { NavLink, useParams } from "react-router-dom";
import { FaBackward } from "react-icons/fa";

export default function View() {
  const { id } = useParams();
  const { productList } = useSelector((state) => state.ProductList);

  const ViewsingalData = productList.find((ele) => ele.id == id);

  return (
    <>
      <div className="d-flex justify-content-center mt-5">
        <div className="card shadow-sm" style={{ width: "22rem" }}>
          {ViewsingalData?.image && (
            <img
              src={ViewsingalData.image}
              alt={ViewsingalData.name}
              className="card-img-top mb-3"
              style={{
                height: "200px",
                objectFit: "cover",
                borderRadius: "5px",
              }}
            />
          )}

          <div className="card-body">
            <h4 className="card-title mb-2">
              Category: <strong>{ViewsingalData?.category}</strong>
            </h4>
            <h5 className="card-title mb-2">
              Name: <strong>{ViewsingalData?.name}</strong>
            </h5>
            <h6 className="card-text mb-3">
              Price: <strong>₹{ViewsingalData?.price}</strong>
            </h6>

            <div className="text-center">
              <NavLink className="btn btn-dark fs-6 px-4 py-2" to="/">
                <FaBackward className="mb-1 me-2" />
                Back
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
