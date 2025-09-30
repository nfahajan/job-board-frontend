"use client";

import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Home, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function UnauthorizedPage() {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Redirect to appropriate dashboard if user is authenticated
    if (isAuthenticated && user?.role) {
      const timer = setTimeout(() => {
        if (user.role === "jobSeeker") {
          router.push("/jobseeker/dashboard");
        } else if (user.role === "employer") {
          router.push("/employer/dashboard");
        } else {
          router.push("/");
        }
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, user, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-100 p-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader className="space-y-1">
          <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <Shield className="h-8 w-8 text-red-600" />
          </div>
          <CardTitle className="text-2xl font-bold text-red-900">
            Access Denied
          </CardTitle>
          <CardDescription className="text-red-700">
            You don't have permission to access this page
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-600">
            {isAuthenticated && user?.role
              ? `You are logged in as a ${user.role}. You will be redirected to your dashboard shortly.`
              : "Please log in with the appropriate account type to access this page."}
          </p>

          <div className="flex flex-col space-y-2">
            {isAuthenticated && user?.role ? (
              <Button asChild>
                <Link
                  href={
                    user.role === "jobSeeker"
                      ? "/jobseeker/dashboard"
                      : "/employer/dashboard"
                  }
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Go to Dashboard
                </Link>
              </Button>
            ) : (
              <Button asChild>
                <Link href="/auth/login">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Login
                </Link>
              </Button>
            )}

            <Button variant="outline" asChild>
              <Link href="/">
                <Home className="h-4 w-4 mr-2" />
                Go Home
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
