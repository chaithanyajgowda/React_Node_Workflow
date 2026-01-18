import { useEffect, useState } from "react";

interface Workflow {
  id: string;
  name: string;
  owner: string;
  status: "active" | "paused";
  startTime: string;
  pinned?: boolean;
}

const sidebarItems = [
  "New",
  "Workspace",
  "Recent",
  "Catalog",
  "Workflow",
  "Compute",
  "SQL Editor",
  "Dashboard",
  "Job Runs",
  "Play Ground",
];

export default function Workflow() {
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeSidebar, setActiveSidebar] = useState("Workflow");
  const [activeTab, setActiveTab] =
    useState<"all" | "active" | "paused">("all");

  const [search, setSearch] = useState("");
  const [createdBy, setCreatedBy] = useState("all");
  const [onlyPinned, setOnlyPinned] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5000/api/workflows")
      .then(res => res.json())
      .then(data =>
        setWorkflows(
          data.map((w: Workflow) => ({
            ...w,
            pinned: Math.random() > 0.5,
          }))
        )
      )
      .catch(() => setError("Failed to load workflows"))
      .finally(() => setLoading(false));
  }, []);

  const toggleWorkflowStatus = (id: string) => {
    setWorkflows(prev =>
      prev.map(w =>
        w.id === id
          ? { ...w, status: w.status === "active" ? "paused" : "active" }
          : w
      )
    );
  };

  const filteredWorkflows = workflows.filter(w => {
    if (activeTab !== "all" && w.status !== activeTab) return false;
    if (search && !w.name.toLowerCase().includes(search.toLowerCase()))
      return false;
    if (createdBy !== "all" && w.owner !== createdBy) return false;
    if (onlyPinned && !w.pinned) return false;
    return true;
  });

  const allCount = workflows.length;
  const activeCount = workflows.filter(w => w.status === "active").length;
  const pausedCount = workflows.filter(w => w.status === "paused").length;

  const owners = Array.from(new Set(workflows.map(w => w.owner)));
  const schedules = ["0 1 * * *", "30 2 * * 1", "0 7 1 * *"];

  return (
    <div className="flex h-screen bg-slate-100">
      {/* ================= SIDEBAR ================= */}
      <aside className="w-64 bg-blue-900 text-white flex flex-col rounded-r-[28px] shadow-xl">
        <div className="p-6 font-bold text-xl border-b border-blue-800">
          LOGO
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2 text-sm">
          {sidebarItems.map(item => (
            <SidebarItem
              key={item}
              label={item}
              active={activeSidebar === item}
              onClick={() => setActiveSidebar(item)}
            />
          ))}
        </nav>
      </aside>

      {/* ================= MAIN ================= */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-2xl font-semibold">Workflow List</h1>
              <p className="text-sm text-gray-500">
                A short description will be placed right over here
              </p>
            </div>

            <div className="flex items-center gap-3">
              <input
                placeholder="Search data, notebooks, recents and more"
                className="w-80 px-5 py-2.5 rounded-full border text-sm shadow-sm"
              />
              <button className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-2.5 rounded-full text-sm font-medium">
                + Create Workflow
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-5">
            <Tab label="All" count={allCount} active={activeTab === "all"} onClick={() => setActiveTab("all")} />
            <Tab label="Active" count={activeCount} active={activeTab === "active"} onClick={() => setActiveTab("active")} />
            <Tab label="Paused" count={pausedCount} active={activeTab === "paused"} onClick={() => setActiveTab("paused")} />
          </div>

          {/* Filters */}
          <div className="flex items-center gap-3 mb-5">
            <input
              placeholder="Search by workflow and tasks"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="flex-1 px-5 py-2.5 rounded-full border text-sm"
            />

            <select
              value={createdBy}
              onChange={e => setCreatedBy(e.target.value)}
              className="px-4 py-2.5 rounded border text-sm"
            >
              <option value="all">Created by</option>
              {owners.map(o => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={onlyPinned}
                onChange={e => setOnlyPinned(e.target.checked)}
              />
              Only pinned
            </label>
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            {loading && <p className="p-6 text-gray-500">Loading workflows...</p>}
            {error && <p className="p-6 text-red-500">{error}</p>}

            {!loading && !error && (
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr className="text-left">
                    <th className="p-4">State</th>
                    <th>Name</th>
                    <th>Owner</th>
                    <th>Runs</th>
                    <th>Schedule</th>
                    <th>Last Runs</th>
                    <th>Next Runs</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredWorkflows.map((wf, index) => (
                    <tr
                      key={wf.id}
                      className="border-b hover:bg-gray-50 h-[72px]"
                    >
                      <td className="p-4">
                        <Toggle
                          checked={wf.status === "active"}
                          onChange={() => toggleWorkflowStatus(wf.id)}
                        />
                      </td>

                      <td>
                        <p className="font-medium mb-1">{wf.name}</p>
                        <div className="flex gap-1">
                          <Tag label="kubernetes" />
                          <Tag label="spark" />
                        </div>
                      </td>

                      <td>
                        <span className="bg-gray-100 px-2 py-1 rounded-full text-xs">
                          {wf.owner}
                        </span>
                      </td>

                      <td>
                        <div className="flex gap-1">
                          <RunCircle color="green" />
                          <RunCircle color="gray" />
                          <RunCircle color="red" />
                        </div>
                      </td>

                      <td>
                        <span className="bg-gray-200 px-2 py-1 rounded text-xs">
                          {schedules[index % schedules.length]}
                        </span>
                      </td>

                      <td>-</td>

                      <td className="text-gray-600">
                        {new Date(wf.startTime).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

/* ================= COMPONENTS ================= */

const SidebarItem = ({ label, active, onClick }: any) => (
  <div
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition
      ${active ? "bg-blue-700 text-white" : "text-blue-100 hover:bg-blue-800"}
    `}
  >
    <span className="w-2 h-2 bg-white rounded-full opacity-70"></span>
    {label}
  </div>
);

const Tab = ({ label, count, active, onClick }: any) => (
  <button
    onClick={onClick}
    className={`px-4 py-1 rounded-full text-sm ${
      active ? "bg-blue-200 text-blue-900" : "bg-gray-200 text-gray-700"
    }`}
  >
    {label} ({count})
  </button>
);

const Tag = ({ label }: any) => (
  <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs">
    {label}
  </span>
);

const RunCircle = ({ color }: any) => (
  <span
    className={`w-5 h-5 rounded-full border flex items-center justify-center text-xs ${
      color === "green"
        ? "border-green-500 text-green-600"
        : color === "red"
        ? "border-red-500 text-red-600"
        : "border-gray-300 text-gray-500"
    }`}
  >
    0
  </span>
);

const Toggle = ({ checked, onChange }: any) => (
  <div
    onClick={onChange}
    className={`w-10 h-5 rounded-full p-1 cursor-pointer transition ${
      checked ? "bg-green-500" : "bg-gray-300"
    }`}
  >
    <div
      className={`w-4 h-4 bg-white rounded-full transition-transform ${
        checked ? "translate-x-5" : ""
      }`}
    />
  </div>
);
