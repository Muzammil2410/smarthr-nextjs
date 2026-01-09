import { MainWrapper } from "@/components/layout/main-wrapper";

export default function DashboardPage() {
  return (
    <MainWrapper>
      {/* Page Wrapper */}
      <div className="page-wrapper">
        <div className="content">
          {/* Breadcrumb */}
          <div className="items-center justify-between mb-3 flex flex-col md:flex-row page-breadcrumb">
            <div className="my-auto mb-2">
              <h2 className="mb-1">Admin Dashboard</h2>
              <nav>
                <ol className="mb-0 breadcrumb">
                  <li className="breadcrumb-item">
                    <a href="/dashboard">
                      <i className="ti ti-smart-home"></i>
                    </a>
                  </li>
                  <li className="breadcrumb-item">Dashboard</li>
                  <li className="breadcrumb-item active" aria-current="page">
                    Admin Dashboard
                  </li>
                </ol>
              </nav>
            </div>
            <div className="items-center flex-wrap flex my-xl-auto right-content">
              <div className="me-2 mb-2">
                <div className="dropdown">
                  <a
                    href="javascript:void(0);"
                    className="inline-flex items-center dropdown-toggle btn btn-white"
                    data-bs-toggle="dropdown"
                  >
                    <i className="me-1 ti ti-file-export"></i>Export
                  </a>
                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                    <li>
                      <a
                        href="javascript:void(0);"
                        className="rounded-sm dropdown-item"
                      >
                        <i className="me-1 ti ti-file-type-pdf"></i>Export as
                        PDF
                      </a>
                    </li>
                    <li>
                      <a
                        href="javascript:void(0);"
                        className="rounded-sm dropdown-item"
                      >
                        <i className="me-1 ti ti-file-type-xls"></i>Export as
                        Excel
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="mb-2">
                <div className="w-full relative input-icon">
                  <span className="input-icon-addon">
                    <i className="ti ti-calendar text-gray-9"></i>
                  </span>
                  <input
                    type="text"
                    className="form-control yearpicker"
                    defaultValue="2025"
                  />
                </div>
              </div>
              <div className="ms-2 head-icons">
                <a
                  href="javascript:void(0);"
                  className=""
                  data-bs-toggle="tooltip"
                  data-bs-placement="top"
                  data-bs-original-title="Collapse"
                  id="collapse-header"
                >
                  <i className="ti ti-chevrons-up"></i>
                </a>
              </div>
            </div>
          </div>
          {/* /Breadcrumb */}

          {/* Welcome Wrap */}
          <div className="border-0 card">
            <div className="flex items-center justify-between flex-wrap pb-1 card-body">
              <div className="items-center mb-3 flex">
                <span className="flex-shrink-0 avatar avatar-xl">
                  <img
                    src="/assets/img/profiles/avatar-31.jpg"
                    className="rounded-full"
                    alt="img"
                  />
                </span>
                <div className="ms-3">
                  <h3 className="mb-2">
                    Welcome Back, Adrian{" "}
                    <a href="javascript:void(0);" className="edit-icon">
                      <i className="text-sm ti ti-edit"></i>
                    </a>
                  </h3>
                  <p>
                    You have{" "}
                    <span className="text-primary text-decoration-underline">
                      21
                    </span>{" "}
                    Pending Approvals &{" "}
                    <span className="text-primary text-decoration-underline">
                      14
                    </span>{" "}
                    Leave Requests
                  </p>
                </div>
              </div>
              <div className="items-center flex-wrap mb-1 flex">
                <a
                  href="#"
                  className="me-2 mb-2 btn btn-secondary btn-md"
                  data-bs-toggle="modal"
                  data-bs-target="#add_project"
                >
                  <i className="me-1 ti ti-square-rounded-plus"></i>Add Project
                </a>
                <a
                  href="#"
                  className="mb-2 btn btn-primary btn-md"
                  data-bs-toggle="modal"
                  data-bs-target="#add_leaves"
                >
                  <i className="me-1 ti ti-square-rounded-plus"></i>Add Requests
                </a>
              </div>
            </div>
          </div>
          {/* /Welcome Wrap */}

          <div className="row">
            {/* Widget Info */}
            <div className="flex col-xxl-8">
              <div className="flex-1 row">
                <div className="flex col-md-3">
                  <div className="flex-1 card">
                    <div className="card-body">
                      <span className="rounded-full bg-primary mb-2 avatar">
                        <i className="text-base ti ti-calendar-share"></i>
                      </span>
                      <h6 className="text-sm font-medium mb-1 text-default">
                        Attendance Overview
                      </h6>
                      <h3 className="mb-3">
                        120/154{" "}
                        <span className="text-xs font-medium text-green-600">
                          <i className="me-1 fa-solid fa-caret-up"></i>+2.1%
                        </span>
                      </h3>
                      <a href="/attendance-employee" className="link-default">
                        View Details
                      </a>
                    </div>
                  </div>
                </div>
                <div className="flex col-md-3">
                  <div className="flex-1 card">
                    <div className="card-body">
                      <span className="rounded-full bg-secondary mb-2 avatar">
                        <i className="text-base ti ti-browser"></i>
                      </span>
                      <h6 className="text-sm font-medium mb-1 text-default">
                        Total No of Project&apos;s
                      </h6>
                      <h3 className="mb-3">
                        90/125{" "}
                        <span className="text-xs font-medium text-red-600">
                          <i className="me-1 fa-solid fa-caret-down"></i>-2.1%
                        </span>
                      </h3>
                      <a href="/projects" className="link-default">
                        View All
                      </a>
                    </div>
                  </div>
                </div>
                <div className="flex col-md-3">
                  <div className="flex-1 card">
                    <div className="card-body">
                      <span className="rounded-full bg-blue-600 mb-2 avatar">
                        <i className="text-base ti ti-users-group"></i>
                      </span>
                      <h6 className="text-sm font-medium mb-1 text-default">
                        Total No of Clients
                      </h6>
                      <h3 className="mb-3">
                        69/86{" "}
                        <span className="text-xs font-medium text-red-600">
                          <i className="me-1 fa-solid fa-caret-down"></i>-11.2%
                        </span>
                      </h3>
                      <a href="/clients" className="link-default">
                        View All
                      </a>
                    </div>
                  </div>
                </div>
                <div className="flex col-md-3">
                  <div className="flex-1 card">
                    <div className="card-body">
                      <span className="rounded-full mb-2 avatar bg-pink">
                        <i className="text-base ti ti-checklist"></i>
                      </span>
                      <h6 className="text-sm font-medium mb-1 text-default">
                        Total No of Tasks
                      </h6>
                      <h3 className="mb-3">
                        225/28{" "}
                        <span className="text-xs font-medium text-green-600">
                          <i className="me-1 fa-solid fa-caret-down"></i>+11.2%
                        </span>
                      </h3>
                      <a href="/tasks" className="link-default">
                        View All
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* /Widget Info */}

            {/* Employees By Department */}
            <div className="flex col-xxl-4">
              <div className="flex-1 card">
                <div className="pb-2 flex items-center justify-between flex-wrap card-header">
                  <h5 className="mb-2">Employees By Department</h5>
                  <div className="mb-2 dropdown">
                    <a
                      href="javascript:void(0);"
                      className="border inline-flex items-center btn btn-white btn-sm"
                      data-bs-toggle="dropdown"
                    >
                      <i className="me-1 ti ti-calendar"></i>This Week
                    </a>
                    <ul className="p-3 dropdown-menu dropdown-menu-end">
                      <li>
                        <a
                          href="javascript:void(0);"
                          className="rounded-sm dropdown-item"
                        >
                          This Month
                        </a>
                      </li>
                      <li>
                        <a
                          href="javascript:void(0);"
                          className="rounded-sm dropdown-item"
                        >
                          This Week
                        </a>
                      </li>
                      <li>
                        <a
                          href="javascript:void(0);"
                          className="rounded-sm dropdown-item"
                        >
                          Last Week
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="card-body">
                  <div id="emp-department"></div>
                  <p className="text-sm">
                    <i className="me-2 text-primary ti ti-circle-filled fs-8"></i>
                    No of Employees increased by{" "}
                    <span className="text-green-600 font-bold">+20%</span> from
                    last Week
                  </p>
                </div>
              </div>
            </div>
            {/* /Employees By Department */}
          </div>
        </div>
      </div>
      {/* /Page Wrapper */}
    </MainWrapper>
  );
}

