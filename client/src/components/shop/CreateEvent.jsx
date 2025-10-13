import React, { useState, useEffect } from "react";
import { AiOutlinePlusCircle } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { categoriesData } from "../../static/data";
import { createEvent } from "../../redux/actions/event";
import { toast } from "react-toastify";

const CreateEvent = () => {
  const { seller } = useSelector((state) => state.seller);
  const { success, error } = useSelector((state) => state.events);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [images, setImages] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState("");
  const [originalPrice, setOriginalPrice] = useState("");
  const [discountPrice, setDiscountPrice] = useState("");
  const [stock, setStock] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const today = new Date().toISOString().slice(0, 10);
  const minEndDate = startDate
    ? new Date(new Date(startDate).getTime() + 3 * 24 * 60 * 60 * 1000)
        .toISOString()
        .slice(0, 10)
    : today;

  const handleSubmit = (e) => {
    e.preventDefault();

    const newForm = new FormData();
    images.forEach((image) => {
      newForm.append("images", image);
    });

    newForm.append("name", name);
    newForm.append("description", description);
    newForm.append("category", category);
    newForm.append("tags", tags);
    newForm.append("originalPrice", originalPrice);
    newForm.append("discountPrice", discountPrice);
    newForm.append("stock", stock);
    newForm.append("shopId", seller?._id);
    newForm.append("start_Date", startDate);
    newForm.append("end_Date", endDate);

    dispatch(createEvent(newForm));
    toast.success("Event Created Successfully...!");
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages((prev) => [...prev, ...files]);
  };

  return (
    <div className="w-[90%] 800px:w-[50%] bg-white shadow h-[80vh] rounded-[4px] p-3 overflow-y-scroll">
      <h5 className="text-[30px] font-Poppins text-center">Create Event</h5>
      <form onSubmit={handleSubmit}>
        {/* Event Name */}
        <div>
          <label className="pb-2">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={name}
            required
            className="mt-2 w-full px-3 h-[35px] border rounded-[3px]"
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter event name..."
          />
        </div>

        {/* Description */}
        <div className="mt-4">
          <label className="pb-2">
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            rows="4"
            value={description}
            required
            className="mt-2 w-full px-3 border rounded-[3px]"
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter event description..."
          />
        </div>

        {/* Category */}
        <div className="mt-4">
          <label className="pb-2">
            Category <span className="text-red-500">*</span>
          </label>
          <select
            className="w-full mt-2 border h-[35px] rounded-[5px]"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Choose a category</option>
            {categoriesData.map((i) => (
              <option value={i.title} key={i.title}>
                {i.title}
              </option>
            ))}
          </select>
        </div>

        {/* Tags */}
        <div className="mt-4">
          <label className="pb-2">Tags</label>
          <input
            type="text"
            value={tags}
            className="mt-2 w-full px-3 h-[35px] border rounded-[3px]"
            onChange={(e) => setTags(e.target.value)}
            placeholder="Enter tags..."
          />
        </div>

        {/* Prices */}
        <div className="mt-4">
          <label className="pb-2">Original Price</label>
          <input
            type="number"
            value={originalPrice}
            className="mt-2 w-full px-3 h-[35px] border rounded-[3px]"
            onChange={(e) => setOriginalPrice(e.target.value)}
            placeholder="Original price..."
          />
        </div>

        <div className="mt-4">
          <label className="pb-2">
            Discount Price <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={discountPrice}
            required
            className="mt-2 w-full px-3 h-[35px] border rounded-[3px]"
            onChange={(e) => setDiscountPrice(e.target.value)}
            placeholder="Discount price..."
          />
        </div>

        {/* Stock */}
        <div className="mt-4">
          <label className="pb-2">
            Stock <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={stock}
            required
            className="mt-2 w-full px-3 h-[35px] border rounded-[3px]"
            onChange={(e) => setStock(e.target.value)}
            placeholder="Stock quantity..."
          />
        </div>

        {/* Dates */}
        <div className="mt-4">
          <label className="pb-2">
            Event Start Date <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            id="start-date"
            value={startDate}
            className="mt-2 w-full px-3 h-[35px] border rounded-[3px]"
            onChange={(e) => setStartDate(e.target.value)}
            min={today}
          />
        </div>

        <div className="mt-4">
          <label className="pb-2">
            Event End Date <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            id="end-date"
            value={endDate}
            className="mt-2 w-full px-3 h-[35px] border rounded-[3px]"
            onChange={(e) => setEndDate(e.target.value)}
            min={minEndDate}
          />
        </div>

        {/* Upload Images */}
        <div className="mt-4">
          <label className="pb-2">
            Upload Images <span className="text-red-500">*</span>
          </label>
          <input
            type="file"
            id="upload"
            multiple
            className="hidden"
            onChange={handleImageChange}
          />
          <div className="flex flex-wrap items-center mt-2">
            <label htmlFor="upload">
              <AiOutlinePlusCircle size={30} className="cursor-pointer" />
            </label>
            {images.map((i, idx) => (
              <img
                key={idx}
                src={URL.createObjectURL(i)}
                alt=""
                className="h-[120px] w-[120px] object-cover m-2"
              />
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="mt-4">
          <input
            type="submit"
            value="Create Event"
            className="cursor-pointer text-white bg-blue-500 hover:bg-blue-600 w-full h-[40px] rounded-md"
          />
        </div>
      </form>
    </div>
  );
};

export default CreateEvent;
