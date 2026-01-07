import React, { useState } from "react";
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';


const tickets = [
  {
    id: "#100114",
    reports: "Order Report",
  },
  {
    id: "#100115",
    reports: "Store Data & Royalty Report", 
  },
  {
    id: "#100116",
    reports: "Inventory Report",
  },
];

const AnalyticsReporting = () => {
  const [search, setSearch] = useState("");

  const filteredTickets = tickets.filter(
    (t) =>
      t.id.includes(search) ||
      t.reports.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="lg:ml-[264px] bg-gray-100 min-h-screen pt-[70px] px-4 font-poppins">
      <div className="p-6 bg-gray-50 min-h-screen rounded-lg">
        {/* HEADER */}
        <h1 className="text-[24px] font-semibold text-[#1E2022] mb-6">
          Analytics & Reporting
        </h1>

       {/* SEARCH */}
<div className="bg-white p-4 rounded-lg shadow mb-6">
  <div className="flex flex-col lg:flex-row gap-3">
    <input
      type="text"
      className="border rounded px-4 py-2 text-[14px] w-full text-[#97A4AF] lg:w-1/3"
      placeholder="Search by ID or report name"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
    <button className="bg-secondary text-textPrimary px-6 py-2 rounded text-[14px]">
      Search
    </button>
  </div>
</div>

        {/* TABLE */}
        <div className="overflow-x-auto bg-textPrimary rounded-lg shadow">
          <table className="min-w-[700px] w-full text-sm">
            <thead className="bg-primary text-textPrimary">
              <tr className="text-[14px]">
                <th className="px-4 py-3 text-left">SL</th>
                <th className="px-4 py-3 text-left">
                  Reports Title & Description
                </th>
                <th className="px-4 py-3 text-left">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredTickets.map((ticket, i) => (
                <tr
                  key={ticket.id}
                  className="bg-[#D9D9D98F] border-b last:border-b-0">
                  {/* SL */}
                  <td className="px-4 py-3 text-[#677788]">
                    {i + 1}
                  </td>

                  {/* Report */}
                  <td className="px-4 py-3 text-[#01684B] font-medium">
                    {ticket.reports}
                  </td>

                  {/* Action */}
                <td className="px-4 py-3">
  <button className="flex items-center gap-2 bg-primary text-textPrimary px-4 py-1.5 rounded text-sm hover:bg-[#00545d] transition">
    <FileDownloadOutlinedIcon size={14} />
    Download
  </button>
</td>
                </tr>
              ))}

              {filteredTickets.length === 0 && (
                <tr>
                  <td
                    colSpan="3"
                    className="px-4 py-6 text-center text-gray-500"
                  >
                    No reports found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default AnalyticsReporting;
