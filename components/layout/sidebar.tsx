import Link from "next/link";

export function Sidebar() {
  return (
    <div className="sidebar" id="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <Link href="/dashboard" className="logo logo-normal">
          <img src="/assets/img/logo.svg" alt="Logo" />
        </Link>
        <Link href="/dashboard" className="logo-small">
          <img src="/assets/img/logo-small.svg" alt="Logo" />
        </Link>
        <Link href="/dashboard" className="dark-logo">
          <img src="/assets/img/logo-white.svg" alt="Logo" />
        </Link>
      </div>
      {/* /Logo */}
      <div className="modern-profile p-3 pb-0">
        <div className="text-center rounded bg-light p-3 mb-4 user-profile">
          <div className="avatar avatar-lg online mb-3">
            <img
              src="/assets/img/profiles/avatar-02.jpg"
              alt="Img"
              className="img-fluid rounded-circle"
            />
          </div>
          <h6 className="fs-12 fw-normal mb-1">Adrian Herman</h6>
          <p className="fs-10">System Admin</p>
        </div>
        <div className="sidebar-nav mb-3">
          <ul
            className="nav nav-tabs nav-tabs-solid nav-tabs-rounded nav-justified bg-transparent"
            role="tablist"
          >
            <li className="nav-item">
              <a className="nav-link active border-0" href="#">
                Menu
              </a>
            </li>
            <li className="nav-item">
              <Link className="nav-link border-0" href="/chat">
                Chats
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link border-0" href="/email">
                Inbox
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="sidebar-inner slimscroll">
        <div id="sidebar-menu" className="sidebar-menu">
          <ul>
            <li className="menu-title">
              <span>MAIN MENU</span>
            </li>
            <li>
              <ul>
                <li className="submenu">
                  <a href="javascript:void(0);" className="active subdrop">
                    <i className="ti ti-smart-home"></i>
                    <span>Dashboard</span>
                    <span className="badge badge-danger fs-10 fw-medium text-white p-1">
                      Hot
                    </span>
                    <span className="menu-arrow"></span>
                  </a>
                  <ul>
                    <li>
                      <Link href="/dashboard" className="active">
                        Admin Dashboard
                      </Link>
                    </li>
                    <li>
                      <Link href="/employee-dashboard">Employee Dashboard</Link>
                    </li>
                    <li>
                      <Link href="/deals-dashboard">Deals Dashboard</Link>
                    </li>
                    <li>
                      <Link href="/leads-dashboard">Leads Dashboard</Link>
                    </li>
                  </ul>
                </li>
                <li className="submenu">
                  <a href="javascript:void(0);">
                    <i className="ti ti-layout-grid-add"></i>
                    <span>Applications</span>
                    <span className="menu-arrow"></span>
                  </a>
                  <ul>
                    <li>
                      <Link href="/chat">Chat</Link>
                    </li>
                    <li>
                      <Link href="/calendar">Calendar</Link>
                    </li>
                    <li>
                      <Link href="/email">Email</Link>
                    </li>
                    <li>
                      <Link href="/todo">To Do</Link>
                    </li>
                    <li>
                      <Link href="/notes">Notes</Link>
                    </li>
                    <li>
                      <Link href="/file-manager">File Manager</Link>
                    </li>
                    <li>
                      <Link href="/kanban-view">Kanban</Link>
                    </li>
                    <li>
                      <Link href="/invoices">Invoices</Link>
                    </li>
                  </ul>
                </li>
                <li className="submenu">
                  <a href="#">
                    <i className="ti ti-user-star"></i>
                    <span>Super Admin</span>
                    <span className="menu-arrow"></span>
                  </a>
                  <ul>
                    <li>
                      <Link href="/dashboard">Dashboard</Link>
                    </li>
                    <li>
                      <Link href="/companies">Companies</Link>
                    </li>
                    <li>
                      <Link href="/subscription">Subscriptions</Link>
                    </li>
                    <li>
                      <Link href="/packages">Packages</Link>
                    </li>
                    <li>
                      <Link href="/domain">Domain</Link>
                    </li>
                    <li>
                      <Link href="/purchase-transaction">Purchase Transaction</Link>
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
            <li className="menu-title">
              <span>CRM</span>
            </li>
            <li>
              <ul>
                <li>
                  <Link href="/contacts-grid">
                    <i className="ti ti-user-shield"></i>
                    <span>Contacts</span>
                  </Link>
                </li>
                <li>
                  <Link href="/companies-grid">
                    <i className="ti ti-building"></i>
                    <span>Companies</span>
                  </Link>
                </li>
                <li>
                  <Link href="/deals-grid">
                    <i className="ti ti-heart-handshake"></i>
                    <span>Deals</span>
                  </Link>
                </li>
                <li>
                  <Link href="/leads-grid">
                    <i className="ti ti-user-check"></i>
                    <span>Leads</span>
                  </Link>
                </li>
                <li>
                  <Link href="/pipeline">
                    <i className="ti ti-timeline-event-text"></i>
                    <span>Pipeline</span>
                  </Link>
                </li>
                <li>
                  <Link href="/analytics">
                    <i className="ti ti-graph"></i>
                    <span>Analytics</span>
                  </Link>
                </li>
                <li>
                  <Link href="/activity">
                    <i className="ti ti-activity"></i>
                    <span>Activities</span>
                  </Link>
                </li>
              </ul>
            </li>
            <li className="menu-title">
              <span>HRM</span>
            </li>
            <li>
              <ul>
                <li className="submenu">
                  <a href="javascript:void(0);">
                    <i className="ti ti-users"></i>
                    <span>Employees</span>
                    <span className="menu-arrow"></span>
                  </a>
                  <ul>
                    <li>
                      <Link href="/employees">Employee Lists</Link>
                    </li>
                    <li>
                      <Link href="/employees-grid">Employee Grid</Link>
                    </li>
                    <li>
                      <Link href="/employee-details">Employee Details</Link>
                    </li>
                    <li>
                      <Link href="/departments">Departments</Link>
                    </li>
                    <li>
                      <Link href="/designations">Designations</Link>
                    </li>
                    <li>
                      <Link href="/policy">Policies</Link>
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

