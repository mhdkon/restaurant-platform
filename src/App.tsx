import { useMemo, useState, useEffect, useCallback, createContext, useContext } from "react";

import {
  Bell,
  CalendarDays,
  ChevronDown,
  LayoutDashboard,
  Settings,
  Users,
  Utensils,
  Armchair,
  Euro,
  TrendingUp,
  CheckCircle2,
  MoreHorizontal,
  Search,
  Plus,
  X,
  Pencil,
  Trash2,
  Check,
  UserRound,
  Phone,
  Mail,
  UsersRound,
  FileText,
  ChevronLeft,
  ChevronRight,
  Clock3,
  LogOut,
  Building2,
  User,
  Lock,
} from "lucide-react";

import type {
  Reservation,
  ReservationStatus,
  Table,
  Customer,
  MenuItem,
  Company,
} from "./types";

// ============================================================
// TIPOS ADICIONALES
// ============================================================

type Page =
  | "dashboard"
  | "reservations"
  | "tables"
  | "customers"
  | "menu"
  | "settings";

type SortField = "customer" | "time" | "status" | "guests";
type SortOrder = "asc" | "desc";

type ToastType = "success" | "error" | "info";

interface Toast {
  id: number;
  type: ToastType;
  message: string;
}

// ============================================================
// DATOS POR DEFECTO (para cada empresa)
// ============================================================

const DEFAULT_RESERVATIONS: Reservation[] = [
  {
    id: 1,
    customer: "Carlos García",
    time: "20:00",
    date: "2026-08-26",
    guests: 2,
    table: "Mesa 4",
    status: "confirmed",
    phone: "+34 612 345 678",
    email: "carlos@email.com",
    notes: "",
  },
  {
    id: 2,
    customer: "María López",
    time: "20:30",
    date: "2026-08-26",
    guests: 4,
    table: "Mesa 7",
    status: "confirmed",
    phone: "+34 623 456 789",
    email: "maria@email.com",
    notes: "Celebración de cumpleaños",
  },
  {
    id: 3,
    customer: "Javier Martín",
    time: "21:00",
    date: "2026-08-26",
    guests: 6,
    table: "Mesa 10",
    status: "pending",
    phone: "+34 634 567 890",
    email: "javier@email.com",
    notes: "",
  },
  {
    id: 4,
    customer: "Laura Sánchez",
    time: "21:30",
    date: "2026-08-26",
    guests: 2,
    table: "Mesa 2",
    status: "confirmed",
    phone: "+34 645 678 901",
    email: "laura@email.com",
    notes: "Preferencia por terraza",
  },
  {
    id: 5,
    customer: "Ana Rodríguez",
    time: "22:00",
    date: "2026-08-26",
    guests: 3,
    table: "Mesa 5",
    status: "completed",
    phone: "+34 656 789 012",
    email: "ana@email.com",
    notes: "",
  },
  {
    id: 6,
    customer: "Pedro Jiménez",
    time: "20:15",
    date: "2026-08-27",
    guests: 4,
    table: "Mesa 3",
    status: "pending",
    phone: "+34 667 890 123",
    email: "pedro@email.com",
    notes: "Alergia al marisco",
  },
  {
    id: 7,
    customer: "Sofía Martínez",
    time: "21:45",
    date: "2026-08-27",
    guests: 2,
    table: "Mesa 8",
    status: "confirmed",
    phone: "+34 678 901 234",
    email: "sofia@email.com",
    notes: "",
  },
];

const DEFAULT_TABLES: Table[] = [
  { id: 1, name: "Mesa 1", capacity: 2, status: "available" },
  { id: 2, name: "Mesa 2", capacity: 2, status: "reserved" },
  { id: 3, name: "Mesa 3", capacity: 4, status: "occupied" },
  { id: 4, name: "Mesa 4", capacity: 2, status: "reserved" },
  { id: 5, name: "Mesa 5", capacity: 4, status: "available" },
  { id: 6, name: "Mesa 6", capacity: 6, status: "available" },
  { id: 7, name: "Mesa 7", capacity: 4, status: "reserved" },
  { id: 8, name: "Mesa 8", capacity: 2, status: "occupied" },
  { id: 9, name: "Mesa 9", capacity: 4, status: "available" },
  { id: 10, name: "Mesa 10", capacity: 6, status: "reserved" },
];

const DEFAULT_CUSTOMERS: Customer[] = [
  {
    id: 1,
    name: "Carlos García",
    phone: "+34 612 345 678",
    email: "carlos@email.com",
    visits: 8,
    lastVisit: "20 Ago 2026",
  },
  {
    id: 2,
    name: "María López",
    phone: "+34 623 456 789",
    email: "maria@email.com",
    visits: 5,
    lastVisit: "18 Ago 2026",
  },
  {
    id: 3,
    name: "Javier Martín",
    phone: "+34 634 567 890",
    email: "javier@email.com",
    visits: 3,
    lastVisit: "12 Ago 2026",
  },
  {
    id: 4,
    name: "Laura Sánchez",
    phone: "+34 645 678 901",
    email: "laura@email.com",
    visits: 11,
    lastVisit: "10 Ago 2026",
  },
  {
    id: 5,
    name: "Pedro Jiménez",
    phone: "+34 667 890 123",
    email: "pedro@email.com",
    visits: 2,
    lastVisit: "25 Ago 2026",
  },
];

const DEFAULT_MENU: MenuItem[] = [
  {
    id: 1,
    name: "Pulpo a la brasa",
    description: "Pulpo, patata y aceite de pimentón",
    price: 18.5,
    category: "Entrantes",
    available: true,
  },
  {
    id: 2,
    name: "Croquetas de jamón",
    description: "Croquetas caseras de jamón ibérico",
    price: 12,
    category: "Entrantes",
    available: true,
  },
  {
    id: 3,
    name: "Solomillo de ternera",
    description: "Solomillo, patatas y salsa de vino",
    price: 26,
    category: "Principales",
    available: true,
  },
  {
    id: 4,
    name: "Lubina al horno",
    description: "Lubina fresca con verduras",
    price: 24,
    category: "Principales",
    available: false,
  },
  {
    id: 5,
    name: "Tarta de queso",
    description: "Tarta de queso cremosa de la casa",
    price: 7,
    category: "Postres",
    available: true,
  },
];

const DEFAULT_CONFIG = {
  restaurantName: "La Casa",
  email: "hola@lacasarestaurante.com",
  phone: "+34 910 123 456",
  city: "Madrid",
  address: "Calle Mayor 1, 28013 Madrid",
  openingTime: "13:00",
  closingTime: "23:30",
  closedDays: "Lunes",
  totalCapacity: 50,
};

// ============================================================
// EMPRESAS Y USUARIOS (simulados)
// ============================================================

const COMPANIES: Company[] = [
  { id: "comp1", name: "La Casa", slug: "lacasa" },
  { id: "comp2", name: "El Asador", slug: "elasador" },
  { id: "comp3", name: "Marisquería del Mar", slug: "marisqueria" },
];

// Usuarios válidos: { email, password, companyId }
const VALID_USERS = [
  { email: "admin@lacasa.com", password: "1234", companyId: "comp1" },
  { email: "admin@elasador.com", password: "1234", companyId: "comp2" },
  { email: "admin@marisqueria.com", password: "1234", companyId: "comp3" },
];

// ============================================================
// CONTEXTO DE AUTENTICACIÓN
// ============================================================

interface AuthContextType {
  user: { email: string; companyId: string } | null;
  company: Company | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<{ email: string; companyId: string } | null>(() => {
    const stored = localStorage.getItem("restaupro_user");
    return stored ? JSON.parse(stored) : null;
  });

  const company = user ? COMPANIES.find((c) => c.id === user.companyId) || null : null;

  const login = (email: string, password: string): boolean => {
    const found = VALID_USERS.find(
      (u) => u.email === email && u.password === password
    );
    if (found) {
      const userData = { email: found.email, companyId: found.companyId };
      setUser(userData);
      localStorage.setItem("restaupro_user", JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("restaupro_user");
    // Opcional: limpiar datos de la empresa al cerrar sesión
    // pero los mantenemos para que al volver a entrar estén
  };

  return (
    <AuthContext.Provider value={{ user, company, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// ============================================================
// HOOK PARA DATOS POR EMPRESA (multi-tenant)
// ============================================================

function useCompanyData<T>(key: string, defaultValue: T) {
  const { company } = useAuth();
  const storageKey = company ? `restaupro_${company.id}_${key}` : `restaupro_${key}`;

  const [data, setData] = useState<T>(() => {
    const stored = localStorage.getItem(storageKey);
    return stored ? JSON.parse(stored) : defaultValue;
  });

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(data));
  }, [data, storageKey]);

  return [data, setData] as const;
}

// ============================================================
// UTILITY FUNCTIONS
// ============================================================

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const generateId = () => Date.now() + Math.random() * 1000;

// ============================================================
// APP PRINCIPAL
// ============================================================

function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}

function MainApp() {
  const { user, company, logout } = useAuth();

  // Si no hay usuario, mostrar login
  if (!user || !company) {
    return <LoginPage />;
  }

  // Estado global de la empresa
  const [currentPage, setCurrentPage] = useState<Page>("dashboard");
  const [reservations, setReservations] = useCompanyData<Reservation[]>("reservations", DEFAULT_RESERVATIONS);
  const [tables, setTables] = useCompanyData<Table[]>("tables", DEFAULT_TABLES);
  const [customers, setCustomers] = useCompanyData<Customer[]>("customers", DEFAULT_CUSTOMERS);
  const [menu, setMenu] = useCompanyData<MenuItem[]>("menu", DEFAULT_MENU);
  const [config, setConfig] = useCompanyData<typeof DEFAULT_CONFIG>("config", DEFAULT_CONFIG);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // ---------- Sistema de notificaciones ----------
  const addToast = useCallback((type: ToastType, message: string) => {
    const id = generateId();
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // ---------- Renderizado de página ----------
  const renderPage = () => {
    switch (currentPage) {
      case "reservations":
        return (
          <ReservationsPage
            reservations={reservations}
            setReservations={setReservations}
            tables={tables}
            addToast={addToast}
          />
        );
      case "tables":
        return (
          <TablesPage
            tables={tables}
            setTables={setTables}
            addToast={addToast}
          />
        );
      case "customers":
        return (
          <CustomersPage
            customers={customers}
            setCustomers={setCustomers}
            addToast={addToast}
          />
        );
      case "menu":
        return (
          <MenuPage
            menu={menu}
            setMenu={setMenu}
            addToast={addToast}
          />
        );
      case "settings":
        return (
          <SettingsPage
            config={config}
            setConfig={setConfig}
            addToast={addToast}
          />
        );
      default:
        return (
          <DashboardPage
            reservations={reservations}
            tables={tables}
            onNavigate={setCurrentPage}
            addToast={addToast}
          />
        );
    }
  };

  return (
    <div className="app">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} company={company} />
      <main className="main">
        <Header company={company} onLogout={logout} />
        <div className="content">{renderPage()}</div>
      </main>
      {/* Toast container */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast toast-${toast.type}`}>
            <div className="toast-icon">
              {toast.type === "success" && <CheckCircle2 size={18} />}
              {toast.type === "error" && <CircleX size={18} />}
              {toast.type === "info" && <Info size={18} />}
            </div>
            <span>{toast.message}</span>
            <button onClick={() => removeToast(toast.id)}>
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// LOGIN PAGE
// ============================================================

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const success = login(email, password);
    if (!success) {
      setError("Credenciales inválidas. Prueba con admin@lacasa.com / 1234");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">
          <div className="login-brand-icon">
            <Utensils size={28} />
          </div>
          <h1>RestauPro</h1>
          <span>Restaurant OS</span>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="login-form-group">
            <label>Email</label>
            <div className="login-input-with-icon">
              <User size={18} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@lacasa.com"
                required
              />
            </div>
          </div>
          <div className="login-form-group">
            <label>Contraseña</label>
            <div className="login-input-with-icon">
              <Lock size={18} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••"
                required
              />
            </div>
          </div>
          {error && <div className="login-error">{error}</div>}
          <button type="submit" className="login-button">
            Iniciar sesión
          </button>
        </form>
        <div className="login-hint">
          <p>Usuarios de prueba:</p>
          <ul>
            <li><strong>admin@lacasa.com</strong> / 1234</li>
            <li><strong>admin@elasador.com</strong> / 1234</li>
            <li><strong>admin@marisqueria.com</strong> / 1234</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// SIDEBAR
// ============================================================

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  company: Company;
}

function Sidebar({ currentPage, onNavigate, company }: SidebarProps) {
  const menu = [
    { id: "dashboard" as Page, label: "Dashboard", icon: LayoutDashboard },
    { id: "reservations" as Page, label: "Reservas", icon: CalendarDays },
    { id: "tables" as Page, label: "Mesas", icon: Armchair },
    { id: "customers" as Page, label: "Clientes", icon: Users },
    { id: "menu" as Page, label: "Carta", icon: Utensils },
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <Utensils size={22} />
        </div>
        <div>
          <h1>RestauPro</h1>
          <span>Restaurant OS</span>
        </div>
      </div>

      <nav className="navigation">
        <div className="nav-section-title">GESTIÓN</div>
        {menu.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`nav-item ${currentPage === item.id ? "active" : ""}`}
              onClick={() => onNavigate(item.id)}
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </button>
          );
        })}
        <div className="nav-section-title second">CONFIGURACIÓN</div>
        <button
          className={`nav-item ${currentPage === "settings" ? "active" : ""}`}
          onClick={() => onNavigate("settings")}
        >
          <Settings size={19} />
          <span>Configuración</span>
        </button>
      </nav>

      <div className="sidebar-bottom">
        <div className="restaurant-mini">
          <div className="restaurant-avatar">{company.name.slice(0, 2).toUpperCase()}</div>
          <div>
            <strong>{company.name}</strong>
            <span>{company.slug}</span>
          </div>
          <ChevronDown size={16} />
        </div>
      </div>
    </aside>
  );
}

// ============================================================
// HEADER (con logout y nombre de empresa)
// ============================================================

interface HeaderProps {
  company: Company;
  onLogout: () => void;
}

function Header({ company, onLogout }: HeaderProps) {
  const [showLogout, setShowLogout] = useState(false);

  return (
    <header className="header">
      <div>
        <span className="breadcrumb">Restaurante /</span>
        <strong> {company.name}</strong>
      </div>
      <div className="header-actions">
        <button className="icon-button">
          <Bell size={19} />
          <span className="notification-dot" />
        </button>
        <div className="user-profile" onClick={() => setShowLogout(!showLogout)}>
          <div className="user-avatar">AD</div>
          <div className="user-info">
            <strong>Administrador</strong>
            <span>{company.name}</span>
          </div>
          <ChevronDown size={16} />
        </div>
        {showLogout && (
          <div className="logout-dropdown">
            <button onClick={onLogout}>
              <LogOut size={16} /> Cerrar sesión
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

// ============================================================
// DASHBOARD (sin cambios, pero con addToast)
// ============================================================

interface DashboardPageProps {
  reservations: Reservation[];
  tables: Table[];
  onNavigate: (page: Page) => void;
  addToast: (type: ToastType, message: string) => void;
}

function DashboardPage({
  reservations,
  tables,
  onNavigate,
  addToast,
}: DashboardPageProps) {
  const today = new Date().toISOString().split("T")[0];
  const todayReservations = reservations.filter((r) => r.date === today);
  const totalGuests = todayReservations.reduce((acc, r) => acc + r.guests, 0);
  const occupied = tables.filter((t) => t.status === "occupied").length;
  const available = tables.filter((t) => t.status === "available").length;
  const reserved = tables.filter((t) => t.status === "reserved").length;

  const estimatedIncome = totalGuests * 25;

  const hours = Array.from({ length: 8 }, (_, i) => 19 + i * 0.5);
  const occupancyByHour = hours.map((h) => {
    const count = todayReservations.filter((r) => {
      const [rh, rm] = r.time.split(":").map(Number);
      const rHour = rh + rm / 60;
      return rHour >= h && rHour < h + 0.5;
    }).length;
    return { hour: h, count };
  });

  return (
    <>
      <div className="page-heading">
        <div>
          <h2>Buenos días, Administrador 👋</h2>
          <p>Aquí tienes un resumen de lo que está pasando hoy.</p>
        </div>
        <button className="primary-button" onClick={() => onNavigate("reservations")}>
          <Plus size={18} /> Nueva reserva
        </button>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Reservas hoy"
          value={todayReservations.length}
          description="+12% vs. ayer"
          icon={<CalendarDays size={21} />}
          color="#3b82f6"
        />
        <StatCard
          title="Comensales"
          value={totalGuests}
          description="+8% vs. ayer"
          icon={<Users size={21} />}
          color="#8b5cf6"
        />
        <StatCard
          title="Ocupación"
          value={`${Math.round((occupied / tables.length) * 100)}%`}
          description={`${occupied} mesas ocupadas`}
          icon={<TrendingUp size={21} />}
          color="#f59e0b"
        />
        <StatCard
          title="Ingresos estimados"
          value={`€${estimatedIncome}`}
          description="+15% vs. ayer"
          icon={<Euro size={21} />}
          color="#10b981"
        />
      </div>

      <div className="dashboard-grid">
        <section className="card reservations-card">
          <div className="card-header">
            <div>
              <h3>Próximas reservas</h3>
              <p>Reservas programadas para hoy</p>
            </div>
            <button className="text-button" onClick={() => onNavigate("reservations")}>
              Ver todas
            </button>
          </div>
          <div className="reservation-list">
            {todayReservations.slice(0, 5).map((r) => (
              <ReservationRow key={r.id} reservation={r} />
            ))}
          </div>
        </section>

        <section className="card occupancy-card">
          <div className="card-header">
            <div>
              <h3>Estado de las mesas</h3>
              <p>Situación actual</p>
            </div>
          </div>
          <div className="occupancy-circle">
            <div>
              <strong>{Math.round((occupied / tables.length) * 100)}%</strong>
              <span>ocupación</span>
            </div>
          </div>
          <div className="table-status">
            <StatusItem label="Ocupadas" value={occupied} type="occupied" />
            <StatusItem label="Reservadas" value={reserved} type="reserved" />
            <StatusItem label="Disponibles" value={available} type="available" />
          </div>
        </section>
      </div>

      <div className="bottom-grid">
        <section className="card">
          <div className="card-header">
            <div>
              <h3>Ocupación por horas</h3>
              <p>Distribución de reservas hoy</p>
            </div>
          </div>
          <div className="hour-chart">
            {occupancyByHour.map((item) => (
              <div key={item.hour} className="hour-bar-wrapper">
                <div className="hour-bar" style={{ height: `${item.count * 30 + 10}px` }}>
                  <span>{item.count}</span>
                </div>
                <span className="hour-label">{`${String(Math.floor(item.hour)).padStart(2, "0")}:${item.hour % 1 === 0 ? "00" : "30"}`}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="card quick-card">
          <div className="card-header">
            <div>
              <h3>Acciones rápidas</h3>
              <p>Accede rápidamente a las funciones principales</p>
            </div>
          </div>
          <div className="quick-actions">
            <button onClick={() => onNavigate("reservations")}>
              <CalendarDays size={20} />
              <span>Nueva reserva</span>
            </button>
            <button onClick={() => onNavigate("customers")}>
              <Users size={20} />
              <span>Clientes</span>
            </button>
            <button onClick={() => onNavigate("menu")}>
              <Utensils size={20} />
              <span>Editar carta</span>
            </button>
            <button onClick={() => onNavigate("tables")}>
              <Armchair size={20} />
              <span>Gestionar mesas</span>
            </button>
          </div>
        </section>
      </div>
    </>
  );
}

// ============================================================
// RESERVATIONS PAGE (con addToast)
// ============================================================

interface ReservationsPageProps {
  reservations: Reservation[];
  setReservations: React.Dispatch<React.SetStateAction<Reservation[]>>;
  tables: Table[];
  addToast: (type: ToastType, message: string) => void;
}

function ReservationsPage({
  reservations,
  setReservations,
  tables,
  addToast,
}: ReservationsPageProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | ReservationStatus>("all");
  const [dateFilter, setDateFilter] = useState("2026-08-26");
  const [sortField, setSortField] = useState<SortField>("time");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [showModal, setShowModal] = useState(false);
  const [editingReservation, setEditingReservation] = useState<Reservation | null>(null);

  const filtered = useMemo(() => {
    let result = reservations.filter((r) => {
      const matchSearch =
        r.customer.toLowerCase().includes(search.toLowerCase()) ||
        r.phone.includes(search);
      const matchStatus = statusFilter === "all" || r.status === statusFilter;
      const matchDate = !dateFilter || r.date === dateFilter;
      return matchSearch && matchStatus && matchDate;
    });

    result.sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];
      if (typeof valA === "string") valA = valA.toLowerCase();
      if (typeof valB === "string") valB = valB.toLowerCase();
      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [reservations, search, statusFilter, dateFilter, sortField, sortOrder]);

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  const openNewReservation = () => {
    setEditingReservation(null);
    setShowModal(true);
  };

  const openEditReservation = (r: Reservation) => {
    setEditingReservation(r);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingReservation(null);
  };

  const saveReservation = (reservation: Reservation) => {
    setReservations((prev) => {
      const exists = prev.some((r) => r.id === reservation.id);
      if (exists) {
        return prev.map((r) => (r.id === reservation.id ? reservation : r));
      }
      return [...prev, { ...reservation, id: generateId() }];
    });
    addToast("success", `Reserva ${editingReservation ? "actualizada" : "creada"} correctamente`);
    closeModal();
  };

  const updateStatus = (id: number, status: ReservationStatus) => {
    setReservations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
    addToast("info", `Estado actualizado a ${status}`);
  };

  const deleteReservation = (id: number) => {
    if (window.confirm("¿Seguro que quieres eliminar esta reserva?")) {
      setReservations((prev) => prev.filter((r) => r.id !== id));
      addToast("error", "Reserva eliminada");
    }
  };

  return (
    <>
      <div className="page-heading">
        <div>
          <h2>Reservas</h2>
          <p>Gestiona las reservas y disponibilidad del restaurante.</p>
        </div>
        <button className="primary-button" onClick={openNewReservation}>
          <Plus size={18} /> Nueva reserva
        </button>
      </div>

      <div className="reservation-summary">
        <div>
          <strong>{filtered.length}</strong>
          <span>reservas</span>
        </div>
        <div>
          <strong>{filtered.reduce((acc, r) => acc + r.guests, 0)}</strong>
          <span>comensales</span>
        </div>
        <div>
          <strong>{filtered.filter((r) => r.status === "confirmed").length}</strong>
          <span>confirmadas</span>
        </div>
        <div>
          <strong>{filtered.filter((r) => r.status === "pending").length}</strong>
          <span>pendientes</span>
        </div>
      </div>

      <div className="reservation-toolbar">
        <div className="search-box">
          <Search size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar cliente o teléfono..."
          />
        </div>
        <div className="filter-group">
          <div className="date-control">
            <CalendarDays size={16} />
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as "all" | ReservationStatus)
            }
          >
            <option value="all">Todos los estados</option>
            <option value="confirmed">Confirmadas</option>
            <option value="pending">Pendientes</option>
            <option value="completed">Completadas</option>
            <option value="cancelled">Canceladas</option>
          </select>
        </div>
      </div>

      <div className="card reservations-page-card">
        <div className="reservation-page-header">
          <div>
            <h3>Reservas</h3>
            <span>{dateFilter === "2026-08-26" ? "Miércoles, 26 de agosto de 2026" : dateFilter}</span>
          </div>
          <div className="date-navigation">
            <button className="small-icon-button" onClick={() => setDateFilter("2026-08-26")}>
              <ChevronLeft size={16} />
            </button>
            <button className="today-button" onClick={() => setDateFilter("2026-08-26")}>
              Hoy
            </button>
            <button className="small-icon-button">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyReservations onCreate={openNewReservation} />
        ) : (
          <>
            <div className="reservation-table">
              <div className="reservation-table-head">
                <span onClick={() => handleSort("time")} className="sortable">
                  Hora {sortField === "time" && (sortOrder === "asc" ? "↑" : "↓")}
                </span>
                <span onClick={() => handleSort("customer")} className="sortable">
                  Cliente {sortField === "customer" && (sortOrder === "asc" ? "↑" : "↓")}
                </span>
                <span onClick={() => handleSort("guests")} className="sortable">
                  Personas {sortField === "guests" && (sortOrder === "asc" ? "↑" : "↓")}
                </span>
                <span>Mesa</span>
                <span onClick={() => handleSort("status")} className="sortable">
                  Estado {sortField === "status" && (sortOrder === "asc" ? "↑" : "↓")}
                </span>
                <span>Acciones</span>
              </div>
              {paginated.map((r) => (
                <div className="reservation-table-row" key={r.id}>
                  <div className="reservation-hour">
                    <Clock3 size={16} />
                    <strong>{r.time}</strong>
                  </div>
                  <div className="reservation-client">
                    <div className="customer-avatar">{getInitials(r.customer)}</div>
                    <div>
                      <strong>{r.customer}</strong>
                      <span>{r.phone}</span>
                    </div>
                  </div>
                  <div className="reservation-guests">
                    <UsersRound size={15} /> {r.guests}
                  </div>
                  <div className="reservation-table-name">{r.table}</div>
                  <StatusBadge status={r.status} />
                  <div className="reservation-actions">
                    <button className="action-button" title="Editar" onClick={() => openEditReservation(r)}>
                      <Pencil size={15} />
                    </button>
                    {r.status === "pending" && (
                      <button
                        className="action-button success"
                        title="Confirmar"
                        onClick={() => updateStatus(r.id, "confirmed")}
                      >
                        <Check size={15} />
                      </button>
                    )}
                    {r.status === "confirmed" && (
                      <button
                        className="action-button"
                        title="Completar"
                        onClick={() => updateStatus(r.id, "completed")}
                      >
                        <CheckCircle2 size={15} />
                      </button>
                    )}
                    {r.status !== "cancelled" && r.status !== "completed" && (
                      <button
                        className="action-button danger"
                        title="Cancelar"
                        onClick={() => updateStatus(r.id, "cancelled")}
                      >
                        <X size={15} />
                      </button>
                    )}
                    <button
                      className="action-button danger"
                      title="Eliminar"
                      onClick={() => deleteReservation(r.id)}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="pagination">
              <div className="pagination-info">
                Mostrando {paginated.length} de {filtered.length} reservas
              </div>
              <div className="pagination-controls">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                >
                  <ChevronLeft size={16} />
                </button>
                <span>
                  {currentPage} / {totalPages || 1}
                </span>
                <button
                  disabled={currentPage === totalPages || totalPages === 0}
                  onClick={() => setCurrentPage((p) => p + 1)}
                >
                  <ChevronRight size={16} />
                </button>
                <select
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                </select>
              </div>
            </div>
          </>
        )}
      </div>

      {showModal && (
        <ReservationModal
          reservation={editingReservation}
          onClose={closeModal}
          onSave={saveReservation}
          tables={tables}
        />
      )}
    </>
  );
}

// ============================================================
// RESERVATION MODAL
// ============================================================

interface ReservationModalProps {
  reservation: Reservation | null;
  onClose: () => void;
  onSave: (reservation: Reservation) => void;
  tables: Table[];
}

function ReservationModal({
  reservation,
  onClose,
  onSave,
  tables,
}: ReservationModalProps) {
  const isEditing = reservation !== null;
  const [customer, setCustomer] = useState(reservation?.customer ?? "");
  const [phone, setPhone] = useState(reservation?.phone ?? "");
  const [email, setEmail] = useState(reservation?.email ?? "");
  const [date, setDate] = useState(reservation?.date ?? "2026-08-26");
  const [time, setTime] = useState(reservation?.time ?? "20:00");
  const [guests, setGuests] = useState(reservation?.guests ?? 2);
  const [table, setTable] = useState(reservation?.table ?? "Mesa 1");
  const [notes, setNotes] = useState(reservation?.notes ?? "");
  const [status, setStatus] = useState<ReservationStatus>(
    reservation?.status ?? "confirmed"
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!customer.trim()) newErrors.customer = "El nombre es obligatorio";
    if (!phone.trim()) newErrors.phone = "El teléfono es obligatorio";
    if (guests < 1) newErrors.guests = "Debe haber al menos 1 persona";
    const availableTable = tables.find((t) => t.name === table);
    if (availableTable && availableTable.capacity < guests) {
      newErrors.table = "La mesa no tiene capacidad suficiente";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const newReservation: Reservation = {
      id: reservation?.id ?? generateId(),
      customer: customer.trim(),
      phone: phone.trim(),
      email: email.trim(),
      date,
      time,
      guests,
      table,
      notes: notes.trim(),
      status,
    };
    onSave(newReservation);
  };

  return (
    <div className="modal-overlay" onMouseDown={onClose}>
      <div className="reservation-modal" onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>{isEditing ? "Editar reserva" : "Nueva reserva"}</h3>
            <p>{isEditing ? "Modifica los datos de la reserva." : "Añade una nueva reserva."}</p>
          </div>
          <button className="modal-close" onClick={onClose}>
            <X size={19} />
          </button>
        </div>

        <form className="reservation-form" onSubmit={handleSubmit}>
          <div className="form-section-title">
            <UserRound size={16} /> Datos del cliente
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label>Nombre completo *</label>
              <div className="input-with-icon">
                <UserRound size={16} />
                <input
                  value={customer}
                  onChange={(e) => setCustomer(e.target.value)}
                  placeholder="Ej. Carlos García"
                />
              </div>
              {errors.customer && <span className="form-error">{errors.customer}</span>}
            </div>
            <div className="form-group">
              <label>Teléfono *</label>
              <div className="input-with-icon">
                <Phone size={16} />
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+34 612 345 678"
                />
              </div>
              {errors.phone && <span className="form-error">{errors.phone}</span>}
            </div>
            <div className="form-group full-width">
              <label>Email</label>
              <div className="input-with-icon">
                <Mail size={16} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="cliente@email.com"
                />
              </div>
            </div>
          </div>

          <div className="form-section-title">
            <CalendarDays size={16} /> Datos de la reserva
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label>Fecha *</label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Hora *</label>
              <select value={time} onChange={(e) => setTime(e.target.value)}>
                {["19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00", "22:30"].map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Personas *</label>
              <select value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
                {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "persona" : "personas"}
                  </option>
                ))}
              </select>
              {errors.guests && <span className="form-error">{errors.guests}</span>}
            </div>
            <div className="form-group">
              <label>Mesa *</label>
              <select value={table} onChange={(e) => setTable(e.target.value)}>
                {tables
                  .filter((t) => t.capacity >= guests)
                  .map((t) => (
                    <option key={t.id} value={t.name}>
                      {t.name} · {t.capacity} pax
                    </option>
                  ))}
              </select>
              {errors.table && <span className="form-error">{errors.table}</span>}
            </div>
            <div className="form-group">
              <label>Estado</label>
              <select value={status} onChange={(e) => setStatus(e.target.value as ReservationStatus)}>
                <option value="confirmed">Confirmada</option>
                <option value="pending">Pendiente</option>
                <option value="completed">Completada</option>
                <option value="cancelled">Cancelada</option>
              </select>
            </div>
            <div className="form-group full-width">
              <label>Notas</label>
              <div className="input-with-icon textarea-icon">
                <FileText size={16} />
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ej. cumpleaños, terraza..."
                  rows={3}
                />
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="secondary-button" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="primary-button">
              <Check size={17} /> {isEditing ? "Guardar cambios" : "Crear reserva"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================
// TABLES PAGE (con addToast)
// ============================================================

interface TablesPageProps {
  tables: Table[];
  setTables: React.Dispatch<React.SetStateAction<Table[]>>;
  addToast: (type: ToastType, message: string) => void;
}

function TablesPage({ tables, setTables, addToast }: TablesPageProps) {
  const [filter, setFilter] = useState<"all" | Table["status"]>("all");
  const [showModal, setShowModal] = useState(false);
  const [editingTable, setEditingTable] = useState<Table | null>(null);

  const filtered = tables.filter((t) => (filter === "all" ? true : t.status === filter));

  const openNewTable = () => {
    setEditingTable(null);
    setShowModal(true);
  };

  const openEditTable = (t: Table) => {
    setEditingTable(t);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingTable(null);
  };

  const saveTable = (table: Table) => {
    setTables((prev) => {
      const exists = prev.some((t) => t.id === table.id);
      if (exists) {
        return prev.map((t) => (t.id === table.id ? table : t));
      }
      return [...prev, { ...table, id: generateId() }];
    });
    addToast("success", `Mesa ${editingTable ? "actualizada" : "creada"} correctamente`);
    closeModal();
  };

  const deleteTable = (id: number) => {
    if (window.confirm("¿Seguro que quieres eliminar esta mesa?")) {
      setTables((prev) => prev.filter((t) => t.id !== id));
      addToast("error", "Mesa eliminada");
    }
  };

  const cycleStatus = (id: number) => {
    setTables((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const next: Record<Table["status"], Table["status"]> = {
          available: "reserved",
          reserved: "occupied",
          occupied: "available",
        };
        const newStatus = next[t.status];
        addToast("info", `${t.name} → ${newStatus}`);
        return { ...t, status: newStatus };
      })
    );
  };

  return (
    <>
      <div className="page-heading">
        <div>
          <h2>Mesas</h2>
          <p>Gestiona la distribución y disponibilidad del restaurante.</p>
        </div>
        <button className="primary-button" onClick={openNewTable}>
          <Plus size={18} /> Nueva mesa
        </button>
      </div>

      <div className="table-summary">
        <TableSummaryCard
          icon={<Armchair size={19} />}
          value={tables.filter((t) => t.status === "available").length}
          label="Disponibles"
          type="available"
        />
        <TableSummaryCard
          icon={<CalendarDays size={19} />}
          value={tables.filter((t) => t.status === "reserved").length}
          label="Reservadas"
          type="reserved"
        />
        <TableSummaryCard
          icon={<Users size={19} />}
          value={tables.filter((t) => t.status === "occupied").length}
          label="Ocupadas"
          type="occupied"
        />
        <TableSummaryCard
          icon={<LayoutDashboard size={19} />}
          value={tables.length}
          label="Total mesas"
          type="total"
        />
      </div>

      <div className="tables-toolbar">
        <div>
          <h3>Plano del restaurante</h3>
          <span>Haz clic en una mesa para cambiar su estado</span>
        </div>
        <div className="table-filters">
          {(["all", "available", "reserved", "occupied"] as const).map((f) => (
            <button
              key={f}
              className={`table-filter ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f === "all" ? "Todas" : f === "available" ? "Disponibles" : f === "reserved" ? "Reservadas" : "Ocupadas"}
            </button>
          ))}
        </div>
      </div>

      <div className="floor-plan-card">
        <div className="floor-plan">
          <div className="floor-zone entrance">ENTRADA</div>
          <div className="floor-zone bar">BARRA</div>
          <div className="floor-zone kitchen">COCINA</div>

          {filtered.map((t, index) => (
            <RestaurantTable
              key={t.id}
              table={t}
              index={index}
              onEdit={openEditTable}
              onDelete={deleteTable}
              onStatusClick={cycleStatus}
            />
          ))}

          {filtered.length === 0 && (
            <div className="floor-empty">
              <Armchair size={28} />
              <strong>No hay mesas con este filtro</strong>
              <span>Prueba con otro estado.</span>
            </div>
          )}
        </div>

        <div className="floor-legend">
          <div>
            <span className="legend-dot available" /> Disponible
          </div>
          <div>
            <span className="legend-dot reserved" /> Reservada
          </div>
          <div>
            <span className="legend-dot occupied" /> Ocupada
          </div>
        </div>
      </div>

      <div className="card tables-list-card">
        <div className="card-header">
          <div>
            <h3>Listado de mesas</h3>
            <p>Información detallada de cada mesa</p>
          </div>
        </div>
        <div className="tables-list">
          <div className="tables-list-head">
            <span>Mesa</span>
            <span>Capacidad</span>
            <span>Estado</span>
            <span>Acciones</span>
          </div>
          {tables.map((t) => (
            <div className="tables-list-row" key={t.id}>
              <div className="table-name-cell">
                <div className={`mini-table-icon ${t.status}`}>
                  <Armchair size={17} />
                </div>
                <strong>{t.name}</strong>
              </div>
              <div className="capacity-cell">
                <UsersRound size={15} /> {t.capacity} personas
              </div>
              <TableStatusBadge status={t.status} />
              <div className="table-row-actions">
                <button className="action-button" title="Editar" onClick={() => openEditTable(t)}>
                  <Pencil size={15} />
                </button>
                <button className="action-button danger" title="Eliminar" onClick={() => deleteTable(t.id)}>
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showModal && (
        <TableModal table={editingTable} onClose={closeModal} onSave={saveTable} />
      )}
    </>
  );
}

// ============================================================
// RESTAURANT TABLE (plano)
// ============================================================

interface RestaurantTableProps {
  table: Table;
  index: number;
  onEdit: (table: Table) => void;
  onDelete: (id: number) => void;
  onStatusClick: (id: number) => void;
}

function RestaurantTable({
  table,
  index,
  onEdit,
  onDelete,
  onStatusClick,
}: RestaurantTableProps) {
  const positions = [
    { left: "10%", top: "24%" },
    { left: "30%", top: "24%" },
    { left: "50%", top: "24%" },
    { left: "70%", top: "24%" },
    { left: "15%", top: "52%" },
    { left: "35%", top: "52%" },
    { left: "55%", top: "52%" },
    { left: "75%", top: "52%" },
    { left: "28%", top: "78%" },
    { left: "62%", top: "78%" },
  ];

  const pos = positions[index % positions.length];
  const statusLabel = table.status === "available" ? "Disponible" : table.status === "reserved" ? "Reservada" : "Ocupada";

  return (
    <div
      className={`restaurant-table ${table.status}`}
      style={{ left: pos.left, top: pos.top }}
      onClick={() => onStatusClick(table.id)}
      title="Clic para cambiar estado"
    >
      <div className="restaurant-table-number">{table.name.replace("Mesa ", "")}</div>
      <div className="restaurant-table-info">
        <strong>{table.name}</strong>
        <span>
          <UsersRound size={12} /> {table.capacity} personas
        </span>
        <span className={`table-status-text ${table.status}`}>{statusLabel}</span>
      </div>
      <div className="restaurant-table-actions" onClick={(e) => e.stopPropagation()}>
        <button title="Editar" onClick={() => onEdit(table)}>
          <Pencil size={13} />
        </button>
        <button title="Eliminar" className="danger" onClick={() => onDelete(table.id)}>
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  );
}

// ============================================================
// TABLE MODAL
// ============================================================

interface TableModalProps {
  table: Table | null;
  onClose: () => void;
  onSave: (table: Table) => void;
}

function TableModal({ table, onClose, onSave }: TableModalProps) {
  const isEditing = table !== null;
  const [name, setName] = useState(table?.name ?? "");
  const [capacity, setCapacity] = useState(table?.capacity ?? 2);
  const [status, setStatus] = useState<Table["status"]>(table?.status ?? "available");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("Introduce el nombre de la mesa.");
      return;
    }
    const newTable: Table = {
      id: table?.id ?? generateId(),
      name: name.trim(),
      capacity,
      status,
    };
    onSave(newTable);
  };

  return (
    <div className="modal-overlay" onMouseDown={onClose}>
      <div className="table-modal" onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>{isEditing ? "Editar mesa" : "Nueva mesa"}</h3>
            <p>{isEditing ? "Modifica la información de la mesa." : "Añade una nueva mesa."}</p>
          </div>
          <button className="modal-close" onClick={onClose}>
            <X size={19} />
          </button>
        </div>

        <form className="reservation-form" onSubmit={handleSubmit}>
          <div className="form-section-title">
            <Armchair size={16} /> Información de la mesa
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label>Nombre *</label>
              <div className="input-with-icon">
                <Armchair size={16} />
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. Mesa 11"
                />
              </div>
            </div>
            <div className="form-group">
              <label>Capacidad *</label>
              <select value={capacity} onChange={(e) => setCapacity(Number(e.target.value))}>
                {[2, 4, 6, 8, 10, 12].map((n) => (
                  <option key={n} value={n}>
                    {n} personas
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group full-width">
              <label>Estado</label>
              <select value={status} onChange={(e) => setStatus(e.target.value as Table["status"])}>
                <option value="available">Disponible</option>
                <option value="reserved">Reservada</option>
                <option value="occupied">Ocupada</option>
              </select>
            </div>
          </div>

          <div className="table-status-preview">
            <span className={`legend-dot ${status}`} />
            <div>
              <strong>{name || "Nueva mesa"}</strong>
              <span>
                {capacity} personas ·{" "}
                {status === "available" ? "Disponible" : status === "reserved" ? "Reservada" : "Ocupada"}
              </span>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="secondary-button" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="primary-button">
              <Check size={17} /> {isEditing ? "Guardar cambios" : "Crear mesa"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================
// CUSTOMERS PAGE (con addToast)
// ============================================================

interface CustomersPageProps {
  customers: Customer[];
  setCustomers: React.Dispatch<React.SetStateAction<Customer[]>>;
  addToast: (type: ToastType, message: string) => void;
}

function CustomersPage({ customers, setCustomers, addToast }: CustomersPageProps) {
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search)
  );

  const openNew = () => {
    setEditingCustomer(null);
    setShowModal(true);
  };

  const openEdit = (c: Customer) => {
    setEditingCustomer(c);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingCustomer(null);
  };

  const saveCustomer = (customer: Customer) => {
    setCustomers((prev) => {
      const exists = prev.some((c) => c.id === customer.id);
      if (exists) {
        return prev.map((c) => (c.id === customer.id ? customer : c));
      }
      return [...prev, { ...customer, id: generateId() }];
    });
    addToast("success", `Cliente ${editingCustomer ? "actualizado" : "creado"} correctamente`);
    closeModal();
  };

  const deleteCustomer = (id: number) => {
    if (window.confirm("¿Seguro que quieres eliminar este cliente?")) {
      setCustomers((prev) => prev.filter((c) => c.id !== id));
      addToast("error", "Cliente eliminado");
    }
  };

  return (
    <>
      <div className="page-heading">
        <div className="page-title-with-icon">
          <div className="page-icon">
            <Users size={28} />
          </div>
          <div>
            <h2>Clientes</h2>
            <p>Consulta y gestiona los clientes del restaurante.</p>
          </div>
        </div>
        <button className="primary-button" onClick={openNew}>
          <Plus size={18} /> Nuevo cliente
        </button>
      </div>

      <div className="reservation-toolbar">
        <div className="search-box">
          <Search size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar cliente o teléfono..."
          />
        </div>
      </div>

      <div className="card table-card">
        <div className="simple-table">
          <div className="table-row table-head">
            <span>Cliente</span>
            <span>Teléfono</span>
            <span>Email</span>
            <span>Visitas</span>
            <span>Última visita</span>
            <span>Acciones</span>
          </div>
          {filtered.map((c) => (
            <div className="table-row" key={c.id}>
              <strong>{c.name}</strong>
              <span>{c.phone}</span>
              <span>{c.email}</span>
              <span>{c.visits}</span>
              <span>{c.lastVisit}</span>
              <div className="table-row-actions">
                <button className="action-button" onClick={() => openEdit(c)}>
                  <Pencil size={15} />
                </button>
                <button className="action-button danger" onClick={() => deleteCustomer(c.id)}>
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="empty-state small">
              No se encontraron clientes
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <CustomerModal
          customer={editingCustomer}
          onClose={closeModal}
          onSave={saveCustomer}
        />
      )}
    </>
  );
}

// ============================================================
// CUSTOMER MODAL
// ============================================================

interface CustomerModalProps {
  customer: Customer | null;
  onClose: () => void;
  onSave: (customer: Customer) => void;
}

function CustomerModal({ customer, onClose, onSave }: CustomerModalProps) {
  const isEditing = customer !== null;
  const [name, setName] = useState(customer?.name ?? "");
  const [phone, setPhone] = useState(customer?.phone ?? "");
  const [email, setEmail] = useState(customer?.email ?? "");
  const [visits, setVisits] = useState(customer?.visits ?? 0);
  const [lastVisit, setLastVisit] = useState(customer?.lastVisit ?? "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      alert("Nombre y teléfono son obligatorios");
      return;
    }
    const newCustomer: Customer = {
      id: customer?.id ?? generateId(),
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      visits,
      lastVisit: lastVisit || new Date().toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" }),
    };
    onSave(newCustomer);
  };

  return (
    <div className="modal-overlay" onMouseDown={onClose}>
      <div className="table-modal" onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>{isEditing ? "Editar cliente" : "Nuevo cliente"}</h3>
            <p>{isEditing ? "Modifica los datos del cliente." : "Añade un nuevo cliente."}</p>
          </div>
          <button className="modal-close" onClick={onClose}>
            <X size={19} />
          </button>
        </div>

        <form className="reservation-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Nombre *</label>
              <div className="input-with-icon">
                <UserRound size={16} />
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nombre completo"
                />
              </div>
            </div>
            <div className="form-group">
              <label>Teléfono *</label>
              <div className="input-with-icon">
                <Phone size={16} />
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+34 612 345 678"
                />
              </div>
            </div>
            <div className="form-group full-width">
              <label>Email</label>
              <div className="input-with-icon">
                <Mail size={16} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="cliente@email.com"
                />
              </div>
            </div>
            <div className="form-group">
              <label>Visitas</label>
              <input
                type="number"
                min="0"
                value={visits}
                onChange={(e) => setVisits(Number(e.target.value))}
              />
            </div>
            <div className="form-group">
              <label>Última visita</label>
              <input
                type="text"
                value={lastVisit}
                onChange={(e) => setLastVisit(e.target.value)}
                placeholder="Ej. 20 Ago 2026"
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="secondary-button" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="primary-button">
              <Check size={17} /> {isEditing ? "Guardar cambios" : "Crear cliente"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================
// MENU PAGE (con addToast)
// ============================================================

interface MenuPageProps {
  menu: MenuItem[];
  setMenu: React.Dispatch<React.SetStateAction<MenuItem[]>>;
  addToast: (type: ToastType, message: string) => void;
}

function MenuPage({ menu, setMenu, addToast }: MenuPageProps) {
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  const openNew = () => {
    setEditingItem(null);
    setShowModal(true);
  };

  const openEdit = (item: MenuItem) => {
    setEditingItem(item);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingItem(null);
  };

  const saveItem = (item: MenuItem) => {
    setMenu((prev) => {
      const exists = prev.some((i) => i.id === item.id);
      if (exists) {
        return prev.map((i) => (i.id === item.id ? item : i));
      }
      return [...prev, { ...item, id: generateId() }];
    });
    addToast("success", `Plato ${editingItem ? "actualizado" : "creado"} correctamente`);
    closeModal();
  };

  const deleteItem = (id: number) => {
    if (window.confirm("¿Seguro que quieres eliminar este plato?")) {
      setMenu((prev) => prev.filter((i) => i.id !== id));
      addToast("error", "Plato eliminado");
    }
  };

  const toggleAvailability = (id: number) => {
    setMenu((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, available: !i.available } : i
      )
    );
    addToast("info", "Disponibilidad actualizada");
  };

  const categories = Array.from(new Set(menu.map((i) => i.category)));

  return (
    <>
      <div className="page-heading">
        <div className="page-title-with-icon">
          <div className="page-icon">
            <Utensils size={28} />
          </div>
          <div>
            <h2>Carta</h2>
            <p>Gestiona los platos y categorías del restaurante.</p>
          </div>
        </div>
        <button className="primary-button" onClick={openNew}>
          <Plus size={18} /> Nuevo plato
        </button>
      </div>

      <div className="menu-grid">
        {categories.map((cat) => (
          <div key={cat} className="menu-category">
            <h3 className="category-title">{cat}</h3>
            <div className="category-items">
              {menu
                .filter((i) => i.category === cat)
                .map((item) => (
                  <div className="menu-item-card" key={item.id}>
                    <div className="menu-item-top">
                      <span className="menu-item-category">{item.category}</span>
                      <div className={`availability ${item.available ? "available" : "unavailable"}`}>
                        {item.available ? "Disponible" : "Agotado"}
                      </div>
                    </div>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <strong className="menu-price">€{item.price.toFixed(2)}</strong>
                    <div className="menu-item-actions">
                      <button
                        className={`action-button ${item.available ? "success" : ""}`}
                        title={item.available ? "Desactivar" : "Activar"}
                        onClick={() => toggleAvailability(item.id)}
                      >
                        {item.available ? <Check size={15} /> : <X size={15} />}
                      </button>
                      <button className="action-button" onClick={() => openEdit(item)}>
                        <Pencil size={15} />
                      </button>
                      <button className="action-button danger" onClick={() => deleteItem(item.id)}>
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <MenuItemModal
          item={editingItem}
          onClose={closeModal}
          onSave={saveItem}
          categories={categories}
        />
      )}
    </>
  );
}

// ============================================================
// MENU ITEM MODAL (corregido)
// ============================================================

interface MenuItemModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onSave: (item: MenuItem) => void;
  categories: string[];
}

function MenuItemModal({ item, onClose, onSave, categories }: MenuItemModalProps) {
  const isEditing = item !== null;
  const [name, setName] = useState(item?.name ?? "");
  const [description, setDescription] = useState(item?.description ?? "");
  const [price, setPrice] = useState(item?.price ?? 0);
  const [category, setCategory] = useState(item?.category ?? (categories[0] || ""));
  const [available, setAvailable] = useState(item?.available ?? true);
  const [newCategory, setNewCategory] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || price <= 0 || (!category && !newCategory)) {
      alert("Nombre, precio y categoría son obligatorios");
      return;
    }
    const finalCategory = newCategory.trim() || category;
    const newItem: MenuItem = {
      id: item?.id ?? generateId(),
      name: name.trim(),
      description: description.trim(),
      price,
      category: finalCategory,
      available,
    };
    onSave(newItem);
  };

  return (
    <div className="modal-overlay" onMouseDown={onClose}>
      <div className="table-modal" onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>{isEditing ? "Editar plato" : "Nuevo plato"}</h3>
            <p>{isEditing ? "Modifica los datos del plato." : "Añade un nuevo plato a la carta."}</p>
          </div>
          <button className="modal-close" onClick={onClose}>
            <X size={19} />
          </button>
        </div>

        <form className="reservation-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group full-width">
              <label>Nombre *</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. Paella"
              />
            </div>
            <div className="form-group full-width">
              <label>Descripción</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Descripción del plato"
                rows={2}
              />
            </div>
            <div className="form-group">
              <label>Precio (€) *</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                placeholder="0.00"
              />
            </div>
            <div className="form-group">
              <label>Categoría *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                disabled={!!newCategory}
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
                <option value="">+ Nueva categoría</option>
              </select>
              {category === "" && (
                <input
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="Nueva categoría"
                  className="mt-1"
                />
              )}
            </div>
            <div className="form-group">
              <label>Disponible</label>
              <select value={available ? "yes" : "no"} onChange={(e) => setAvailable(e.target.value === "yes")}>
                <option value="yes">Sí</option>
                <option value="no">No</option>
              </select>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="secondary-button" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="primary-button">
              <Check size={17} /> {isEditing ? "Guardar cambios" : "Crear plato"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================
// SETTINGS PAGE (con addToast)
// ============================================================

interface SettingsPageProps {
  config: typeof DEFAULT_CONFIG;
  setConfig: React.Dispatch<React.SetStateAction<typeof DEFAULT_CONFIG>>;
  addToast: (type: ToastType, message: string) => void;
}

function SettingsPage({ config, setConfig, addToast }: SettingsPageProps) {
  const [localConfig, setLocalConfig] = useState(config);

  const handleChange = (key: keyof typeof config, value: string | number) => {
    setLocalConfig((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setConfig(localConfig);
    addToast("success", "Configuración guardada correctamente");
  };

  return (
    <>
      <div className="page-heading">
        <div className="page-title-with-icon">
          <div className="page-icon">
            <Settings size={28} />
          </div>
          <div>
            <h2>Configuración</h2>
            <p>Configura los datos y preferencias del restaurante.</p>
          </div>
        </div>
      </div>

      <div className="card settings-card">
        <form onSubmit={handleSave}>
          <div className="form-grid">
            <div className="form-group">
              <label>Nombre del restaurante</label>
              <input
                value={localConfig.restaurantName}
                onChange={(e) => handleChange("restaurantName", e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={localConfig.email}
                onChange={(e) => handleChange("email", e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Teléfono</label>
              <input
                value={localConfig.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Ciudad</label>
              <input
                value={localConfig.city}
                onChange={(e) => handleChange("city", e.target.value)}
              />
            </div>
            <div className="form-group full-width">
              <label>Dirección</label>
              <input
                value={localConfig.address}
                onChange={(e) => handleChange("address", e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Hora de apertura</label>
              <input
                type="time"
                value={localConfig.openingTime}
                onChange={(e) => handleChange("openingTime", e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Hora de cierre</label>
              <input
                type="time"
                value={localConfig.closingTime}
                onChange={(e) => handleChange("closingTime", e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Días cerrados</label>
              <input
                value={localConfig.closedDays}
                onChange={(e) => handleChange("closedDays", e.target.value)}
                placeholder="Ej. Lunes, Martes"
              />
            </div>
            <div className="form-group">
              <label>Capacidad total</label>
              <input
                type="number"
                value={localConfig.totalCapacity}
                onChange={(e) => handleChange("totalCapacity", Number(e.target.value))}
              />
            </div>
          </div>
          <button type="submit" className="primary-button">
            Guardar cambios
          </button>
        </form>
      </div>
    </>
  );
}

// ============================================================
// COMPONENTES REUTILIZABLES
// ============================================================

interface StatCardProps {
  title: string;
  value: string | number;
  description: string;
  icon: React.ReactNode;
  color: string;
}

function StatCard({ title, value, description, icon, color }: StatCardProps) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <div className="stat-icon" style={{ color, background: `${color}15` }}>
          {icon}
        </div>
      </div>
      <strong>{value}</strong>
      <div className="stat-description">
        <span className="trend-positive">↗</span> {description}
      </div>
    </div>
  );
}

function ReservationRow({ reservation }: { reservation: Reservation }) {
  return (
    <div className="reservation-row">
      <div className="reservation-time">
        <Clock3 size={17} />
        <strong>{reservation.time}</strong>
      </div>
      <div className="customer-avatar">{getInitials(reservation.customer)}</div>
      <div className="reservation-customer">
        <strong>{reservation.customer}</strong>
        <span>{reservation.guests} personas</span>
      </div>
      <div className="reservation-table">{reservation.table}</div>
      <StatusBadge status={reservation.status} />
      <button className="more-button">
        <MoreHorizontal size={18} />
      </button>
    </div>
  );
}

function StatusBadge({ status }: { status: ReservationStatus }) {
  const labels = {
    confirmed: "Confirmada",
    pending: "Pendiente",
    cancelled: "Cancelada",
    completed: "Completada",
  };
  return <span className={`status-badge ${status}`}>{labels[status]}</span>;
}

function TableStatusBadge({ status }: { status: Table["status"] }) {
  const labels = {
    available: "Disponible",
    reserved: "Reservada",
    occupied: "Ocupada",
  };
  return <span className={`table-status-badge ${status}`}>{labels[status]}</span>;
}

function StatusItem({ label, value, type }: { label: string; value: number; type: "occupied" | "reserved" | "available" }) {
  return (
    <div className="status-item">
      <div className={`status-dot ${type}`} />
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function EmptyReservations({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <CalendarDays size={27} />
      </div>
      <h3>No hay reservas</h3>
      <p>No encontramos reservas con los filtros seleccionados.</p>
      <button className="primary-button" onClick={onCreate}>
        <Plus size={17} /> Crear reserva
      </button>
    </div>
  );
}

function TableSummaryCard({
  icon,
  value,
  label,
  type,
}: {
  icon: React.ReactNode;
  value: number;
  label: string;
  type: "available" | "reserved" | "occupied" | "total";
}) {
  return (
    <div className="table-summary-card">
      <div className={`table-summary-icon ${type}`}>{icon}</div>
      <div>
        <strong>{value}</strong>
        <span>{label}</span>
      </div>
    </div>
  );
}

// Icono de CircleX para toasts (no estaba importado)
function CircleX(props: any) {
  return <X {...props} />;
}

// Icono de Info para toasts
function Info(props: any) {
  return <AlertCircle {...props} />;
}

// ============================================================
// EXPORT
// ============================================================

export default App;