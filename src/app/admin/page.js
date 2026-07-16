"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState("");
  const [enquiries, setEnquiries] = useState([]);
  const [search, setSearch] = useState("");
  const router = useRouter();

  const deleteEnquiry = async (id) => {
  const confirmDelete = confirm(
    "Delete this enquiry?"
  );

  if (!confirmDelete) return;

  await fetch(
    `https://morya-home-decoration-backend.onrender.com/enquiry/${id}`,
    {
      method: "DELETE",
    }
  );

  setEnquiries(
    enquiries.filter((item) => item._id !== id)
  );
};

  useEffect(() => {
  if (localStorage.getItem("admin") !== "true") {
    router.push("/login");
    return;
  }

  fetch("https://morya-home-decoration-backend.onrender.com/enquiries")
    .then((res) => res.json())
    .then((data) =>
      setEnquiries(
        data.sort(
          (a, b) =>
            new Date(b.createdAt) -
            new Date(a.createdAt)
        )
      )
    )
    .catch((err) => console.error(err));
}, [router]);
  const filteredEnquiries = enquiries.filter(
  (item) =>
    item.name?.toLowerCase().includes(search.toLowerCase()) ||
    item.mobile?.includes(search) ||
    item.city?.toLowerCase().includes(search.toLowerCase())
);

  return (
    <main className="min-h-screen p-6 bg-gray-100">

  <div className="flex justify-between items-center mb-6">
    <h1 className="text-4xl font-bold">
      Admin Panel
    </h1>

    <button
      onClick={() => {
        localStorage.removeItem("admin");
        router.push("/login");
      }}
      className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700"
    >
      Logout
    </button>
  </div>

<input
  type="text"
  placeholder="Search by Name, Mobile or City"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="border p-3 rounded-lg w-full mb-6"
/>
<a
  href="https://morya-home-decoration-backend.onrender.com/export-excel"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block mb-6 bg-green-600 text-white px-5 py-3 rounded-lg font-bold"
>
  Download Excel
</a>

      <div className="grid md:grid-cols-3 gap-4 mb-6">

  <div className="bg-white p-4 rounded-xl shadow">
    <h3 className="text-lg font-bold">
      Total Enquiries
    </h3>
    <p className="text-3xl font-bold">
      {enquiries.length}
    </p>
  </div>

  <div className="bg-white p-4 rounded-xl shadow">
    <h3 className="text-lg font-bold">
      PVC Leads
    </h3>
    <p className="text-3xl font-bold">
      {
        enquiries.filter(
          (e) =>
            e.product?.toLowerCase().includes("pvc")
        ).length
      }
    </p>
  </div>

  <div className="bg-white p-4 rounded-xl shadow">
    <h3 className="text-lg font-bold">
      Cities
    </h3>
    <p className="text-3xl font-bold">
      {
        new Set(
          enquiries.map((e) => e.city)
        ).size
      }
    </p>
  </div>

</div>

      <div className="overflow-x-auto bg-white rounded-xl shadow">
        <table className="w-full">
          <thead className="bg-blue-900 text-white">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Mobile</th>
              <th className="p-3">City</th>
              <th className="p-3">Product</th>
              <th className="p-3">Message</th>
              <th className="p-3">Date</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredEnquiries.map((item, index) => (
              <tr key={index} className="border-b">
                <td className="p-3">{item.name}</td>
                <td className="p-3">
  <a
    href={`https://wa.me/91${item.mobile}`}
    target="_blank"
    rel="noopener noreferrer"
    className="text-green-600 font-semibold"
  >
    {item.mobile}
  </a>
</td>
                <td className="p-3">{item.city}</td>
                <td className="p-3">{item.product}</td>
                <td className="p-3">{item.message}</td>
                <td className="p-3">
  {new Date(item.createdAt).toLocaleString()}
</td>
<td className="p-3">
  <button
    onClick={() => deleteEnquiry(item._id)}
    className="bg-red-600 text-white px-3 py-1 rounded"
  >
    Delete
  </button>
</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}