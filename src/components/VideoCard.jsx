import { Link } from "react-router-dom";

const VideoCard = ({ video }) => {
  const { snippet } = video;
  const title =
    snippet.title.length > 50
      ? snippet.title.slice(0, 50) + "..."
      : snippet.title;

  return (
    <div className="w-full max-w-sm bg-white border rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
      {/* Video Thumbnail */}

      <img
        src={snippet.thumbnails.high.url}
        alt={title}
        className="w-full h-48 object-cover"
      />

      {/* Video Info */}
      <div className="flex p-4 items-start gap-3">
        {/* Channel Avatar */}
        <img
          src={snippet.thumbnails.medium.url}
          alt={snippet.channelTitle}
          className="w-12 h-12 rounded-full object-cover"
        />

        {/* Title & Channel Name */}
        <div className="flex flex-col">
          <h4 className="font-semibold text-gray-800 text-md">{title}</h4>
          <p className="text-gray-500 text-sm">{snippet.channelTitle}</p>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
