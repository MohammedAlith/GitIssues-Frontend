import React, { useState } from "react";

export interface Issue {
  number: number;
  title: string;
  body: string;
  state: "open" | "closed";
  url?: string; // optional GitHub URL
}

interface IssueItemProps {
  issue: Issue;
  onUpdate: (newState: "open" | "closed") => void;
}

export default function IssueItem({ issue, onUpdate }: IssueItemProps) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(issue.title);
  const [body, setBody] = useState(issue.body);

  const handleUpdate = async () => {
    try {
      const res = await fetch(`https://gitissues.onrender.com/updateIssue/${issue.number}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, body }),
      });
      const data = await res.json();
      if (data.success) {
        onUpdate(issue.state);
        setEditing(false);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const toggleState = async () => {
    try {
      const newState = issue.state === "open" ? "closed" : "open";
      const res = await fetch(`https://gitissues.onrender.com/closeIssue/${issue.number}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ state: newState }),
      });
      const data = await res.json();
      if (data.success) onUpdate(newState); 
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="border-2 p-4 rounded-lg mb-2  flex flex-col gap-3">
      <div className="flex flex-col gap-2">
        {editing ? (
          <>
            <input
              className="mb-2 p-1 border rounded "
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              className="mb-2 p-1 border rounded "
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
            <div className="flex gap-5">
              <button
                onClick={handleUpdate}
                className="bg-green-600 text-white px-2 py-1 rounded mr-2"
              >
                Save
              </button>
              <button
                onClick={() => setEditing(false)}
                className="bg-gray-400 text-white px-2 py-1 rounded"
              >
                Cancel
              </button>
            </div>
          </>
        ) : (
          <>
            <a
              href={issue.url || `https://github.com/MohammedAlith/GitIssues/issues/${issue.number}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-600 hover:underline text-3xl underline"
            >
              {issue.title}
            </a>
            <p className=" text-gray-700 text-xl">{issue.body}</p>
            <p className=" text-gray-900 text-2xl">
              State: <span className=" text-red-700">{issue.state}</span>
            </p>
          </>
        )}
      </div>

      {!editing && (
        <div className="flex  gap-2">
          <button
            onClick={() => setEditing(true)}
            className="bg-yellow-500 text-white px-2 py-1 rounded w-fit"
          >
            Edit
          </button>
          <button
            onClick={toggleState}
            className={`px-2 py-1 rounded w-fit ${
              issue.state === "open" ? "bg-red-600 text-white" : "bg-green-600 text-white"
            }`}
          >
            {issue.state === "open" ? "Close" : "Reopen"}
          </button>
        </div>
      )}
    </div>
  );
}
