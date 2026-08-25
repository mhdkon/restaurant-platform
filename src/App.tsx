import { useState } from "react";
import "./index.css";
import {
  Bell,
  CalendarDays,
  ChevronDown,
  CircleUserRound,
  Clock3,
  LayoutDashboard,
  Menu,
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
} from "lucide-react";

import type {
  Reservation,
  Table,
  Customer,
  MenuItem,
} from "./types";

type Page =
  | "dashboard"
  | "reservations"
  | "tables"
  | "customers"
  | "menu"
  | "settings";

const reservations: Reservation[] = [
  {
    id: 1,
    customer: "Carlos García",
    time: "20:00",
    date: "Hoy",
    guests: 2,
    table: "Mesa 4",
    status: "confirmed",
    phone: "+34 612 345 678",
  },
  {
    id: 2,
    customer: "María López",
    time: "20:30",
    date: "Hoy",
    guests: 4,
    table: "Mesa 7",
    status: "confirmed",
    phone: "+34 623 456 789",
  },
  {
    id: 3,
    customer: "Javier Martín",
    time: "21:00",
    date: "Hoy",
    guests: 6,
    table: "Mesa 10",
    status: "pending",
    phone: "+34 634 567 890",
  },
  {
    id: 4,
    customer: "Laura Sánchez",
    time: "21:30",
    date: "Hoy",
    guests: 2,
    table: "Mesa 2",
    status: "confirmed",
    phone: "+34 645 678 901",
  },
];

const tables: Table[] = [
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

const customers: Customer[] = [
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
];

const menuItems: MenuItem[] = [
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

function App() {
  const [currentPage, setCurrentPage] = useState<Page>("dashboard");

  const renderPage = () => {
    switch (currentPage) {
      case "reservations":
        return <ReservationsPage />;

      case "tables":
        return <TablesPage />;

      case "customers":
        return <CustomersPage />;

      case "menu":
        return <MenuPage />;

      case "settings":
        return <SettingsPage />;

      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="app">
      <Sidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
      />

      <main className="main">
        <Header />

        <div className="content">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const menu = [
    {
      id: "dashboard" as Page,
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      id: "reservations" as Page,
      label: "Reservas",
      icon: CalendarDays,
    },
    {
      id: "tables" as Page,
      label: "Mesas",
      icon: Armchair,
    },
    {
      id: "customers" as Page,
      label: "Clientes",
      icon: Users,
    },
    {
      id: "menu" as Page,
      label: "Carta",
      icon: Utensils,
    },
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <Utensils size={20} />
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
              className={`nav-item ${
                currentPage === item.id ? "active" : ""
              }`}
              onClick={() => onNavigate(item.id)}
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </button>
          );
        })}

        <div className="nav-section-title second">
          CONFIGURACIÓN
        </div>

        <button
          className={`nav-item ${
            currentPage === "settings" ? "active" : ""
          }`}
          onClick={() => onNavigate("settings")}
        >
          <Settings size={19} />
          <span>Configuración</span>
        </button>
      </nav>

      <div className="sidebar-bottom">
        <div className="restaurant-mini">
          <div className="restaurant-avatar">LC</div>

          <div>
            <strong>La Casa</strong>
            <span>Restaurante</span>
          </div>

          <ChevronDown size={16} />
        </div>
      </div>
    </aside>
  );
}

function Header() {
  return (
    <header className="header">
      <div>
        <span className="breadcrumb">Restaurante /</span>
        <strong> La Casa</strong>
      </div>

      <div className="header-actions">
        <button className="icon-button">
          <Bell size={19} />
          <span className="notification-dot" />
        </button>

        <div className="user-profile">
          <div className="user-avatar">MG</div>

          <div className="user-info">
            <strong>Mario García</strong>
            <span>Administrador</span>
          </div>

          <ChevronDown size={16} />
        </div>
      </div>
    </header>
  );
}

function DashboardPage() {
  return (
    <>
      <div className="page-heading">
        <div>
          <h2>Buenos días, Mario 👋</h2>
          <p>
            Aquí tienes un resumen de lo que está pasando hoy.
          </p>
        </div>

        <button className="primary-button">
          <Plus size={18} />
          Nueva reserva
        </button>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Reservas hoy"
          value="37"
          description="+12% vs. ayer"
          icon={<CalendarDays size={21} />}
          trend="up"
        />

        <StatCard
          title="Comensales"
          value="94"
          description="+8% vs. ayer"
          icon={<Users size={21} />}
          trend="up"
        />

        <StatCard
          title="Ocupación"
          value="82%"
          description="6% vs. semana pasada"
          icon={<TrendingUp size={21} />}
          trend="up"
        />

        <StatCard
          title="Ingresos estimados"
          value="€3.940"
          description="+15% vs. ayer"
          icon={<Euro size={21} />}
          trend="up"
        />
      </div>

      <div className="dashboard-grid">
        <section className="card reservations-card">
          <div className="card-header">
            <div>
              <h3>Próximas reservas</h3>
              <p>Reservas programadas para hoy</p>
            </div>

            <button className="text-button">
              Ver todas
            </button>
          </div>

          <div className="reservation-list">
            {reservations.map((reservation) => (
              <ReservationRow
                key={reservation.id}
                reservation={reservation}
              />
            ))}
          </div>
        </section>

        <section className="card occupancy-card">
          <div className="card-header">
            <div>
              <h3>Estado de las mesas</h3>
              <p>Situación actual</p>
            </div>

            <button className="more-button">
              <MoreHorizontal size={20} />
            </button>
          </div>

          <div className="occupancy-circle">
            <div>
              <strong>82%</strong>
              <span>ocupación</span>
            </div>
          </div>

          <div className="table-status">
            <StatusItem
              label="Ocupadas"
              value="2"
              type="occupied"
            />

            <StatusItem
              label="Reservadas"
              value="4"
              type="reserved"
            />

            <StatusItem
              label="Disponibles"
              value="4"
              type="available"
            />
          </div>
        </section>
      </div>

      <div className="bottom-grid">
        <section className="card">
          <div className="card-header">
            <div>
              <h3>Actividad reciente</h3>
              <p>Últimos movimientos</p>
            </div>
          </div>

          <div className="activity-list">
            <Activity
              icon={<CheckCircle2 size={17} />}
              title="Reserva confirmada"
              description="Carlos García · Mesa 4"
              time="Hace 5 min"
            />

            <Activity
              icon={<CalendarDays size={17} />}
              title="Nueva reserva"
              description="María López · Mesa 7"
              time="Hace 18 min"
            />

            <Activity
              icon={<Users size={17} />}
              title="Cliente registrado"
              description="Javier Martín"
              time="Hace 32 min"
            />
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
            <button>
              <CalendarDays size={20} />
              <span>Nueva reserva</span>
            </button>

            <button>
              <Users size={20} />
              <span>Nuevo cliente</span>
            </button>

            <button>
              <Utensils size={20} />
              <span>Editar carta</span>
            </button>

            <button>
              <Armchair size={20} />
              <span>Gestionar mesas</span>
            </button>
          </div>
        </section>
      </div>
    </>
  );
}

interface StatCardProps {
  title: string;
  value: string;
  description: string;
  icon: React.ReactNode;
  trend: "up" | "down";
}

function StatCard({
  title,
  value,
  description,
  icon,
}: StatCardProps) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <div className="stat-icon">{icon}</div>
      </div>

      <strong>{value}</strong>

      <div className="stat-description">
        <span className="trend-positive">↗</span>
        {description}
      </div>
    </div>
  );
}

function ReservationRow({
  reservation,
}: {
  reservation: Reservation;
}) {
  return (
    <div className="reservation-row">
      <div className="reservation-time">
        <Clock3 size={17} />
        <strong>{reservation.time}</strong>
      </div>

      <div className="customer-avatar">
        {reservation.customer
          .split(" ")
          .map((name) => name[0])
          .join("")
          .slice(0, 2)}
      </div>

      <div className="reservation-customer">
        <strong>{reservation.customer}</strong>
        <span>{reservation.guests} personas</span>
      </div>

      <div className="reservation-table">
        {reservation.table}
      </div>

      <StatusBadge status={reservation.status} />

      <button className="more-button">
        <MoreHorizontal size={18} />
      </button>
    </div>
  );
}

function StatusBadge({
  status,
}: {
  status: Reservation["status"];
}) {
  const labels = {
    confirmed: "Confirmada",
    pending: "Pendiente",
    cancelled: "Cancelada",
    completed: "Completada",
  };

  return (
    <span className={`status-badge ${status}`}>
      {labels[status]}
    </span>
  );
}

function StatusItem({
  label,
  value,
  type,
}: {
  label: string;
  value: string;
  type: "occupied" | "reserved" | "available";
}) {
  return (
    <div className="status-item">
      <div className={`status-dot ${type}`} />
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function Activity({
  icon,
  title,
  description,
  time,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  time: string;
}) {
  return (
    <div className="activity">
      <div className="activity-icon">{icon}</div>

      <div className="activity-content">
        <strong>{title}</strong>
        <span>{description}</span>
      </div>

      <time>{time}</time>
    </div>
  );
}

function ReservationsPage() {
  return (
    <PagePlaceholder
      title="Reservas"
      description="Gestiona todas las reservas del restaurante."
      icon={<CalendarDays size={28} />}
    >
      <div className="toolbar">
        <div className="search-box">
          <Search size={18} />
          <input placeholder="Buscar reserva..." />
        </div>

        <button className="primary-button">
          <Plus size={18} />
          Nueva reserva
        </button>
      </div>

      <div className="card table-card">
        <div className="simple-table">
          <div className="table-row table-head">
            <span>Cliente</span>
            <span>Hora</span>
            <span>Personas</span>
            <span>Mesa</span>
            <span>Estado</span>
          </div>

          {reservations.map((reservation) => (
            <div className="table-row" key={reservation.id}>
              <strong>{reservation.customer}</strong>
              <span>{reservation.time}</span>
              <span>{reservation.guests}</span>
              <span>{reservation.table}</span>
              <StatusBadge status={reservation.status} />
            </div>
          ))}
        </div>
      </div>
    </PagePlaceholder>
  );
}

function TablesPage() {
  return (
    <PagePlaceholder
      title="Mesas"
      description="Gestiona la distribución y disponibilidad de las mesas."
      icon={<Armchair size={28} />}
    >
      <div className="tables-grid">
        {tables.map((table) => (
          <div
            className={`restaurant-table ${table.status}`}
            key={table.id}
          >
            <Armchair size={28} />
            <strong>{table.name}</strong>
            <span>{table.capacity} personas</span>
            <small>
              {table.status === "available"
                ? "Disponible"
                : table.status === "occupied"
                ? "Ocupada"
                : "Reservada"}
            </small>
          </div>
        ))}
      </div>
    </PagePlaceholder>
  );
}

function CustomersPage() {
  return (
    <PagePlaceholder
      title="Clientes"
      description="Consulta y gestiona los clientes del restaurante."
      icon={<Users size={28} />}
    >
      <div className="card table-card">
        <div className="simple-table">
          <div className="table-row table-head">
            <span>Cliente</span>
            <span>Teléfono</span>
            <span>Email</span>
            <span>Visitas</span>
            <span>Última visita</span>
          </div>

          {customers.map((customer) => (
            <div className="table-row" key={customer.id}>
              <strong>{customer.name}</strong>
              <span>{customer.phone}</span>
              <span>{customer.email}</span>
              <span>{customer.visits}</span>
              <span>{customer.lastVisit}</span>
            </div>
          ))}
        </div>
      </div>
    </PagePlaceholder>
  );
}

function MenuPage() {
  return (
    <PagePlaceholder
      title="Carta"
      description="Gestiona los platos y categorías del restaurante."
      icon={<Utensils size={28} />}
    >
      <div className="menu-grid">
        {menuItems.map((item) => (
          <div className="menu-item-card" key={item.id}>
            <div className="menu-item-top">
              <span>{item.category}</span>
              <div
                className={`availability ${
                  item.available ? "available" : "unavailable"
                }`}
              >
                {item.available ? "Disponible" : "Agotado"}
              </div>
            </div>

            <h3>{item.name}</h3>

            <p>{item.description}</p>

            <strong className="menu-price">
              €{item.price.toFixed(2)}
            </strong>
          </div>
        ))}
      </div>
    </PagePlaceholder>
  );
}

function SettingsPage() {
  return (
    <PagePlaceholder
      title="Configuración"
      description="Configura los datos y preferencias del restaurante."
      icon={<Settings size={28} />}
    >
      <div className="card settings-card">
        <div className="form-grid">
          <div className="form-group">
            <label>Nombre del restaurante</label>
            <input defaultValue="La Casa" />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input defaultValue="hola@lacasarestaurante.com" />
          </div>

          <div className="form-group">
            <label>Teléfono</label>
            <input defaultValue="+34 910 123 456" />
          </div>

          <div className="form-group">
            <label>Ciudad</label>
            <input defaultValue="Madrid" />
          </div>
        </div>

        <button className="primary-button">
          Guardar cambios
        </button>
      </div>
    </PagePlaceholder>
  );
}

function PagePlaceholder({
  title,
  description,
  icon,
  children,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="page-heading">
        <div className="page-title-with-icon">
          <div className="page-icon">{icon}</div>

          <div>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
        </div>
      </div>

      {children}
    </>
  );
}

export default App;