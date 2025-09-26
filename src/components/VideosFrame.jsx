import VideoCard from "./VideoCard";

const VideosFrame = ({ videos }) => {
  console.log(videos);

  return (
    <div className="w-full grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-2.5 ">
      {videos.map((video) => (
        <VideoCard video={video} key={video.id.videoId} />
      ))}
    </div>
  );
};

export default VideosFrame;
