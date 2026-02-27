import Sidebar from "../components/sidebar";
import Header from "../components/Header";
import TaskCard from "../components/TaskCard";
import RightPanel from "../components/rightpanel";
import Performance from "../components/performance";

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <div className="flex flex-1 gap-6 p-6 overflow-auto">
          <div className="flex-1">
            <h2 className="text-xl font-semibold mb-4">
              Latest Released
            </h2>

            <div className="grid grid-cols-2 gap-6">
              <TaskCard />
              <TaskCard />
            </div>
            <div className="mt-10">
            <Performance />
            </div>
          </div>

          <RightPanel />
        </div>
      </div>
    </div>
  );
}