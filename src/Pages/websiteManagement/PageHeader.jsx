import ArticleIcon from "@mui/icons-material/Article";
import { useNavigate, useLocation } from "react-router-dom";

const PageHeader = ({ title = "Page Setting" }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const pages = [
    { label: "Homepage", path: "/homepage" },
    { label: "About Us", path: "/about-us" },
    { label: "Our Services", path: "/services" },
    { label: "Pricing", path: "/pricing" },
    { label: "Contact Us", path: "/contact-us" },
    { label: "Privacy Policy", path: "/privacy" },
    { label: "Terms & Conditions", path: "/terms" },
    { label: "Disclaimer", path: "/disclaimer" },
    { label: "Dynamic City Page", path: "/dynamic" },
    { label: "Franchise Page", path: "/franchise" },
    { label: "Career Page", path: "/career" }
  ];

  return (
    <div className="mb-6 font-font">
      <h1 className="text-[20px] font-semibold text-[#1E2022] flex items-center gap-1">
        <ArticleIcon fontSize="small" />
        {title}
      </h1>

      <div className="mt-2 flex flex-wrap gap-4 text-[14px] text-[#334257]">
        {pages.map((page) => {
          const isActive = location.pathname === page.path;

          return (
            <span
              key={page.path}
              onClick={() => navigate(page.path)}
              className={`cursor-pointer transition-colors duration-200 ${
                isActive
                  ? "text-[#005555] font-semibold"
                  : "text-[#334257] hover:text-[#005555]"
              }`}
            >
              {page.label}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export default PageHeader;
