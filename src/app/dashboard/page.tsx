"use client";
import Link from "next/link";
import useAuthCheck from "@/hooks/useAuthCheck";
import { PlusCircle, Building2, Eye, Star, MessageSquare } from "lucide-react";
import useUser from "@/hooks/useUser";

const Dashboard = () => {
  useAuthCheck();
  const user = useUser();
  const userName = user ? user.firstName : "Guest";

  return (
    <div className="px-4 py-6 sm:px-6 lg:px-8 bg-white min-h-screen">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Dashboard
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Welcome back, {userName}! Here&apos;s an overview of your
            businesses.
          </p>
        </div>
        <Link
          href="/dashboard/add-business"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-white shadow hover:bg-emerald-600 transition-colors"
        >
          <PlusCircle className="h-5 w-5" />
          Add New Business
        </Link>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DashboardCard
          title="Total Businesses"
          value="3"
          subtitle="+1 from last month"
          icon={<Building2 className="h-5 w-5 text-emerald-500" />}
        />
        <DashboardCard
          title="Total Views"
          value="2,350"
          subtitle="+15% from last month"
          icon={<Eye className="h-5 w-5 text-blue-500" />}
        />
        <DashboardCard
          title="Average Rating"
          value="4.8"
          subtitle="+0.2 from last month"
          icon={<Star className="h-5 w-5 text-yellow-500" />}
        />
        <DashboardCard
          title="New Reviews"
          value="24"
          subtitle="+30% from last month"
          icon={<MessageSquare className="h-5 w-5 text-purple-500" />}
        />
      </div>
    </div>
  );
};

interface DashboardCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
}

const DashboardCard = ({ title, value, subtitle, icon }: DashboardCardProps) => (
  <div className="rounded-xl border border-emerald-200 bg-white p-6 shadow-sm hover:shadow-md transition-all">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-sm font-medium text-gray-600">{title}</h3>
      {icon}
    </div>
    <div className="text-2xl sm:text-3xl font-bold text-emerald-500">{value}</div>
    <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
  </div>
);


export default Dashboard;
