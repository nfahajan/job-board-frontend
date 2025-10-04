"use client";

import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useEffect, useState, useMemo } from "react";
import {
  Briefcase,
  FileText,
  MessageSquare,
  Bookmark,
  MapPin,
  Clock,
  DollarSign,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from "recharts";
import Link from "next/link";
import {
  useGetMyStatsQuery,
  useGetMonthlyStatsQuery,
} from "@/redux/features/applicationApi";

const statCards = (stats: {
  totalApplications: number;
  pendingApplications: number;
  interviewingApplications: number;
  offeredApplications: number;
  rejectedApplications: number;
  acceptedApplications: number;
}) => [
  {
    title: "Total Applications",
    value: String(stats.totalApplications || 0),
    icon: Briefcase,
    bgColor: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    title: "Pending",
    value: String(stats.pendingApplications || 0),
    icon: FileText,
    bgColor: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  {
    title: "Interviewing / Offers",
    value: String(
      (stats.interviewingApplications || 0) + (stats.offeredApplications || 0)
    ),
    icon: MessageSquare,
    bgColor: "bg-indigo-50",
    iconColor: "text-indigo-600",
  },
  {
    title: "Accepted",
    value: String(stats.acceptedApplications || 0),
    icon: Bookmark,
    bgColor: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
];

interface Job {
  id: string;
  title: string;
  company: {
    name: string;
    logo?: string;
  };
  location: string;
  salary?: number;
  type: string;
  createdAt: string;
  isActive: boolean;
}

export default function JobSeekerDashboard() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const [chartPeriod, setChartPeriod] = useState("6months");

  const { data: statsData, isLoading: isStatsLoading } = useGetMyStatsQuery();
  const { data: monthlyStatsData, isLoading: isMonthlyStatsLoading } =
    useGetMonthlyStatsQuery();

  const stats = statsData?.data || {
    totalApplications: 0,
    pendingApplications: 0,
    interviewingApplications: 0,
    offeredApplications: 0,
    rejectedApplications: 0,
    acceptedApplications: 0,
    recentApplications: [],
  };

  // Transform monthly stats data for the chart
  const allChartData = monthlyStatsData?.data || [];

  // Filter chart data based on selected period
  const chartData = useMemo(() => {
    if (!allChartData.length) return [];

    const currentMonth = new Date().getMonth();
    let monthsToShow = 12; // Default to all months

    switch (chartPeriod) {
      case "1month":
        monthsToShow = 1;
        break;
      case "3months":
        monthsToShow = 3;
        break;
      case "6months":
        monthsToShow = 6;
        break;
      case "12months":
        monthsToShow = 12;
        break;
      default:
        monthsToShow = 12;
    }

    // Return the last N months
    return allChartData.slice(-monthsToShow);
  }, [allChartData, chartPeriod]);

  // Auth check - redirect if not authenticated or not job seeker
  useEffect(() => {
    if (!isLoading && (!isAuthenticated || user?.role !== "jobSeeker")) {
      router.push("/auth/login");
    }
  }, [isAuthenticated, user, router, isLoading]);

  // This function is no longer needed since we're using RTK Query
  // const fetchDashboardData = async () => {
  //   // Removed unused fetch logic
  // };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "reviewed":
        return "bg-blue-100 text-blue-800";
      case "interviewing":
        return "bg-purple-100 text-purple-800";
      case "offered":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (isLoading || isStatsLoading || isMonthlyStatsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.profile?.firstName || user?.email}!
          </h1>
          <p className="text-gray-600">Ready to jump back in?</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards(stats).map((stat, index) => (
            <Card key={index} className="border-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`h-6 w-6 ${stat.iconColor}`} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">
                      {stat.value}
                    </p>
                    <p className="text-sm text-gray-600">{stat.title}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="">
          {/* Applications  Chart */}
          <div>
            <Card className="border-0 shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg font-semibold">
                  Your Applications
                </CardTitle>
                <Select value={chartPeriod} onValueChange={setChartPeriod}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1month">Last Month</SelectItem>
                    <SelectItem value="3months">Last 3 Months</SelectItem>
                    <SelectItem value="6months">Last 6 Months</SelectItem>
                    <SelectItem value="12months">Last 12 Months</SelectItem>
                  </SelectContent>
                </Select>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <XAxis
                        dataKey="month"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: "#6B7280" }}
                      />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: "#6B7280" }}
                      />
                      <Line
                        type="monotone"
                        dataKey="count"
                        stroke="#3B82F6"
                        strokeWidth={3}
                        dot={{ fill: "#3B82F6", strokeWidth: 2, r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recent Applications */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            Recent Applications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {stats.recentApplications.map((app: any) => (
              <Card
                key={app.id}
                className="border-0 shadow-sm hover:shadow-md transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center overflow-hidden">
                        {app.job?.company?.logo ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={app.job.company.logo}
                            alt={app.job.company.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="text-gray-700 font-semibold text-lg">
                            {app.job?.company?.name?.slice(0, 1).toUpperCase()}
                          </span>
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">
                          {app.job?.title}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2">
                          {app.job?.company?.name}
                        </p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-3 w-3" />
                            <span>{app.job?.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-3 w-3" />
                            <span>
                              {new Date(app.appliedAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={`/jobs/${app.job?.id}`}>View</Link>
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge className={getStatusColor(app.status)}>
                      {app.status}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
