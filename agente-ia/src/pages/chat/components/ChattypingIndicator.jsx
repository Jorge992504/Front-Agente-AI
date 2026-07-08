import "./Chattypingindicator.css";

export default function ChatTypingIndicator() {
  return (
    <div className="chat-message chat-message-ia">
      <div className="chat-message-bubble chat-typing-bubble">
        <span className="chat-typing-dot" />
        <span className="chat-typing-dot" />
        <span className="chat-typing-dot" />
      </div>
    </div>
  );
}
