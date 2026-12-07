import Sidebar from "./Sidebar";
import Seo from "../../components/Seo";

const AdminLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-100">
      <Seo
        title="Admin | Ihsan Ullah Fareed"
        description="Administration area."
        robots="noindex,nofollow"
      />
      <Sidebar />
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
};

export default AdminLayout;
