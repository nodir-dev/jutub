import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchData } from "../service/api";

const Video = () => {
  const [video, setVideo] = useState([]);
  const { id } = useParams();
  console.log(id);

  useEffect(() => {
    const getData = async () => {
      try {
        const request = await fetchData(
          `videos?part=contentDetails%2Csnippet%2Cstatistics&id=${id}`
        );
        setVideo(request);
      } catch (err) {
        console.log(err);
      }
    };
    getData();
  }, []);
  console.log(video);

  return <div>Video</div>;
};

export default Video;
