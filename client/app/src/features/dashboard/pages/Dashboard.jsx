import React, { useState } from "react";
import DashboardContainer from "../components/DashboardContainer";
import FullPageLoader from "../../../components/ui/loader/FullPageLoader";
import { useEffect } from "react";
import { getAllListsApi } from "../api/dashboardApi";

const Dashboard = () => {
  const [items, setItems] = useState([
    {
      id: 16782,
      title: "List one",
      tasks: [
        {
          name: "task 1",
          completed: false,
        },
      ],
      date: "12/01/2025",
    },
    {
      id: 1678222,
      title: "List two",
      tasks: [
        {
          name: "task 2",
          completed: true,
        },
        {
          name: "task 1",
          completed: true,
        },
      ],
      date: "22/01/2045",
    },
    {
      id: 1672282,
      title: "List three",
      tasks: [
        {
          name: "task 1",
          completed: false,
        },
        {
          name: "task 2",
          completed: false,
        },
        {
          name: "task 3",
          completed: true,
        },
      ],
      date: "12/01/2025",
    },
  ]);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadDashboard() {
      const result = await getAllListsApi();
      console.log(result)
    }

    loadDashboard()
  }, []);

  return (
    <div>
      {loading ? (
        <FullPageLoader />
      ) : (
        <DashboardContainer
          title="My Lists"
          count="10"
          items={items}
          setItems={setItems}
        />
      )}
    </div>
  );
};

export default Dashboard;
