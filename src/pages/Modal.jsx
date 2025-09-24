import { useState } from "react";
import Card from "../components/Card/Card";
import ChatMessages from "./ChatMessages";

const Modal = ({ isOpen, onClose }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");

  // Dummy knowledge base
  const dummyAnswers = {
    "How to model assets?": {
      text: "To model assets, start by defining their attributes (name, type, category) and then establish the hierarchy structure.",
      refs: [
        { title: "Asset Modeling Guide", link: "#" },
        { title: "Best Practices: Asset Hierarchy", link: "#" },
      ],
    },
    "How to associate SKUs?": {
      text: "You can associate SKUs by linking them to inventory items or assets for proper stock tracking.",
      refs: [{ title: "SKU Mapping Documentation", link: "#" }],
    },
    "How to perform Opportunity App config?": {
      text: "To configure Opportunity App: 1) Open a JIRA ticket with setup details. 2) Link configuration issues in Helpdesk. 3) Ensure your ETC Manager has the config applied.",
      refs: [
        { title: "Opportunity App Setup Guide", link: "#" },
        { title: "JIRA Helpdesk", link: "#" },
        { title: "JIRA Helpdesk344", link: "#" }
      ],
    },
    "How to perform Site level configurations?": {
      text: "Navigate to Settings → Site Configurations → choose the site and apply rules like location, thresholds, and access.",
      refs: [{ title: "Site Configuration Manual", link: "#" }],
    },
    "Diagnose a problem": {
      text: "Please provide details of your problem—our assistant will guide you step by step depending on the issue.",
      refs: [{ title: "Troubleshooting Checklist", link: "#" }],
    },
  };

  const suggestions = Object.keys(dummyAnswers);

  if (!isOpen) return null;

  // Send message logic
  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    // Add user request bubble
    const request = { type: "request", text };
    setMessages((prev) => [...prev, request]);

    // Reset input field
    setInputValue("");

    // Add loading placeholder
    setMessages((prev) => [...prev, { type: "loading" }]);

    // After delay -> bot reply
    setTimeout(() => {
      const found = dummyAnswers[text];
      const response = found
        ? { type: "response", text: found.text, refs: found.refs }
        : {
            type: "response",
            text: "I don't have an answer to this question.",
            refs: [],
          };

      setMessages((prev) => {
        const newMessages = [...prev];
        const loadingIndex = newMessages.findIndex((m) => m.type === "loading");
        if (loadingIndex !== -1) {
          newMessages[loadingIndex] = response;
        } else {
          newMessages.push(response);
        }
        return newMessages;
      });
    }, 2000);
  };

  return (
    <div
      className={`fixed bg-gray-600 bg-opacity-50 border border-red-500 rounded p-2 grid grid-rows-[auto_1fr_auto] overflow-hidden z-50
      ${isFullscreen ? "inset-0 w-full h-full" : "top-0 right-0 h-full max-w-lg w-full"}`}
    >
      {/* Header */}
      <div className="flex justify-between items-center p-2 text-white sticky top-0 z-10">
        <span className="font-semibold">Forge Assist</span>
        <div className="flex gap-3">
          <span
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="cursor-pointer hover:text-green-400"
          >
            [ ]
          </span>
          <span onClick={onClose} className="cursor-pointer hover:text-red-400">
            ✕
          </span>
        </div>
      </div>

      {/* Body */}
      <div
        className={`px-2 py-4 hide-scrollbar ${
          messages.length > 0 ? "overflow-y-auto flex-1" : "h-auto"
        }`}
      >
        {/* Intro */}
        <div
          className={`flex flex-col mb-6 ${
            messages.length > 0 ? "mt-0" : "mt-[263px]"
          }`}
        >
          <h1 className="text-3xl text-gray-300">Hello, Welcome to</h1>
          <h1 className="text-2xl text-white">Forge Assist</h1>
        </div>

        {/* Suggestions */}
        <div>
          <small className="text-gray-300">Suggestions</small>
          <div className="grid grid-cols-2 gap-2 mt-1">
            {suggestions.slice(0, 4).map((s, i) => (
              <Card key={i}>
                <button
                  onClick={() => handleSendMessage(s)}
                  className="w-full text-left"
                >
                  {s} <span>{`->`}</span>
                </button>
              </Card>
            ))}
          </div>
          <div className="grid grid-cols-1 mt-2">
            <Card>
              <button
                onClick={() => handleSendMessage(suggestions[4])}
                className="w-full text-left"
              >
                {suggestions[4]} <span>{`->`}</span>
              </button>
            </Card>
          </div>
        </div>

        {/* Chat Messages */}
        {messages.length > 0 && (
          <div className="mt-6">
            <ChatMessages messages={messages} />
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="p-2 sticky bottom-0 z-10 bg-gray-600 bg-opacity-70">
        <div className="relative flex items-center mb-1">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage(inputValue);
              }
            }}
            className="border border-white text-gray-50 bg-gray-800 rounded pl-3 pr-10 py-2 resize-none h-12 focus:outline-none w-full"
            placeholder="Ask me anything..."
          />
          {/* Send Button (Fixed) */}
          <button
            onClick={() => handleSendMessage(inputValue)}
            className="absolute right-3 p-2 rounded-full bg-red-500 text-white hover:bg-red-600 transition"
          >
            <i className="fa fa-paper-plane" />
          </button>
        </div>
        <small className="text-gray-300 text-xs">
          Responses are AI-generated and may not be accurate. Always verify
          outputs.
        </small>
      </footer>
    </div>
  );
};

export default Modal;