import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Category from "../components/Category";
import { fetchData } from "../service/api";
import VideosFrame from "../components/VideosFrame";

const Home = () => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const request = await fetchData("search?part=snippet&q=javascript");
        setVideos(request.items);
      } catch (err) {
        console.log(err);
      }
    };
    getData();
  }, []);
  if (videos.length === 0) return console.log("Malumot yoq");

  return (
    <div>
      <Navbar />
      <Category />
      <VideosFrame videos={videos} />
    </div>
  );
};

export default Home;
