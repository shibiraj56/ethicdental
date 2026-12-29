import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  collection,
  getDocs,
  orderBy,
  query,
  Timestamp,
  updateDoc,
  doc,
} from "firebase/firestore";
import { signOut } from "firebase/auth";
import {
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock3,
  LogOut,
  Menu,
  MessageCircle,
  Phone,
  Search,
  UserRound,
  X,
} from "lucide-react";
import { Logo } from "../components/Logo";
import { auth, db, requireFirebase } from "../lib/firebase";
import { useAuth } from "../auth/AuthProvider";

type Status = "new" | "contacted" | "booked" | "completed";
type Enquiry = {
  id: string;
  name: string;
  phone: string;
  email: string;
  treatment: string;
  date: string;
  message: string;
  consent: boolean;
  status: Status;
  notes: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
};
const statuses: Status[] = ["new", "contacted", "booked", "completed"];
const statusLabel: Record<Status, string> = {
  new: "New",
  contacted: "Contacted",
  booked: "Booked",
  completed: "Completed",
};

export function AdminDashboard() {
  const { user } = useAuth();
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [selected, setSelected] = useState<Enquiry | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | Status>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const snapshot = await getDocs(
        query(
          collection(requireFirebase(db, "Firestore"), "enquiries"),
          orderBy("createdAt", "desc"),
        ),
      );
      const rows = snapshot.docs.map((item) => ({
        id: item.id,
        ...(item.data() as Omit<Enquiry, "id">),
      }));
      setEnquiries(rows);
      setSelected((current) =>
        current ? (rows.find((row) => row.id === current.id) ?? null) : null,
      );
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Unable to load enquiries.",
      );
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);
  const filtered = useMemo(
    () =>
      enquiries.filter(
        (item) =>
          (filter === "all" || item.status === filter) &&
          `${item.name} ${item.phone}`
            .toLowerCase()
            .includes(search.toLowerCase()),
      ),
    [enquiries, filter, search],
  );
  const stats = statuses.map((status) => ({
    status,
    count: enquiries.filter((item) => item.status === status).length,
  }));
  const update = async (
    id: string,
    values: Pick<Enquiry, "status" | "notes">,
  ) => {
    try {
      await updateDoc(doc(requireFirebase(db, "Firestore"), "enquiries", id), {
        ...values,
        updatedAt: Timestamp.now(),
      });
      setEnquiries((current) =>
        current.map((item) =>
          item.id === id
            ? { ...item, ...values, updatedAt: Timestamp.now() }
            : item,
        ),
      );
      setSelected((current) =>
        current?.id === id
          ? { ...current, ...values, updatedAt: Timestamp.now() }
          : current,
      );
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Unable to update enquiry.",
      );
    }
  };
  const logout = async () => {
    await signOut(requireFirebase(auth, "Authentication"));
  };
  return (
    <div className="min-h-screen bg-[#f7f0df] text-charcoal">
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-white/10 bg-charcoal p-6 text-white transition-transform lg:translate-x-0 ${mobileNav ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button
            onClick={() => setMobileNav(false)}
            className="rounded-full p-2 text-white/60 lg:hidden"
            aria-label="Close dashboard navigation"
          >
            <X size={19} />
          </button>
        </div>
        <p className="mt-12 text-xs font-bold uppercase tracking-[.22em] text-gold">
          Clinic workspace
        </p>
        <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
          <UserRound size={18} className="mb-3 text-gold" />
          <p className="truncate text-sm font-semibold">{user?.email}</p>
          <p className="mt-1 text-xs text-white/50">Administrator</p>
        </div>
        <button
          onClick={logout}
          className="mt-auto flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white/70 hover:bg-white/10 hover:text-white"
        >
          <LogOut size={17} /> Sign out
        </button>
      </aside>
      {mobileNav && (
        <button
          className="fixed inset-0 z-30 bg-charcoal/50 lg:hidden"
          onClick={() => setMobileNav(false)}
          aria-label="Close navigation overlay"
        />
      )}
      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-charcoal/10 bg-ivory/90 px-5 backdrop-blur sm:px-8">
          <button
            onClick={() => setMobileNav(true)}
            className="rounded-full p-2 lg:hidden"
            aria-label="Open dashboard navigation"
          >
            <Menu />
          </button>
          <div className="hidden lg:block">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#b08b00]">
              Overview
            </p>
            <h1 className="font-display text-3xl">Enquiries</h1>
          </div>
          <button
            onClick={() => void load()}
            className="rounded-full border border-charcoal/10 px-4 py-2 text-sm font-semibold hover:bg-soft-gold"
          >
            Refresh
          </button>
        </header>
        <main className="mx-auto max-w-7xl p-5 sm:p-8">
          <div className="mb-7 lg:hidden">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#b08b00]">
              Overview
            </p>
            <h1 className="font-display text-4xl">Enquiries</h1>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <Stat
              title="Total enquiries"
              count={enquiries.length}
              icon={<UserRound />}
            />
            <Stat title="New" count={stats[0].count} icon={<Clock3 />} />
            <Stat title="Contacted" count={stats[1].count} icon={<Phone />} />
            <Stat
              title="Booked"
              count={stats[2].count}
              icon={<CalendarDays />}
            />
            <Stat
              title="Completed"
              count={stats[3].count}
              icon={<CheckCircle2 />}
            />
          </div>
          <div className="mt-8 grid gap-6 xl:grid-cols-[1.25fr_.75fr]">
            <section className="overflow-hidden rounded-3xl bg-ivory shadow-soft">
              <div className="flex flex-col gap-3 border-b border-charcoal/10 p-5 sm:flex-row">
                <label className="relative flex-1">
                  <Search
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-ink"
                  />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    className="pl-11"
                    placeholder="Search name or phone"
                    aria-label="Search enquiries"
                  />
                </label>
                <select
                  value={filter}
                  onChange={(event) =>
                    setFilter(event.target.value as "all" | Status)
                  }
                  className="sm:w-44"
                  aria-label="Filter by status"
                >
                  <option value="all">All statuses</option>
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {statusLabel[status]}
                    </option>
                  ))}
                </select>
              </div>
              {error && (
                <p
                  role="alert"
                  className="m-5 rounded-xl bg-red-50 p-4 text-sm text-red-700"
                >
                  {error}
                </p>
              )}
              {loading ? (
                <div className="p-8 text-center text-sm text-ink">
                  Loading enquiries…
                </div>
              ) : filtered.length === 0 ? (
                <div className="p-10 text-center text-sm text-ink">
                  No enquiries match this view.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[680px] text-left text-sm">
                    <thead className="bg-[#f7f0df] text-xs uppercase tracking-wider text-ink">
                      <tr>
                        <th className="px-5 py-4">Patient</th>
                        <th className="px-5 py-4">Treatment</th>
                        <th className="px-5 py-4">Preferred date</th>
                        <th className="px-5 py-4">Status</th>
                        <th className="px-5 py-4">Created</th>
                        <th className="px-5 py-4" />
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((item) => (
                        <tr
                          key={item.id}
                          className="cursor-pointer border-t border-charcoal/5 hover:bg-soft-gold/30"
                          onClick={() => setSelected(item)}
                        >
                          <td className="px-5 py-4">
                            <p className="font-semibold">{item.name}</p>
                            <p className="text-xs text-ink">{item.phone}</p>
                          </td>
                          <td className="px-5 py-4">{item.treatment}</td>
                          <td className="px-5 py-4">{item.date || "—"}</td>
                          <td className="px-5 py-4">
                            <StatusBadge status={item.status} />
                          </td>
                          <td className="px-5 py-4 text-xs text-ink">
                            {formatDate(item.createdAt)}
                          </td>
                          <td className="px-5 py-4">
                            <ChevronRight size={17} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
            <DetailPanel enquiry={selected} onUpdate={update} />
          </div>
        </main>
      </div>
    </div>
  );
}
function Stat({
  title,
  count,
  icon,
}: {
  title: string;
  count: number;
  icon: ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-ivory p-5 shadow-[0_8px_30px_rgba(17,17,17,.04)]">
      <div className="mb-4 flex items-center justify-between text-[#b08b00]">
        <span className="text-sm font-semibold text-ink">{title}</span>
        {icon}
      </div>
      <p className="font-display text-4xl">{count}</p>
    </div>
  );
}
function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${status === "new" ? "bg-soft-gold text-charcoal" : status === "contacted" ? "bg-stone-200 text-stone-700" : status === "booked" ? "bg-charcoal text-white" : "bg-[#dce8d5] text-[#31512c]"}`}
    >
      {statusLabel[status]}
    </span>
  );
}
function DetailPanel({
  enquiry,
  onUpdate,
}: {
  enquiry: Enquiry | null;
  onUpdate: (
    id: string,
    values: Pick<Enquiry, "status" | "notes">,
  ) => Promise<void>;
}) {
  const [status, setStatus] = useState<Status>(enquiry?.status ?? "new");
  const [notes, setNotes] = useState(enquiry?.notes ?? "");
  useEffect(() => {
    setStatus(enquiry?.status ?? "new");
    setNotes(enquiry?.notes ?? "");
  }, [enquiry]);
  if (!enquiry)
    return (
      <aside className="rounded-3xl bg-ivory p-8 text-center text-sm text-ink shadow-soft">
        <UserRound className="mx-auto mb-4 text-[#b08b00]" />
        <p>Select an enquiry to view its details.</p>
      </aside>
    );
  const phoneDigits = enquiry.phone.replace(/\D/g, "");
  return (
    <aside className="rounded-3xl bg-ivory p-6 shadow-soft sm:p-8">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#b08b00]">
            Enquiry detail
          </p>
          <h2 className="mt-2 font-display text-4xl">{enquiry.name}</h2>
        </div>
        <StatusBadge status={enquiry.status} />
      </div>
      <div className="mt-7 grid gap-4 text-sm">
        <Detail label="Phone" value={enquiry.phone} />
        <Detail label="Email" value={enquiry.email} />
        <Detail label="Treatment" value={enquiry.treatment} />
        <Detail
          label="Preferred date"
          value={enquiry.date || "Not specified"}
        />
        <Detail label="Message" value={enquiry.message || "No message"} />
      </div>
      <div className="mt-6 flex gap-2">
        <a
          href={`tel:${enquiry.phone}`}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-charcoal py-3 text-sm font-bold text-white"
        >
          <Phone size={16} /> Call
        </a>
        <a
          href={`https://wa.me/${phoneDigits}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gold py-3 text-sm font-bold text-charcoal"
        >
          <MessageCircle size={16} /> WhatsApp
        </a>
      </div>
      <div className="mt-7 border-t border-charcoal/10 pt-6">
        <label className="grid gap-2 text-sm font-semibold">
          Status
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value as Status)}
          >
            {statuses.map((item) => (
              <option key={item} value={item}>
                {statusLabel[item]}
              </option>
            ))}
          </select>
        </label>
        <label className="mt-4 grid gap-2 text-sm font-semibold">
          Internal notes
          <textarea
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            rows={4}
            placeholder="Add a note for the clinic team"
          />
        </label>
        <button
          onClick={() => void onUpdate(enquiry.id, { status, notes })}
          className="mt-4 w-full rounded-full bg-charcoal py-3 text-sm font-bold text-white hover:bg-gold hover:text-charcoal"
        >
          Save changes
        </button>
      </div>
    </aside>
  );
}
function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wider text-ink">
        {label}
      </p>
      <p className="mt-1 break-words font-semibold">{value}</p>
    </div>
  );
}
function formatDate(value: Timestamp | null) {
  return value
    ? value.toDate().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "Pending";
}
