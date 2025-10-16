import Navbar from "./Product Components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import FormUI from "./pages/Form";
import TaskList from "./pages/ProductList";
import View from "./pages/View";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<TaskList />} />
          <Route path="/form" element={<FormUI />}></Route>
          <Route path="/update/:id" element={<FormUI />}></Route>
          <Route path="/view/:id" element={<View />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}
