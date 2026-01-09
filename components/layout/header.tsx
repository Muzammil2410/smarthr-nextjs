import Link from "next/link";

export function Header() {
  return (
    <div className="header">
      <div className="main-header">
        <div className="header-left">
          <Link href="/dashboard" className="logo">
            <img src="/assets/img/logo.svg" alt="Logo" />
          </Link>
          <Link href="/dashboard" className="dark-logo">
            <img src="/assets/img/logo-white.svg" alt="Logo" />
          </Link>
        </div>

        <a id="mobile_btn" className="mobile_btn" href="#sidebar">
          <span className="bar-icon">
            <span></span>
            <span></span>
            <span></span>
          </span>
        </a>

        <div className="header-user">
          <div className="nav user-menu nav-list">
            <div className="me-auto d-flex align-items-center" id="header-search">
              <a
                id="toggle_btn"
                href="javascript:void(0);"
                className="btn btn-menubar me-1"
              >
                <i className="ti ti-arrow-bar-to-left"></i>
              </a>
              {/* Search */}
              <div className="input-group input-group-flat d-inline-flex me-1">
                <span className="input-icon-addon">
                  <i className="ti ti-search"></i>
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search in HRMS"
                />
                <span className="input-group-text">
                  <kbd>CTRL + / </kbd>
                </span>
              </div>
              {/* /Search */}
              <div className="dropdown crm-dropdown">
                <a
                  href="#"
                  className="btn btn-menubar me-1"
                  data-bs-toggle="dropdown"
                >
                  <i className="ti ti-layout-grid"></i>
                </a>
                <div className="dropdown-menu dropdown-lg dropdown-menu-start">
                  <div className="card mb-0 border-0 shadow-none">
                    <div className="card-header">
                      <h4>CRM</h4>
                    </div>
                    <div className="card-body pb-1">
                      <div className="row">
                        <div className="col-sm-6">
                          <Link
                            href="/contacts"
                            className="d-flex align-items-center justify-content-between p-2 crm-link mb-3"
                          >
                            <span className="d-flex align-items-center me-3">
                              <i className="ti ti-user-shield text-default me-2"></i>
                              Contacts
                            </span>
                            <i className="ti ti-arrow-right"></i>
                          </Link>
                          <Link
                            href="/deals-grid"
                            className="d-flex align-items-center justify-content-between p-2 crm-link mb-3"
                          >
                            <span className="d-flex align-items-center me-3">
                              <i className="ti ti-heart-handshake text-default me-2"></i>
                              Deals
                            </span>
                            <i className="ti ti-arrow-right"></i>
                          </Link>
                          <Link
                            href="/pipeline"
                            className="d-flex align-items-center justify-content-between p-2 crm-link mb-3"
                          >
                            <span className="d-flex align-items-center me-3">
                              <i className="ti ti-timeline-event-text text-default me-2"></i>
                              Pipeline
                            </span>
                            <i className="ti ti-arrow-right"></i>
                          </Link>
                        </div>
                        <div className="col-sm-6">
                          <Link
                            href="/companies-grid"
                            className="d-flex align-items-center justify-content-between p-2 crm-link mb-3"
                          >
                            <span className="d-flex align-items-center me-3">
                              <i className="ti ti-building text-default me-2"></i>
                              Companies
                            </span>
                            <i className="ti ti-arrow-right"></i>
                          </Link>
                          <Link
                            href="/leads-grid"
                            className="d-flex align-items-center justify-content-between p-2 crm-link mb-3"
                          >
                            <span className="d-flex align-items-center me-3">
                              <i className="ti ti-user-check text-default me-2"></i>
                              Leads
                            </span>
                            <i className="ti ti-arrow-right"></i>
                          </Link>
                          <Link
                            href="/activity"
                            className="d-flex align-items-center justify-content-between p-2 crm-link mb-3"
                          >
                            <span className="d-flex align-items-center me-3">
                              <i className="ti ti-activity text-default me-2"></i>
                              Activities
                            </span>
                            <i className="ti ti-arrow-right"></i>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <Link href="/profile-settings" className="btn btn-menubar">
                <i className="ti ti-settings-cog"></i>
              </Link>
            </div>

            <div className="d-flex align-items-center">
              <div className="me-1">
                <a href="#" className="btn btn-menubar btnFullscreen">
                  <i className="ti ti-maximize"></i>
                </a>
              </div>
              <div className="dropdown me-1">
                <a href="#" className="btn btn-menubar" data-bs-toggle="dropdown">
                  <i className="ti ti-layout-grid-remove"></i>
                </a>
                <div className="dropdown-menu dropdown-menu-end">
                  <div className="card mb-0 border-0 shadow-none">
                    <div className="card-header">
                      <h4>Applications</h4>
                    </div>
                    <div className="card-body">
                      <Link href="/calendar" className="d-block pb-2">
                        <span className="avatar avatar-md bg-transparent-dark me-2">
                          <i className="ti ti-calendar text-gray-9"></i>
                        </span>
                        Calendar
                      </Link>
                      <Link href="/todo" className="d-block py-2">
                        <span className="avatar avatar-md bg-transparent-dark me-2">
                          <i className="ti ti-subtask text-gray-9"></i>
                        </span>
                        To Do
                      </Link>
                      <Link href="/notes" className="d-block py-2">
                        <span className="avatar avatar-md bg-transparent-dark me-2">
                          <i className="ti ti-notes text-gray-9"></i>
                        </span>
                        Notes
                      </Link>
                      <Link href="/file-manager" className="d-block py-2">
                        <span className="avatar avatar-md bg-transparent-dark me-2">
                          <i className="ti ti-folder text-gray-9"></i>
                        </span>
                        File Manager
                      </Link>
                      <Link href="/kanban-view" className="d-block py-2">
                        <span className="avatar avatar-md bg-transparent-dark me-2">
                          <i className="ti ti-layout-kanban text-gray-9"></i>
                        </span>
                        Kanban
                      </Link>
                      <Link href="/invoices" className="d-block py-2 pb-0">
                        <span className="avatar avatar-md bg-transparent-dark me-2">
                          <i className="ti ti-file-invoice text-gray-9"></i>
                        </span>
                        Invoices
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="me-1">
                <Link
                  href="/chat"
                  className="btn btn-menubar position-relative"
                >
                  <i className="ti ti-brand-hipchat"></i>
                  <span className="badge bg-info rounded-pill d-flex align-items-center justify-content-center header-badge">
                    5
                  </span>
                </Link>
              </div>
              <div className="me-1">
                <Link href="/email" className="btn btn-menubar">
                  <i className="ti ti-mail"></i>
                </Link>
              </div>
              <div className="me-1 notification_item">
                <a
                  href="#"
                  className="btn btn-menubar position-relative me-1"
                  id="notification_popup"
                  data-bs-toggle="dropdown"
                >
                  <i className="ti ti-bell"></i>
                  <span className="notification-status-dot"></span>
                </a>
                <div className="dropdown-menu dropdown-menu-end notification-dropdown p-4">
                  <div className="d-flex align-items-center justify-content-between border-bottom p-0 pb-3 mb-3">
                    <h4 className="notification-title">Notifications (2)</h4>
                    <div className="d-flex align-items-center">
                      <a href="#" className="text-primary fs-15 me-3 lh-1">
                        Mark all as read
                      </a>
                    </div>
                  </div>
                  <div className="noti-content">
                    <div className="d-flex flex-column">
                      <div className="border-bottom mb-3 pb-3">
                        <Link href="/activity">
                          <div className="d-flex">
                            <span className="avatar avatar-lg me-2 flex-shrink-0">
                              <img
                                src="/assets/img/profiles/avatar-27.jpg"
                                alt="Profile"
                                className="rounded-circle"
                              />
                            </span>
                            <div className="flex-grow-1">
                              <p className="mb-1">
                                <span className="text-dark fw-semibold">Shawn</span> performance in
                                Math is below the threshold.
                              </p>
                              <span>Just Now</span>
                            </div>
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="d-flex p-0">
                    <a href="#" className="btn btn-light w-100 me-2">
                      Cancel
                    </a>
                    <Link href="/activity" className="btn btn-primary w-100">
                      View All
                    </Link>
                  </div>
                </div>
              </div>
              <div className="dropdown profile-dropdown">
                <a
                  href="javascript:void(0);"
                  className="dropdown-toggle d-flex align-items-center"
                  data-bs-toggle="dropdown"
                >
                  <span className="avatar avatar-sm online">
                    <img
                      src="/assets/img/profiles/avatar-12.jpg"
                      alt="Img"
                      className="img-fluid rounded-circle"
                    />
                  </span>
                </a>
                <div className="dropdown-menu shadow-none">
                  <div className="card mb-0">
                    <div className="card-header">
                      <div className="d-flex align-items-center">
                        <span className="avatar avatar-lg me-2 avatar-rounded">
                          <img
                            src="/assets/img/profiles/avatar-12.jpg"
                            alt="img"
                            className="rounded-circle"
                          />
                        </span>
                        <div>
                          <h5 className="mb-0">Kevin Larry</h5>
                          <p className="fs-12 fw-medium mb-0">warren@example.com</p>
                        </div>
                      </div>
                    </div>
                    <div className="card-body">
                      <Link
                        className="dropdown-item d-inline-flex align-items-center p-0 py-2"
                        href="/profile"
                      >
                        <i className="ti ti-user-circle me-1"></i>My Profile
                      </Link>
                      <Link
                        className="dropdown-item d-inline-flex align-items-center p-0 py-2"
                        href="/bussiness-settings"
                      >
                        <i className="ti ti-settings me-1"></i>Settings
                      </Link>
                      <Link
                        className="dropdown-item d-inline-flex align-items-center p-0 py-2"
                        href="/profile-settings"
                      >
                        <i className="ti ti-circle-arrow-up me-1"></i>My Account
                      </Link>
                      <Link
                        className="dropdown-item d-inline-flex align-items-center p-0 py-2"
                        href="/knowledgebase"
                      >
                        <i className="ti ti-question-mark me-1"></i>Knowledge Base
                      </Link>
                    </div>
                    <div className="card-footer">
                      <Link
                        className="dropdown-item d-inline-flex align-items-center p-0 py-2"
                        href="/login"
                      >
                        <i className="ti ti-login me-2"></i>Logout
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className="dropdown mobile-user-menu">
          <a
            href="javascript:void(0);"
            className="nav-link dropdown-toggle"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <i className="fa fa-ellipsis-v"></i>
          </a>
          <div className="dropdown-menu dropdown-menu-end">
            <Link className="dropdown-item" href="/profile">
              My Profile
            </Link>
            <Link className="dropdown-item" href="/profile-settings">
              Settings
            </Link>
            <Link className="dropdown-item" href="/login">
              Logout
            </Link>
          </div>
        </div>
        {/* /Mobile Menu */}
      </div>
    </div>
  );
}

