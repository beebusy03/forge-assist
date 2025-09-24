import { FaThumbsUp, FaThumbsDown, FaCopy, FaRedo } from "react-icons/fa";

const ResponseActions = ({ onLike, onDislike, onCopy, onRegenerate }) => {
  return (
    <div className="flex gap-4 mt-2 text-gray-400 text-sm">
      {/* Thumbs Up */}
      <button
        onClick={onLike}
        className="hover:text-green-400 transition"
        title="Like"
      >
        <FaThumbsUp />
      </button>

      {/* Thumbs Down */}
      <button
        onClick={onDislike}
        className="hover:text-red-400 transition"
        title="Dislike"
      >
        <FaThumbsDown />
      </button>

      {/* Copy */}
      <button
        onClick={onCopy}
        className="hover:text-blue-400 transition"
        title="Copy"
      >
        <FaCopy />
      </button>

      {/* Regenerate */}
      <button
        onClick={onRegenerate}
        className="hover:text-yellow-400 transition"
        title="Regenerate"
      >
        <FaRedo />
      </button>
    </div>
  );
};

export default ResponseActions;