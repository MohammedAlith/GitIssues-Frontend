import React, { useEffect, useState } from "react";
import IssueItem, { Issue } from "./IssueItem";

export default function IssueList() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [activeTab, setActiveTab] = useState<"open" | "closed">("open");
  const [loading, setLoading] = useState(false);

  const fetchIssues = async (state: "open" | "closed") => {
    try {
      setLoading(true);
      const res = await fetch(`https://gitissues.onrender.com/getIssues?state=${state}`);
      const data = await res.json();
      if (data.success) {
        const mappedIssues: Issue[] = data.issues.map((i: any) => ({
          number: i.number,
          title: i.title,
          body: i.body,
          state: i.state,
          url: i.url || i.html_url,
        }));
        setIssues(mappedIssues);
      }
    } catch (err) {
      console.error("Error fetching issues:", err);
      setIssues([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIssues(activeTab);
  }, [activeTab]);

  return (
    <div className="w-full mx-auto mt-4">
      <div className="flex justify-between m-4">
        <button
          className={`px-4 py-2 rounded ${
            activeTab === "open" ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
          onClick={() => setActiveTab("open")}
        >
          Open
        </button>
        <button
          className={`px-4 py-2 rounded ${
            activeTab === "closed" ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
          onClick={() => setActiveTab("closed")}
        >
          Closed
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <p className="text-lg font-semibold text-gray-600">
            Loading {activeTab} issues...
          </p>
        </div>
      ) : issues.length === 0 ? (
        <p className="text-gray-500 text-center">No {activeTab} issues found.</p>
      ) : (
        issues.map((issue) => (
          <IssueItem
            key={issue.number}
            issue={issue}
            onUpdate={(newState) => {
              if (newState !== activeTab) {
               
                setActiveTab(newState);
              } else {
                fetchIssues(activeTab);
              }
            }}
          />
        ))
      )}
    </div>
  );
}
