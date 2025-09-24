import { useEffect, useRef } from "react";
import Card from "../components/Card/Card";
import ResponseActions from "../components/Card/ResponseActions";

const ChatMessages = ({ messages }) => {
  const bottomRef = useRef(null);

  // Auto scroll to last message whenever messages change
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  const chunkArray = (arr, size) => {
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
      chunks.push(arr.slice(i, i + size));
    }
    return chunks;
  };

  return (
    <div className="flex flex-col gap-6 overflow-y-auto">
      {messages.map((msg, index) => {
        // 👉 User Request
        if (msg.type === "request") {
          return (
            <div key={index} className="flex justify-end">
              <div className="max-w-xs px-4 py-2 border border-black text-white rounded-lg text-sm shadow-md rounded-br-none bg-gray-800">
                {msg.text}
              </div>
            </div>
          );
        }

        // 👉 Loading state
        if (msg.type === "loading") {
          return (
            <div
              key={index}
              className="flex items-center gap-1 text-gray-300 pl-2"
            >
              <span className="animate-bounce">●</span>
              <span className="animate-bounce delay-150">●</span>
              <span className="animate-bounce delay-300">●</span>
            </div>
          );
        }

        // 👉 Bot Response
        return (
          <div key={index} className="flex flex-col gap-2 items-start w-full">
            <div className="text-sm text-red-300 font-semibold mb-1">
              Forge Assist
            </div>
            <div className="w-full px-4 py-3 border border-black text-white rounded-lg text-sm shadow-md rounded-bl-none bg-gray-700">
              {msg.text}
              <div className="flex justify-end w-full pr-2 mt-1">
                <ResponseActions
                  onLike={() => console.log("👍 Response liked")}
                  onDislike={() => console.log("👎 Response disliked")}
                  onCopy={() => handleCopy(msg.text)}
                  onRegenerate={() => console.log("🔄 Regenerate response")}
                />
              </div>
            </div>

            {/* References Section */}
            {msg.refs && msg.refs.length > 0 && (
              <div className="w-full mt-2">
                <p className="text-sm text-gray-300 font-semibold mb-2">
                  References:
                </p>

                {/* Group into chunks of 2 */}
                {chunkArray(msg.refs, 2).map((row, rowIndex) => (
                  <div
                    key={rowIndex}
                    className={`grid gap-2 ${
                      row.length === 1 ? "grid-cols-1 mt-2" : "grid-cols-2"
                    } w-full`}
                  >
                    {row.map((ref, i) => (
                      <Card key={i} className="text-center">
                        <a
                          href={ref.link}
                          target="_blank"
                          rel="noreferrer"
                          className="block text-sm text-gray-200 hover:underline"
                        >
                          {ref.title}
                        </a>
                      </Card>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}

      {/* invisible div for scrolling */}
      <div ref={bottomRef} />
    </div>
  );
};

export default ChatMessages;