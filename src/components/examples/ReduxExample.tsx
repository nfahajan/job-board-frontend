"use client";

import {
  useAppDispatch,
  useAppSelector,
  useAuth,
  useJob,
  useUI,
} from "@/redux/hooks";
import { setUser, clearAuth } from "@/redux/features/authSlice";
import { setJobs, setFilters } from "@/redux/features/jobSlice";
import { addNotification } from "@/redux/features/uiSlice";
import { useLoginMutation } from "@/redux/api/authApi";
import { useGetJobsQuery } from "@/redux/api/jobApi";

export default function ReduxExample() {
  const dispatch = useAppDispatch();

  // Using custom hooks
  const auth = useAuth();
  const job = useJob();
  const ui = useUI();

  // Using RTK Query hooks
  const {
    data: jobs,
    isLoading,
    error,
  } = useGetJobsQuery({
    page: 1,
    limit: 10,
  });

  const [login, { isLoading: loginLoading }] = useLoginMutation();

  const handleLogin = async () => {
    try {
      const result = await login({
        email: "test@example.com",
        password: "password123",
      }).unwrap();

      dispatch(setUser(result.user));
      dispatch(
        addNotification({
          type: "success",
          message: "Successfully logged in!",
        })
      );
    } catch (error) {
      dispatch(
        addNotification({
          type: "error",
          message: "Login failed!",
        })
      );
    }
  };

  const handleLogout = () => {
    dispatch(clearAuth());
    dispatch(
      addNotification({
        type: "info",
        message: "Logged out successfully",
      })
    );
  };

  const handleJobSearch = () => {
    dispatch(
      setFilters({
        search: "developer",
        location: "New York",
        type: "fullTime",
      })
    );
  };

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold">Redux Example</h2>

      {/* Auth State */}
      <div className="border p-4 rounded">
        <h3 className="text-lg font-semibold">Auth State</h3>
        <p>Authenticated: {auth.isAuthenticated ? "Yes" : "No"}</p>
        <p>Loading: {auth.isLoading ? "Yes" : "No"}</p>
        <p>User: {auth.user?.email || "None"}</p>

        <div className="mt-2 space-x-2">
          <button
            onClick={handleLogin}
            disabled={loginLoading}
            className="btn-primary disabled:opacity-50"
          >
            {loginLoading ? "Logging in..." : "Login"}
          </button>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Job State */}
      <div className="border p-4 rounded">
        <h3 className="text-lg font-semibold">Job State</h3>
        <p>Jobs Count: {job.jobs.length}</p>
        <p>Current Filters: {JSON.stringify(job.filters)}</p>

        <button
          onClick={handleJobSearch}
          className="mt-2 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Set Job Filters
        </button>
      </div>

      {/* UI State */}
      <div className="border p-4 rounded">
        <h3 className="text-lg font-semibold">UI State</h3>
        <p>Theme: {ui.theme} (Light Mode Only)</p>
        <p>Notifications: {ui.notifications.length}</p>
        <p>Global Loading: {ui.loading.global ? "Yes" : "No"}</p>
        <p>Sidebar Open: {ui.sidebarOpen ? "Yes" : "No"}</p>
      </div>

      {/* RTK Query Data */}
      <div className="border p-4 rounded">
        <h3 className="text-lg font-semibold">RTK Query Data</h3>
        <p>Loading: {isLoading ? "Yes" : "No"}</p>
        <p>Error: {error ? "Yes" : "No"}</p>
        <p>Jobs from API: {jobs?.data?.length || 0}</p>
      </div>

      {/* Notifications */}
      {ui.notifications.length > 0 && (
        <div className="border p-4 rounded">
          <h3 className="text-lg font-semibold">Notifications</h3>
          {ui.notifications.map((notification) => (
            <div key={notification.id} className="mt-2 p-2 bg-gray-100 rounded">
              <span className="font-medium">{notification.type}:</span>{" "}
              {notification.message}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
