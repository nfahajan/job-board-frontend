"use client";
import React from "react";
import { useGetAdminStatsQuery } from "@/redux/features/stateApi";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import {
  Users,
  Building2,
  Briefcase,
  FileText,
  Activity,
  Loader2,
} from "lucide-react";

const StatCard = ({
  title,
  value,
  icon: Icon,
}: {
  title: string;
  value: number | string;
  icon: React.ComponentType<any>;
}) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <Icon className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
    </CardContent>
  </Card>
);

const AdminDashboard = () => {
  const { data, isLoading, isError } = useGetAdminStatsQuery();
  const stats = data?.data;

  if (isLoading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (isError || !stats) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center text-gray-600">
        Failed to load admin stats. Please try again later.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Admin Dashboard
        </h1>

        {/* Top stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Users" value={stats.totalUsers} icon={Users} />
          <StatCard
            title="Total Companies"
            value={stats.totalCompanies}
            icon={Building2}
          />
          <StatCard
            title="Total Jobs"
            value={stats.totalJobs}
            icon={Briefcase}
          />
          <StatCard
            title="Applications"
            value={stats.totalApplications}
            icon={FileText}
          />
        </div>

        {/* Secondary stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Jobs Overview</CardTitle>
              <CardDescription>Active vs total jobs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-gray-700">
                Active Jobs:{" "}
                <span className="font-medium">{stats.activeJobs}</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Pending Applications</CardTitle>
              <CardDescription>Awaiting review</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats.pendingApplications}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="h-5 w-5 mr-2" /> Recent Users
              </CardTitle>
              <CardDescription>Last 5 registered users</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {stats.recentUsers?.map((u: any) => (
                  <div
                    key={u.id}
                    className="flex items-center justify-between p-3 border rounded-md bg-white"
                  >
                    <div>
                      <div className="font-medium text-gray-900">{u.email}</div>
                      <div className="text-xs text-gray-500">
                        Role: {u.role}
                      </div>
                    </div>
                    <div className="text-xs text-gray-500">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Briefcase className="h-5 w-5 mr-2" /> Recent Jobs
              </CardTitle>
              <CardDescription>Latest job postings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {stats.recentJobs?.map((j: any) => (
                  <div key={j.id} className="p-3 border rounded-md bg-white">
                    <div className="font-medium text-gray-900 line-clamp-1">
                      {j.title}
                    </div>
                    <div className="text-xs text-gray-500">
                      {j.company?.name} • {j.location}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="h-5 w-5 mr-2" /> Recent Applications
              </CardTitle>
              <CardDescription>Latest candidate activity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {stats.recentApplications?.map((a: any) => (
                  <div key={a.id} className="p-3 border rounded-md bg-white">
                    <div className="font-medium text-gray-900 line-clamp-1">
                      {a.user?.profile?.firstName || "-"}{" "}
                      {a.user?.profile?.lastName || ""}
                    </div>
                    <div className="text-xs text-gray-500">
                      {a.job?.title} •{" "}
                      {new Date(a.appliedAt).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
