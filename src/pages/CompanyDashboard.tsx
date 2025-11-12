import { Link, Outlet, useLocation, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

const CompanyDashboard = () => {
  const { role, logout } = useAuth();
  const location = useLocation();
  if (role !== "company") return <Navigate to="/company/login" replace />;

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Company Dashboard</h1>
        <Button variant="outline" onClick={logout}>Logout</Button>
      </div>
      <div className="flex gap-2">
        <Link to="/company/register"><Button variant={isActive("/company/register") ? "default" : "secondary"}>Register</Button></Link>
        <Link to="/company/request"><Button variant={isActive("/company/request") ? "default" : "secondary"}>Request CC</Button></Link>
        <Link to="/company/requests"><Button variant={isActive("/company/requests") ? "default" : "secondary"}>My Requests</Button></Link>
        <Link to="/company/overview"><Button variant={isActive("/company/overview") ? "default" : "secondary"}>Overview</Button></Link>
      </div>
      <div>
        <Outlet />
      </div>
    </div>
  );
};

export default CompanyDashboard;


