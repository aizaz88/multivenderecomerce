import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getAllShopProducts } from "../../redux/actions/product";
import Loader from "../Layout/Loader";
import { DataGrid } from "@mui/x-data-grid";
import { AiOutlineDelete } from "react-icons/ai";
import { Button } from "@mui/material";
import styles from "../../styles/styles";
import { RxCross1 } from "react-icons/rx";
import { server } from "../../server";
import { toast } from "react-toastify";
import axios from "axios";

const AllCoupons = () => {
  const dispatch = useDispatch();

  // State
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [coupouns, setCoupouns] = useState([]);
  const [minAmount, setMinAmout] = useState(null);
  const [maxAmount, setMaxAmount] = useState(null);
  const [selectedProducts, setSelectedProducts] = useState(null);
  const [value, setValue] = useState(null);

  const { seller } = useSelector((state) => state.seller);
  const { products } = useSelector((state) => state.products);

  // Fetch coupons
  useEffect(() => {
    if (seller?._id) {
      setIsLoading(true);

      // 🔹 Fetch coupons
      axios
        .get(`${server}/coupon/get-coupon/${seller._id}`, {
          withCredentials: true,
        })
        .then((res) => {
          setIsLoading(false);
          setCoupouns(res.data.couponCodes);
        })
        .catch(() => {
          setIsLoading(false);
        });

      // 🔹 Fetch products
      dispatch(getAllShopProducts(seller._id));
    }
  }, [dispatch, seller]);

  const handleDelete = async (id) => {
    axios
      .delete(`${server}/coupon/delete-coupon/${id}`, { withCredentials: true })
      .then((res) => {
        toast.success(res.data.message);
        setCoupouns((prev) => prev.filter((c) => c._id !== id));
      })
      .catch((err) => toast.error(err.response?.data?.message));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios
      .post(
        `${server}/coupon/create-coupon-code`,
        {
          name,
          minAmount,
          maxAmount,
          selectedProducts, // product _id
          value,
          shopId: seller._id, // ✅ FIX
        },
        { withCredentials: true }
      )
      .then(() => {
        toast.success("Coupon Created Successfully");
        setOpen(false);
        window.location.reload();
      })
      .catch((error) => {
        toast.error(error.response?.data?.message || "Something went wrong");
      });
  };

  const columns = [
    { field: "id", headerName: "Id", minWidth: 150, flex: 0.7 },
    { field: "name", headerName: "Coupon Code", minWidth: 180, flex: 1.4 },
    { field: "price", headerName: "Value", minWidth: 100, flex: 0.6 },
    {
      field: "Delete",
      flex: 0.8,
      minWidth: 120,
      headerName: "",
      sortable: false,
      renderCell: (params) => (
        <Button onClick={() => handleDelete(params.id)}>
          <AiOutlineDelete size={20} />
        </Button>
      ),
    },
  ];

  const row = coupouns.map((item) => ({
    id: item._id,
    name: item.name,
    price: item.value + " %",
  }));

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div className="w-full mx-8 pt-1 mt-10 bg-white">
          <div className="w-full flex justify-end">
            <div
              className={`${styles.button} !w-max !h-[45px] px-3 !rounded-5px mr-3`}
              onClick={() => setOpen(true)}
            >
              <span className="text-white">Create Coupon Code</span>
            </div>
          </div>

          <DataGrid
            rows={row}
            columns={columns}
            pageSize={10}
            disableSelectionOnClick
          />

          {open && (
            <div className="fixed top-0 left-0 w-full h-screen bg-[#00000062] z-[20000] flex items-center justify-center">
              <div className="w-[95%] sm:w-[80%] md:w-[60%] lg:w-[40%] bg-white rounded-md shadow-lg flex flex-col">
                {/* Header */}
                <div className="flex justify-between items-center p-4 border-b">
                  <h5 className="text-xl font-semibold">Create Coupon Code</h5>
                  <RxCross1
                    size={28}
                    onClick={() => setOpen(false)}
                    className="cursor-pointer"
                  />
                </div>

                {/* Form */}
                <div className="overflow-y-auto p-4 space-y-4">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Coupon Name */}
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter coupon code name..."
                      className="w-full px-3 h-[40px] border rounded-md"
                    />

                    {/* Value */}
                    <input
                      type="number"
                      required
                      value={value}
                      onChange={(e) => setValue(e.target.value)}
                      placeholder="Discount %"
                      className="w-full px-3 h-[40px] border rounded-md"
                    />

                    {/* Min/Max */}
                    <input
                      type="number"
                      value={minAmount || ""}
                      onChange={(e) => setMinAmout(e.target.value)}
                      placeholder="Min amount"
                      className="w-full px-3 h-[40px] border rounded-md"
                    />

                    <input
                      type="number"
                      value={maxAmount || ""}
                      onChange={(e) => setMaxAmount(e.target.value)}
                      placeholder="Max amount"
                      className="w-full px-3 h-[40px] border rounded-md"
                    />

                    {/* Select Product */}
                    <select
                      value={selectedProducts || ""}
                      onChange={(e) => setSelectedProducts(e.target.value)}
                      className="w-full h-[40px] border rounded-md"
                    >
                      <option value="">Choose a product</option>
                      {products &&
                        products.map((p) => (
                          <option value={p._id} key={p._id}>
                            {p.name}
                          </option>
                        ))}
                    </select>

                    <input
                      type="submit"
                      value="Create"
                      className="mt-2 w-full h-[40px] bg-blue-500 text-white rounded-md cursor-pointer hover:bg-blue-600"
                    />
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default AllCoupons;
