"use client";

import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Briefcase,
  Users,
  Building,
  MapPin,
  DollarSign,
  Calendar,
  TrendingUp,
  Eye,
  Edit,
  Plus,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useGetEmployerStatsQuery } from "@/redux/features/applicationApi";

interface Job {
  id: string;
  title: string;
  location: string;
  salary?: number;
  type: string;
  createdAt: string;
  isActive: boolean;
  applicationsCount: number;
}

interface Application {
  id: string;
  job: {
    title: string;
  };
  user: {
    profile: {
      firstName: string;
      lastName: string;
    };
  };
  status: string;
  appliedAt: string;
}

interface Company {
  name: string;
  description?: string;
  website?: string;
  address?: string;
  logo?: string;
}

export default function EmployerDashboard() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const [company, setCompany] = useState<Company | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [recentApplications, setRecentApplications] = useState<Application[]>(
    []
  );
  const [stats, setStats] = useState({
    totalJobs: 0,
    activeJobs: 0,
    totalApplications: 0,
    pendingApplications: 0,
  });

  const { data: employerStatsResponse, isLoading: isStatsLoading } =
    useGetEmployerStatsQuery();

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      router.push("/auth/login");
      return;
    }

    if (user?.role !== "employer") {
      router.push("/auth/unauthorized");
      return;
    }

    // Fetch dashboard data (jobs/company still via REST for now)
    fetchDashboardData();
  }, [isAuthenticated, user, isLoading, router]);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem("accessToken");
      if (!token) return;

      // Fetch company info
      const companyResponse = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/companies/my-company`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (companyResponse.ok) {
        const companyData = await companyResponse.json();
        setCompany(companyData);
      }

      // Fetch company jobs
      const jobsResponse = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/jobs/company`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (jobsResponse.ok) {
        const jobsData = await jobsResponse.json();
        setJobs(jobsData);
      }

      // Stats and recent applications now come from RTK Query hook
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case "reviewed":
        return <Eye className="h-4 w-4 text-blue-600" />;
      case "interviewing":
        return <Calendar className="h-4 w-4 text-purple-600" />;
      case "offered":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "rejected":
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return <Clock className="h-4 w-4 text-gray-600" />;
    }
  };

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

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  // Prefer RTK Query data when available
  const statsData = employerStatsResponse?.data;
  const totalJobs = statsData?.totalJobs ?? stats.totalJobs;
  const activeJobs = statsData?.activeJobs ?? stats.activeJobs;
  const totalApplications =
    statsData?.totalApplications ?? stats.totalApplications;
  const pendingApplications =
    statsData?.pendingApplications ?? stats.pendingApplications;
  const recentFromApi = statsData?.recentApplications ?? [];
  const recentList =
    recentFromApi.length > 0 ? recentFromApi : recentApplications;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Welcome back,{" "}
                {user?.profile?.firstName + " " + user?.profile?.lastName ||
                  user?.email}
                !
              </h1>
              <p className="text-gray-600 mt-1">
                Manage your company's job postings and applications
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Jobs</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalJobs}</div>
              <p className="text-xs text-muted-foreground">
                {activeJobs} active postings
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Applications
              </CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalApplications}</div>
              <p className="text-xs text-muted-foreground">
                {pendingApplications} pending review
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeJobs}</div>
              <p className="text-xs text-muted-foreground">
                +{jobs.filter((job) => job.isActive).length} currently live
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Pending Reviews
              </CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats.pendingApplications}
              </div>
              <p className="text-xs text-muted-foreground">
                Applications awaiting review
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Applications */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Recent Applications
                </CardTitle>
                <CardDescription>
                  Latest job applications from candidates
                </CardDescription>
              </CardHeader>
              <CardContent>
                {recentList.length === 0 ? (
                  <div className="text-center py-8">
                    <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">No applications yet</p>
                    <Button asChild>
                      <Link href="/employer/job-post">Post your first job</Link>
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {recentList.slice(0, 5).map((application) => (
                      <div
                        key={application.id}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center space-x-3">
                          {getStatusIcon(application.status)}
                          <div>
                            <h4 className="font-medium text-gray-900">
                              {application.user?.profile?.firstName || "-"}{" "}
                              {application.user?.profile?.lastName || ""}
                            </h4>
                            <p className="text-sm text-gray-600">
                              {application.job.title}
                            </p>
                            <p className="text-xs text-gray-500">
                              Applied{" "}
                              {new Date(
                                application.appliedAt
                              ).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(application.status)}>
                            {application.status}
                          </Badge>
                          <Button size="sm" variant="outline" asChild>
                            <Link
                              href={`/employer/applications/${application.id}`}
                            >
                              Review
                            </Link>
                          </Button>
                        </div>
                      </div>
                    ))}
                    {recentApplications.length > 5 && (
                      <div className="text-center pt-4">
                        <Button variant="outline" asChild>
                          <Link href="/employer/applications">
                            View all applications
                          </Link>
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Active Jobs */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Briefcase className="h-5 w-5 mr-2" />
                  Active Jobs
                </CardTitle>
                <CardDescription>
                  Your currently active job postings
                </CardDescription>
              </CardHeader>
              <CardContent>
                {jobs.filter((job) => job.isActive).length === 0 ? (
                  <div className="text-center py-8">
                    <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">No active jobs</p>
                    <Button asChild>
                      <Link href="/employer/job-post">Post your first job</Link>
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {jobs
                      .filter((job) => job.isActive)
                      .slice(0, 3)
                      .map((job) => (
                        <div
                          key={job.id}
                          className="p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="font-medium text-gray-900 line-clamp-2">
                              {job.title}
                            </h4>
                            <Button variant="ghost" size="sm" asChild>
                              <Link href={`/employer/jobs/${job.id}/edit`}>
                                <Edit className="h-4 w-4" />
                              </Link>
                            </Button>
                          </div>
                          <div className="flex items-center text-xs text-gray-500 mb-3">
                            <MapPin className="h-3 w-3 mr-1" />
                            {job.location}
                            {job.salary && (
                              <>
                                <span className="mx-2">•</span>
                                <DollarSign className="h-3 w-3 mr-1" />$
                                {job.salary.toLocaleString()}
                              </>
                            )}
                          </div>
                          <div className="flex items-center justify-between">
                            <Badge variant="secondary">{job.type}</Badge>
                            <span className="text-sm text-gray-600">
                              {job.applicationsCount} applications
                            </span>
                          </div>
                        </div>
                      ))}
                    <div className="text-center pt-4">
                      <Button variant="outline" asChild>
                        <Link href="/employer/jobs">Manage all jobs</Link>
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
