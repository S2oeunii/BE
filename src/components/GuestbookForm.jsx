import React, { useState } from "react";
import pb from "@/utils/pocketbase";

function GuestbookForm({ onMessageSent }) {
  const [recipient, setRecipient] = useState(""); // 받는 사람
  const [sender, setSender] = useState(""); // 보내는 사람
  const [message, setMessage] = useState(""); // 메시지
  const [error, setError] = useState(null); // 에러 관리

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (message.length < 10) {
      setError({ message: "메시지는 최소 10자 이상이어야 합니다." });
      return;
    }

    const formData = {
      recipient,
      sender,
      message,
    };

    try {
      await pb.collection("messages").create(formData);
      alert("메시지가 전송되었습니다!");
      setRecipient("");
      setSender("");
      setMessage("");
      onMessageSent();
      setError(null);
    } catch (error) {
      console.error("Error sending message:", error);
      if (error.response && error.response.data) {
        setError(error.response.data); // 에러 데이터 저장
      } else {
        setError({ message: "메시지 전송에 실패했습니다." });
      }
    }
  };

  return (
    <form className="message-form" onSubmit={handleSubmit}>
      <div className="toFrom">

        {/* To */}
        <label className="toInput">
          <span>TO. </span>
          <input
            type="text"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            required
          />
        </label>

        {/* From */}
        <label className="fromInput">
          <span>FROM. </span>
          <input
            type="text"
            value={sender}
            onChange={(e) => setSender(e.target.value)}
            required
          />
        </label>
      </div>

      {/* 메시지 내용 */}
      <label className="messageText">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows="4"
          minLength="10"
          required
          placeholder="메시지를 최소 10자 이상 입력해 주세요."
        />
      </label>

      {/* 제출 버튼 */}
      <button className="submitBtn" type="submit">
        SEND
      </button>

      {/* 에러 메시지 문자열 변환 */}
      {error && (
        <p className="error-message">
          Error: {error.message || JSON.stringify(error)}
        </p>
      )}
    </form>
  );
}

export default GuestbookForm;
