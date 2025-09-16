import React from "react";
import CreateIssue from "./createIssues";
import IssueList from "./IssueList";

export default function App() {
  const [refresh, setRefresh] = React.useState(false);

  return (
 <div className="min-h-screen flex flex-col items-center p-6">
  {/* Header + Create button */}
  <div className="flex flex-col md:flex-row justify-between w-full max-w-4xl mb-6 gap-4">
    <h1 className="text-2xl font-bold">GitHub Issue </h1>
    <CreateIssue onIssueCreated={() => setRefresh(!refresh)} />
  </div>

  {/* Issue list */}
  <div className="w-full max-w-4xl">
    <IssueList key={refresh ? 1 : 0} />
  </div>
</div>

  );
}
