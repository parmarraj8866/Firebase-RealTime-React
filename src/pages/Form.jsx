import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { createProduct, updateProduct } from "../Product Features/ProductSlice";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Swal from "sweetalert2";

function FormUI() {
  const { register, handleSubmit, reset } = useForm();
  const dispatch = useDispatch();
  const redirect = useNavigate();
  const { id } = useParams();

  const { productList } = useSelector((state) => state.ProductList);

  const singalData = productList?.find((ele) => ele.id == id);

  useEffect(() => {
    reset(singalData);
  }, [id]);

  function onSubmit(data) {
    if (id == null) {
      dispatch(createProduct(data));
      reset();
      redirect("/")
      Swal.fire({
  title: "Product Added!",
  icon: "success",
  draggable: true
});
    } else {
      dispatch(updateProduct(data));
      reset(data);
      redirect("/");
      Swal.fire({
  title: "Product Updated!",
  icon: "success",
  draggable: true
});
    }
  }

  return (
    <>
      <div
        className="container bg-light border w-50 rounded shadow p-4 mt-5"
      >
        <h2 className="text-center mb-4 fw-bold text-primary">
          {id ? "Update Product" : "Add Product"}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Category</label>
            <select
              {...register("category", { required: true })}
              className="form-control rounded-pill shadow-sm"
            >
              <option value="">Select Category</option>
              <option value="Electronics">Electronics</option>
              <option value="Clothing">Clothing</option>
              <option value="Furniture">Furniture</option>
              <option value="Books">Books</option>
              <option value="Beauty">Beauty</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Product Name</label>
            <input
              {...register("name", { required: true })}
              className="form-control rounded-pill shadow-sm"
              placeholder="Enter Product Name"
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Product Price (₹)</label>
            <input
              type="number"
              {...register("price", { required: true })}
              className="form-control rounded-pill shadow-sm"
              placeholder="Enter Product Price"
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Product Image URL</label>
            <input
              type="url"
              {...register("image", { required: true })}
              className="form-control rounded-pill shadow-sm"
              placeholder="Enter Product Image URL"
            />
          </div>

          <div className="text-center mt-4">
            <button
              type="submit"
              className="btn btn-primary px-5 py-2 rounded-pill shadow-sm"
            >
              {id ? "Update" : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default FormUI;
