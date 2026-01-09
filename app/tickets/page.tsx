import { MainWrapper } from "@/components/layout/main-wrapper";

export default function TicketsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
                          
                          <div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
                              <div className="my-auto mb-2">
                                  <h2 className="mb-1">Tickets</h2>
                                  <nav>
                                      <ol className="mb-0 breadcrumb">
                                          <li className="breadcrumb-item">
                                              <a href="/dashboard"><i className="ti ti-smart-home"></i></a>
                                          </li>
                                          <li className="breadcrumb-item">
                                              Employee
                                          </li>
                                          <li className="breadcrumb-item active" aria-current="page">Tickets</li>
                                      </ol>
                                  </nav>
                              </div>
                              <div className="flex-wrap flex items-center my-xl-auto right-content">
                                  <div className="me-2 mb-2">
                                      <div className="border bg-white rounded p-1 me-2 flex items-center icon-list">
                                          <a href="/tickets" className="text-white me-1 bg-primary btn btn-icon btn-sm active"><i className="ti ti-list-tree"></i></a>
                                          <a href="/tickets-grid" className="btn btn-icon btn-sm"><i className="ti ti-layout-grid"></i></a>
                                      </div>
                                  </div>
                                  <div className="me-2 mb-2">
                                      <div className="dropdown">
                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                              <i className="me-1 ti ti-file-export"></i>Export
                                          </a>
                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                              <li>
                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-1 ti ti-file-type-pdf"></i>Export as PDF</a>
                                              </li>
                                              <li>
                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-1 ti ti-file-type-xls"></i>Export as Excel </a>
                                              </li>
                                          </ul>
                                      </div>
                                  </div>
                                  <div className="mb-2">
                                      <a href="#" data-bs-toggle="modal" data-bs-target="#add_ticket" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Ticket</a>
                                  </div>
                                  <div className="ms-2 head-icons">
                                      <a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
                                          <i className="ti ti-chevrons-up"></i>
                                      </a>
                                  </div>
                              </div>
                          </div>
                          
          
                          <div className="row">
                              <div className="flex col-xl-3 col-md-6">
                                  <div className="flex-1 card">
                                      <div className="card-body">
                                          <div className="row">
                                              <div className="flex col-6">
                                                  <div className="flex-1">
                                                      <div className="border p-1 mb-3 rounded-full inline-flex items-center justify-center border-dashed border-primary">
                                                          <span className="avatar avatar-lg avatar-rounded bg-primary-transparent"><i className="text-xl ti ti-ticket"></i></span>
                                                      </div>
                                                      <p className="mb-1 font-medium text-xs">New Tickets</p>
                                                      <h4>120</h4>
                                                  </div>
                                              </div>
                                              <div className="text-right flex col-6">
                                                  <div className="flex flex-col justify-between items-end">
                                                      <span className="mb-3 inline-flex items-center badge bg-transparent-purple">
          												<i className="me-1 ti ti-arrow-wave-right-down"></i>
          												+19.01%
          											</span>
                                                      <div className="ticket-chart-1">8,5,6,3,4,6,7,3,8,6,4,7</div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="flex col-xl-3 col-md-6">
                                  <div className="flex-1 card">
                                      <div className="card-body">
                                          <div className="row">
                                              <div className="flex col-6">
                                                  <div className="flex-1">
                                                      <div className="border p-1 mb-3 rounded-full inline-flex items-center justify-center border-dashed border-purple">
                                                          <span className="avatar avatar-lg avatar-rounded bg-transparent-purple"><i className="text-xl ti ti-folder-open"></i></span>
                                                      </div>
                                                      <p className="mb-1 font-medium text-xs">Open Tickets</p>
                                                      <h4>60</h4>
                                                  </div>
                                              </div>
                                              <div className="text-right flex col-6">
                                                  <div className="flex flex-col justify-between items-end">
                                                      <span className="mb-3 text-gray-900 inline-flex items-center badge bg-transparent-dark">
          												<i className="me-1 ti ti-arrow-wave-right-down"></i>
          												+19.01%
          											</span>
                                                      <div className="ticket-chart-2">8,5,6,3,4,6,7,3,8,6,4,7</div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="flex col-xl-3 col-md-6">
                                  <div className="flex-1 card">
                                      <div className="card-body">
                                          <div className="row">
                                              <div className="flex col-6">
                                                  <div className="flex-1">
                                                      <div className="border p-1 mb-3 rounded-full inline-flex items-center justify-center border-dashed border-success">
                                                          <span className="avatar avatar-lg avatar-rounded bg-success-transparent"><i className="text-xl ti ti-checks"></i></span>
                                                      </div>
                                                      <p className="mb-1 font-medium text-xs">Solved Tickets</p>
                                                      <h4>50</h4>
                                                  </div>
                                              </div>
                                              <div className="text-right flex col-6">
                                                  <div className="flex flex-col justify-between items-end">
                                                      <span className="mb-3 inline-flex items-center badge bg-info-transparent">
          												<i className="me-1 ti ti-arrow-wave-right-down"></i>
          												+19.01%
          											</span>
                                                      <div className="ticket-chart-3">8,5,6,3,4,6,7,3,8,6,4,7</div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="flex col-xl-3 col-md-6">
                                  <div className="flex-1 card">
                                      <div className="card-body">
                                          <div className="row">
                                              <div className="flex col-6">
                                                  <div className="flex-1">
                                                      <div className="border p-1 mb-3 rounded-full inline-flex items-center justify-center border-dashed border-info">
                                                          <span className="avatar avatar-lg avatar-rounded bg-info-transparent"><i className="text-xl ti ti-progress-alert"></i></span>
                                                      </div>
                                                      <p className="mb-1 font-medium text-xs">Pending Tickets</p>
                                                      <h4>10</h4>
                                                  </div>
                                              </div>
                                              <div className="text-right flex col-6">
                                                  <div className="flex flex-col justify-between items-end">
                                                      <span className="mb-3 inline-flex items-center badge bg-secondary-transparent">
          												<i className="me-1 ti ti-arrow-wave-right-down"></i>
          												+19.01%
          											</span>
                                                      <div className="ticket-chart-4">8,5,6,3,4,6,7,3,8,6,4,7</div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                          </div>
                          <div className="card">
                              <div className="p-3 card-body">
                                  <div className="flex-wrap flex items-center justify-between row-gap-3">
                                      <h5>Ticket List</h5>
                                      <div className="flex-wrap flex items-center row-gap-3">
                                          <div className="me-2 dropdown">
                                              <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          										Priority
          									</a>
                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                  <li>
                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item">Priority</a>
                                                  </li>
                                                  <li>
                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item">High</a>
                                                  </li>
                                                  <li>
                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item">Low</a>
                                                  </li>
                                                  <li>
                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item">Medium</a>
                                                  </li>
                                              </ul>
                                          </div>
                                          <div className="me-2 dropdown">
                                              <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          										Select Status
          									</a>
                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                  <li>
                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item">Open</a>
                                                  </li>
                                                  <li>
                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item">On Hold</a>
                                                  </li>
                                                  <li>
                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item">Reopened</a>
                                                  </li>
                                              </ul>
                                          </div>
                                          <div className="dropdown">
                                              <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          										Sort By : Last 7 Days
          									</a>
                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                  <li>
                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item">Recently Added</a>
                                                  </li>
                                                  <li>
                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item">Ascending</a>
                                                  </li>
                                                  <li>
                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item">Desending</a>
                                                  </li>
                                                  <li>
                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item">Last Month</a>
                                                  </li>
                                                  <li>
                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item">Last 7 Days</a>
                                                  </li>
                                              </ul>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                          </div>
                          <div className="row">
                              <div className="col-xl-9 col-md-8">
                                  <div className="card">
                                      <div className="flex-wrap flex items-center justify-between card-header row-gap-3">
                                          <h5 className="text-blue-600 font-medium">IT Support</h5>
                                          <div className="flex items-center">
                                              <span className="inline-flex items-center badge badge-danger"><i className="me-1 ti ti-circle-filled fs-5"></i>High</span>
                                              
                                          </div>
                                      </div>
                                      <div className="card-body">
                                          <div>
                                              <span className="mb-2 badge badge-info rounded-pill">Tic - 001</span>
                                              <div className="mb-2 flex items-center">
                                                  <h5 className="me-2 font-semibold"><a href="/ticket-details">Laptop Issue</a></h5>
                                                  <span className="ms-1 flex items-center badge bg-outline-pink"><i className="me-1 ti ti-circle-filled fs-5"></i>Open</span>
                                              </div>
                                              <div className="flex-wrap flex items-center row-gap-2">
                                                  <p className="mb-0 me-2 flex items-center">
                                                      <img src="/assets/img/profiles/avatar-03.jpg" className="me-2 rounded-full avatar avatar-xs" alt="img" /> Assigned to <span className="ms-1 text-gray-900"> Edgar Hansel</span>
                                                  </p>
                                                  <p className="mb-0 me-2 flex items-center"><i className="me-1 ti ti-calendar-bolt"></i>Updated 10 hours ago</p>
                                                  <p className="mb-0 flex items-center"><i className="me-1 ti ti-message-share"></i>9 Comments</p>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                                  <div className="card">
                                      <div className="flex-wrap flex items-center justify-between card-header row-gap-3">
                                          <h5 className="text-blue-600 font-medium">IT Support</h5>
                                          <div className="flex items-center">
                                              <span className="inline-flex items-center badge badge-success"><i className="me-1 ti ti-circle-filled fs-5"></i>Low</span>
                                              
                                          </div>
                                      </div>
                                      <div className="card-body">
                                          <div>
                                              <span className="mb-2 badge badge-info rounded-pill">Tic - 002</span>
                                              <div className="mb-2 flex items-center">
                                                  <h5 className="me-2 font-semibold"><a href="/ticket-details">Payment Issue</a></h5>
                                                  <span className="ms-1 flex items-center badge bg-outline-warning"><i className="me-1 ti ti-circle-filled fs-5"></i>On Hold</span>
                                              </div>
                                              <div className="flex-wrap flex items-center row-gap-2">
                                                  <p className="mb-0 me-2 flex items-center">
                                                      <img src="/assets/img/profiles/avatar-01.jpg" className="me-2 rounded-full avatar avatar-xs" alt="img" /> Assigned to <span className="ms-1 text-gray-900">Ann Lynch</span>
                                                  </p>
                                                  <p className="mb-0 me-2 flex items-center"><i className="me-1 ti ti-calendar-bolt"></i>Updated 15 hours ago</p>
                                                  <p className="mb-0 flex items-center"><i className="me-1 ti ti-message-share"></i>9 Comments</p>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                                  <div className="card">
                                      <div className="flex-wrap flex items-center justify-between card-header row-gap-3">
                                          <h5 className="text-blue-600 font-medium">IT Support</h5>
                                          <div className="flex items-center">
                                              <span className="inline-flex items-center badge badge-warning"><i className="me-1 ti ti-circle-filled fs-5"></i>Medium</span>
                                              
                                          </div>
                                      </div>
                                      <div className="card-body">
                                          <div>
                                              <span className="mb-2 badge badge-info rounded-pill">Tic - 003</span>
                                              <div className="mb-2 flex items-center">
                                                  <h5 className="me-2 font-semibold"><a href="/ticket-details">Bug Report</a></h5>
                                                  <span className="ms-1 flex items-center badge bg-outline-purple"><i className="me-1 ti ti-circle-filled fs-5"></i>Reopened</span>
                                              </div>
                                              <div className="flex-wrap flex items-center row-gap-2">
                                                  <p className="mb-0 me-2 flex items-center">
                                                      <img src="/assets/img/profiles/avatar-06.jpg" className="me-2 rounded-full avatar avatar-xs" alt="img" /> Assigned to <span className="ms-1 text-gray-900">Juan Hermann</span>
                                                  </p>
                                                  <p className="mb-0 me-2 flex items-center"><i className="me-1 ti ti-calendar-bolt"></i>Updated 20 hours ago</p>
                                                  <p className="mb-0 flex items-center"><i className="me-1 ti ti-message-share"></i>9 Comments</p>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                                  <div className="card">
                                      <div className="flex-wrap flex items-center justify-between card-header row-gap-3">
                                          <h5 className="text-blue-600 font-medium">IT Support</h5>
                                          <div className="flex items-center">
                                              <span className="inline-flex items-center badge badge-success"><i className="me-1 ti ti-circle-filled fs-5"></i>Low</span>
                                          </div>
                                      </div>
                                      <div className="card-body">
                                          <div>
                                              <span className="mb-2 badge badge-info rounded-pill">Tic - 004</span>
                                              <div className="mb-2 flex items-center">
                                                  <h5 className="me-2 font-semibold"><a href="/ticket-details">Access Denied</a></h5>
                                                  <span className="ms-1 flex items-center badge bg-outline-pink"><i className="me-1 ti ti-circle-filled fs-5"></i>Open</span>
                                              </div>
                                              <div className="flex-wrap flex items-center row-gap-2">
                                                  <p className="mb-0 me-2 flex items-center">
                                                      <img src="/assets/img/profiles/avatar-05.jpg" className="me-2 rounded-full avatar avatar-xs" alt="img" /> Assigned to <span className="ms-1 text-gray-900">Jessie Otero</span>
                                                  </p>
                                                  <p className="mb-0 me-2 flex items-center"><i className="me-1 ti ti-calendar-bolt"></i>Updated 23 hours ago</p>
                                                  <p className="mb-0 flex items-center"><i className="me-1 ti ti-message-share"></i>9 Comments</p>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                                  <div className="text-center mb-4">
                                      <a href="#" className="btn btn-primary"><i className="me-1 ti ti-loader-3"></i>Load More</a>
                                  </div>
                              </div>
                              <div className="col-xl-3 col-md-4">
                                  <div className="card">
                                      <div className="card-header">
                                          <h4>Ticket Categories</h4>
                                      </div>
                                      <div className="p-0 card-body">
                                          <div className="flex flex-col">
                                              <div className="p-3 flex items-center justify-between border-b">
                                                  <a href="javascript:void(0);">Internet Issue</a>
                                                  <div className="flex items-center">
                                                      <span className="bg-gray-900 rounded-full badge badge-xs">0</span>
                                                  </div>
                                              </div>
                                              <div className="p-3 flex items-center justify-between border-b">
                                                  <a href="javascript:void(0);">Computer</a>
                                                  <div className="flex items-center">
                                                      <span className="bg-gray-900 rounded-full badge badge-xs">1</span>
                                                  </div>
                                              </div>
                                              <div className="p-3 flex items-center justify-between border-b">
                                                  <a href="javascript:void(0);">Redistribute</a>
                                                  <div className="flex items-center">
                                                      <span className="bg-gray-900 rounded-full badge badge-xs">0</span>
                                                  </div>
                                              </div>
                                              <div className="p-3 flex items-center justify-between border-b">
                                                  <a href="javascript:void(0);">Payment</a>
                                                  <div className="flex items-center">
                                                      <span className="bg-gray-900 rounded-full badge badge-xs">2</span>
                                                  </div>
                                              </div>
                                              <div className="p-3 flex items-center justify-between">
                                                  <a href="javascript:void(0);">Complaint</a>
                                                  <div className="flex items-center">
                                                      <span className="bg-gray-900 rounded-full badge badge-xs">1</span>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                                  <div className="card">
                                      <div className="card-header">
                                          <h4>Support Agents</h4>
                                      </div>
                                      <div className="p-0 card-body">
                                          <div className="flex flex-col">
                                              <div className="p-3 flex items-center justify-between border-b">
                                                  <span className="flex items-center">
          											<img src="/assets/img/profiles/avatar-01.jpg" className="me-2 rounded-full avatar avatar-xs" alt="img" />Edgar Hansel
          										</span>
                                                  <div className="flex items-center">
                                                      <span className="bg-gray-900 rounded-full badge badge-xs">0</span>
                                                  </div>
                                              </div>
                                              <div className="p-3 flex items-center justify-between border-b">
                                                  <span className="flex items-center">
          											<img src="/assets/img/profiles/avatar-02.jpg" className="me-2 rounded-full avatar avatar-xs" alt="img" />Ann Lynch
          										</span>
                                                  <div className="flex items-center">
                                                      <span className="bg-gray-900 rounded-full badge badge-xs">1</span>
                                                  </div>
                                              </div>
                                              <div className="p-3 flex items-center justify-between border-b">
                                                  <span className="flex items-center">
          											<img src="/assets/img/profiles/avatar-03.jpg" className="me-2 rounded-full avatar avatar-xs" alt="img" />Juan Hermann
          										</span>
                                                  <div className="flex items-center">
                                                      <span className="bg-gray-900 rounded-full badge badge-xs">0</span>
                                                  </div>
                                              </div>
                                              <div className="p-3 flex items-center justify-between">
                                                  <span className="flex items-center">
          											<img src="/assets/img/profiles/avatar-04.jpg" className="me-2 rounded-full avatar avatar-xs" alt="img" />Jessie Otero
          										</span>
                                                  <div className="flex items-center">
                                                      <span className="bg-gray-900 rounded-full badge badge-xs">2</span>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                          </div>
                      </div>
                      <div className="bg-white p-3 hidden sm:flex items-center justify-between border-t footer">
                          <p className="mb-0">2014 - 2025 &copy; SmartHR.</p>
                          <p>Designed &amp; Developed By <a href="javascript:void(0);" className="text-primary">Dreams</a></p>
                      </div>
        </div>
      </div>
    </MainWrapper>
  );
}
