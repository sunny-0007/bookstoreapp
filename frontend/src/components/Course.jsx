import React from "react";

import Cards from "./Cards";
import axios from "axios";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Course() {
  const [book, setBook] = useState([]);
  useEffect(() =>{
    const getBooks = async () =>{
      try{
        const res = await axios.get("http://localhost:4001/book");
        console.log(res.data);
        setBook(res.data);
      }catch(error){
        console.log("Error", error);
      }
    }
    getBooks();
  },[]);
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 dark:bg-slate-900 dark:text-white">
        <div className=" item-center justify-center text-center  ">
          <h1 className="text-2xl  md:text-4xl mt-28 ">
            We`re delighted to have you{" "}
            <span className="text-pink-500">Here :)</span>
          </h1>
          <p className="mt-12">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Facere iste, quia consequatur veritatis quas facilis voluptatum nisi saepe amet, laborum corrupti repellendus, perferendis repellat voluptatibus praesentium neque et! Laborum, rerum?
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Blanditiis sapiente alias vitae voluptatum accusantium repellendus et veritatis, natus maxime.
          </p>
          <Link to="/">
            <button className="mt-6 bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300 cursor-pointer">Back</button>
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3">
          {book.map((item) =>(
            <Cards key={item.id} item={item}/>
          ))}
        </div>
      </div>
    </>
  );
}

export default Course;
