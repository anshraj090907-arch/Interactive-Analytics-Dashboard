import { useState } from "react";

import KPIcard from "./components/KPIcard";
import SalesChart from "./components/SalesChart";
import UserChart from "./components/UserChart";
import DataTable from "./components/DataTable";
import SearchBar from "./components/SearchBar";
import FilterPanel from "./components/FilterPanel";

import {
  salesData,
  userGrowth,
  tableData
} from "./data/dashboardData";

function App() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredData = tableData.filter(
    (item) =>
      item.customer
        .toLowerCase()
        .includes(search.toLowerCase()) &&
      (filter === "All" ||
        item.status === filter)
  );

  return (
    <div className="min-h-screen p-6">

      <h1 className="text-4xl font-bold mb-6">
        Interactive Analytics Dashboard
      </h1>

      <div className="grid md:grid-cols-4 gap-4 mb-6">

        <KPIcard
          title="Total Revenue"
          value="$120,000"
        />

        <KPIcard
          title="Users"
          value="8,540"
        />

        <KPIcard
          title="Orders"
          value="1,245"
        />

        <KPIcard
          title="Growth"
          value="18%"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <SalesChart data={salesData} />
        <UserChart data={userGrowth} />
      </div>

      <div className="flex gap-4 mb-4">
        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <FilterPanel
          filter={filter}
          setFilter={setFilter}
        />
      </div>

      <DataTable data={filteredData} />

    </div>
  );
}

export default App;