"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { db, auth } from "@/lib/firebase";
import { collection, getDocs, Timestamp } from "firebase/firestore";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Firestore data type
type ContactForm = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  service?: string;
  message?: string;
  createdAt: Timestamp;
};

export default function AdminDashboard() {
  const router = useRouter();
  const [contacts, setContacts] = useState<ContactForm[]>([]);
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(true);

  // filters
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("all");
  // const [serviceFilter, setServiceFilter] = useState("all");

  // Check auth
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) router.push("/admin-login");
      else setAuthLoading(false);
    });
    return () => unsubscribe();
  }, [router]);

  // Fetch contacts
  useEffect(() => {
    if (authLoading) return;
    const fetchContacts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "contact-form"));
        const data = querySnapshot.docs.map((doc) => {
          const d = doc.data();
          return {
            id: doc.id,
            name: d.name,
            email: d.email,
            phone: d.phone,
            service: d.service,
            message: d.message,
            createdAt: d.createdAt, // Firestore Timestamp
          } as ContactForm;
        });
        // Sort latest first
        const sorted = data.sort(
          (a, b) =>
            b.createdAt.toDate().getTime() - a.createdAt.toDate().getTime()
        );
        setContacts(sorted);
      } catch (err) {
        console.error("Error fetching contacts:", err);
      }
      setLoading(false);
    };
    fetchContacts();
  }, [authLoading]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/admin-login");
  };

  // Date range helper
  const getDateRange = (filter: string) => {
    const now = new Date();
    let start: Date | null = null;
    let end: Date | null = null;

    switch (filter) {
      case "today":
        start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        end = new Date(start);
        end.setDate(end.getDate() + 1);
        break;
      case "yesterday":
        start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
        end = new Date(start);
        end.setDate(end.getDate() + 1);
        break;
      case "last3":
        start = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000);
        end = now;
        break;
      case "last7":
        start = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        end = now;
        break;
      case "month":
        start = new Date(now.getFullYear(), now.getMonth(), 1);
        end = new Date(now.getFullYear(), now.getMonth() + 1, 1);
        break;
      case "year":
        start = new Date(now.getFullYear(), 0, 1);
        end = new Date(now.getFullYear() + 1, 0, 1);
        break;
      default:
        start = null;
        end = null;
    }

    return { start, end };
  };

  // Filtered data
  const filteredContacts = useMemo(() => {
    const { start, end } = getDateRange(dateFilter);

    return contacts.filter((c) => {
      const matchesSearch =
        c.name?.toLowerCase().includes(search.toLowerCase()) ||
        c.email?.toLowerCase().includes(search.toLowerCase()) ||
        c.phone?.toLowerCase().includes(search.toLowerCase()) ||
        c.service?.toLowerCase().includes(search.toLowerCase());

      // const matchesService = serviceFilter === "all" || c.service === serviceFilter;

      const created = c.createdAt?.toDate();
      const matchesDate =
        !start || !end || (created && created >= start && created < end);

      return matchesSearch  && matchesDate;
    });
  }, [contacts, search, dateFilter]);

  if (authLoading) return <p className="p-8">Checking authentication...</p>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        <Button variant="destructive" onClick={handleLogout}>
          Logout
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Total Submissions</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-bold text-blue-600">
            {contacts.length}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Filtered Results</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-bold text-green-600">
            {filteredContacts.length}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Latest Submission</CardTitle>
          </CardHeader>
          <CardContent className="text-md text-gray-700">
            {contacts[0]?.createdAt?.toDate().toLocaleString() || "No data"}
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <Input
          placeholder="Search by name, email, phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-sm"
        />

      

        <select
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          className="w-[220px] rounded-md border border-gray-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="all">All</option>
          <option value="today">Today</option>
          <option value="yesterday">Yesterday</option>
          <option value="last3">Last 3 days</option>
          <option value="last7">Last 7 days</option>
          <option value="month">This Month</option>
          <option value="year">This Year</option>
        </select>
      </div>

      {/* Table */}
      {loading ? (
        <p>Loading...</p>
      ) : filteredContacts.length === 0 ? (
        <p>No submissions found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full bg-white rounded-lg shadow-md overflow-hidden">
            <thead>
              <tr className="bg-blue-600 text-white text-left">
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Service</th>
                <th className="px-4 py-3">Message</th>
                <th className="px-4 py-3">Submitted At</th>
              </tr>
            </thead>
            <tbody>
              {filteredContacts.map((contact) => (
                <tr
                  key={contact.id}
                  className="border-b hover:bg-blue-50 transition"
                >
                  <td className="px-4 py-3">{contact.name}</td>
                  <td className="px-4 py-3">{contact.email}</td>
                  <td className="px-4 py-3">{contact.phone}</td>
                  <td className="px-4 py-3">{contact.service}</td>
                  <td className="px-4 py-3">{contact.message}</td>
                  <td className="px-4 py-3">
                    {contact.createdAt?.toDate().toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
