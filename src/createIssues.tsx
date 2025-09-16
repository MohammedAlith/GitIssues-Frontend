import React, { useState } from "react";

export default function CreateIssue({ onIssueCreated }: any) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      const res = await fetch("https://gitissues.onrender.com/createIssue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, body }),
      });
      const data = await res.json();
      if (data.success) {
        setTitle("");
        setBody("");
        onIssueCreated();
        setIsOpen(false);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
    
      <button
        onClick={() => setIsOpen(true)}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Create Issue
      </button>

      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-lg shadow-lg w-96 p-6 relative">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-xl font-bold"
            >
              &times;
            </button>
            <h2 className="text-xl font-semibold mb-4">Create Issue</h2>
            <form onSubmit={handleSubmit}>
              <input
                className="w-full mb-2 p-2 border rounded"
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
              <textarea
                className="w-full mb-2 p-2 border rounded"
                placeholder="Body"
                value={body}
                onChange={(e) => setBody(e.target.value)}
              />
              <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full">
                Create
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
