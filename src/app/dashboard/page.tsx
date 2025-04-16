"use client";
import useAuthCheck from "@/hooks/useAuthCheck"; 

const Dashboard = () => {
  useAuthCheck(); // Automatically checks the token and redirects if expired

  return (
    <div>
      <h1>Welcome to your Dashboard</h1>
      <p>Here you can view your account details and more.</p>
    </div>
  );
};

export default Dashboard;
