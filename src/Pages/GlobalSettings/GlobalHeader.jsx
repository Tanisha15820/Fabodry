import ArticleIcon from "@mui/icons-material/Article";
import { useNavigate, useLocation } from "react-router-dom";

const GlobalHeader = ({ title = "Global Setting" }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const pages = [
    { label: "Header Options", path: "/header-options" },
    { label: "Footer Options", path: "/footer-options" },
    { label: "Extras", path: "/extras" },
  ];

  return (
    <div className="mb-6">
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

export default GlobalHeader;
