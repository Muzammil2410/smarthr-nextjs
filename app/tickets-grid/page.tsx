import { MainWrapper } from "@/components/layout/main-wrapper";

export default function TicketsGridPage() {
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
                                          <li className="breadcrumb-item active" aria-current="page">Tickets Grid</li>
                                      </ol>
                                  </nav>
                              </div>
                              <div className="flex-wrap flex items-center my-xl-auto right-content">
                                  <div className="me-2 mb-2">
                                      <div className="border bg-white rounded p-1 me-2 flex items-center icon-list">
                                          <a href="/tickets" className="me-1 btn btn-icon btn-sm"><i className="ti ti-list-tree"></i></a>
                                          <a href="/tickets-grid" className="text-white bg-primary btn btn-icon btn-sm active"><i className="ti ti-layout-grid"></i></a>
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
                              <div className="col-xl-3 col-md-6">
                                  <div className="card">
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
                              <div className="col-xl-3 col-md-6">
                                  <div className="card">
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
                              <div className="col-xl-3 col-md-6">
                                  <div className="card">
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
                              <div className="col-xl-3 col-md-6">
                                  <div className="card">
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
                                      <h5>Ticket Grid</h5>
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
                              <div className="col-xl-3 col-lg-4 col-md-6">
                                  <div className="card">
                                      <div className="card-body">
                                          <div className="mb-2 flex justify-between items-start">
                                              <div className="form-check form-check-md">
                                                  <input className="form-check-input" type="checkbox" />
                                              </div>
                                              <div>
                                                  <a href="/ticket-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
                                                      <img src="/assets/img/users/user-49.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                  </a>
                                              </div>
                                              <div className="dropdown">
                                                  <button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                      <i className="ti ti-dots-vertical"></i>
                                                  </button>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_ticket"><i className="me-1 ti ti-edit"></i>Edit</a>
                                                      </li>
                                                      <li>
                                                          <a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                          </div>
                                          <div className="text-center mb-3">
                                              <h6 className="mb-1"><a href="/ticket-details">Laptop Issue</a></h6>
                                              <span className="text-xs font-medium badge bg-info-transparent">Tic - 001</span>
                                          </div>
                                          <div className="flex flex-col">
                                              <div className="mb-3 flex items-center justify-between">
                                                  <span>Category</span>
                                                  <h6 className="font-medium">Hardware Issues</h6>
                                              </div>
                                              <div className="mb-3 flex items-center justify-between">
                                                  <span>Status</span>
                                                  <span className="text-xs font-medium inline-flex items-center badge bg-pink-transparent">
          											<i className="me-1 ti ti-circle-filled fs-5"></i>Open
          										</span>
                                              </div>
                                              <div className="flex items-center justify-between">
                                                  <span>Priority</span>
                                                  <span className="text-xs font-medium inline-flex items-center badge bg-outline-secondary">
          											<i className="me-1 ti ti-circle-filled fs-5"></i>Low
          										</span>
                                              </div>
                                          </div>
                                          <div className="pt-3 mt-3 flex items-center justify-between border-t">
                                              <div>
                                                  <p className="mb-1 text-xs">Assigned To</p>
                                                  <div className="flex items-center">
                                                      <span className="me-2 avatar avatar-xs avatar-rounded">
          												<img src="/assets/img/profiles/avatar-05.jpg" alt="Img" />
          											</span>
                                                      <h6 className="font-normal">Edgar Hansel</h6>
                                                  </div>
                                              </div>
                                              <div className="flex items-center icons-social">
                                                  <a href="#" className="me-2 avatar avatar-rounded avatar-sm bg-primary-transparent"><i className="text-primary ti ti-message"></i></a>
                                                  <a href="#" className="bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-phone"></i></a>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-3 col-lg-4 col-md-6">
                                  <div className="card">
                                      <div className="card-body">
                                          <div className="mb-2 flex justify-between items-start">
                                              <div className="form-check form-check-md">
                                                  <input className="form-check-input" type="checkbox" />
                                              </div>
                                              <div>
                                                  <a href="/ticket-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
                                                      <img src="/assets/img/users/user-09.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                  </a>
                                              </div>
                                              <div className="dropdown">
                                                  <button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                      <i className="ti ti-dots-vertical"></i>
                                                  </button>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_ticket"><i className="me-1 ti ti-edit"></i>Edit</a>
                                                      </li>
                                                      <li>
                                                          <a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                          </div>
                                          <div className="text-center mb-3">
                                              <h6 className="mb-1"><a href="/ticket-details">Payment Issue</a></h6>
                                              <span className="text-xs font-medium badge bg-info-transparent">Tic - 002</span>
                                          </div>
                                          <div className="flex flex-col">
                                              <div className="mb-3 flex items-center justify-between">
                                                  <span>Category</span>
                                                  <h6 className="font-medium">Software Issues</h6>
                                              </div>
                                              <div className="mb-3 flex items-center justify-between">
                                                  <span>Status</span>
                                                  <span className="text-xs font-medium inline-flex items-center badge bg-pink-transparent">
          											<i className="me-1 ti ti-circle-filled fs-5"></i>Open
          										</span>
                                              </div>
                                              <div className="flex items-center justify-between">
                                                  <span>Priority</span>
                                                  <span className="text-xs font-medium inline-flex items-center badge bg-outline-danger">
          											<i className="me-1 ti ti-circle-filled fs-5"></i>High
          										</span>
                                              </div>
                                          </div>
                                          <div className="pt-3 mt-3 flex items-center justify-between border-t">
                                              <div>
                                                  <p className="mb-1 text-xs">Assigned To</p>
                                                  <div className="flex items-center">
                                                      <span className="me-2 avatar avatar-xs avatar-rounded">
          												<img src="/assets/img/profiles/avatar-05.jpg" alt="Img" />
          											</span>
                                                      <h6 className="font-normal">Edgar Hansel</h6>
                                                  </div>
                                              </div>
                                              <div className="flex items-center icons-social">
                                                  <a href="#" className="me-2 avatar avatar-rounded avatar-sm bg-primary-transparent"><i className="text-primary ti ti-message"></i></a>
                                                  <a href="#" className="bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-phone"></i></a>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-3 col-lg-4 col-md-6">
                                  <div className="card">
                                      <div className="card-body">
                                          <div className="mb-2 flex justify-between items-start">
                                              <div className="form-check form-check-md">
                                                  <input className="form-check-input" type="checkbox" />
                                              </div>
                                              <div>
                                                  <a href="/ticket-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
                                                      <img src="/assets/img/users/user-01.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                  </a>
                                              </div>
                                              <div className="dropdown">
                                                  <button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                      <i className="ti ti-dots-vertical"></i>
                                                  </button>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_ticket"><i className="me-1 ti ti-edit"></i>Edit</a>
                                                      </li>
                                                      <li>
                                                          <a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                          </div>
                                          <div className="text-center mb-3">
                                              <h6 className="mb-1"><a href="/ticket-details">Bug Report</a></h6>
                                              <span className="text-xs font-medium badge bg-info-transparent">Tic - 003</span>
                                          </div>
                                          <div className="flex flex-col">
                                              <div className="mb-3 flex items-center justify-between">
                                                  <span>Category</span>
                                                  <h6 className="font-medium">IT Support</h6>
                                              </div>
                                              <div className="mb-3 flex items-center justify-between">
                                                  <span>Status</span>
                                                  <span className="text-xs font-medium inline-flex items-center badge bg-pink-transparent">
          											<i className="me-1 ti ti-circle-filled fs-5"></i>Open
          										</span>
                                              </div>
                                              <div className="flex items-center justify-between">
                                                  <span>Priority</span>
                                                  <span className="text-xs font-medium inline-flex items-center badge bg-outline-danger">
          											<i className="me-1 ti ti-circle-filled fs-5"></i>High
          										</span>
                                              </div>
                                          </div>
                                          <div className="pt-3 mt-3 flex items-center justify-between border-t">
                                              <div>
                                                  <p className="mb-1 text-xs">Assigned To</p>
                                                  <div className="flex items-center">
                                                      <span className="me-2 avatar avatar-xs avatar-rounded">
          												<img src="/assets/img/profiles/avatar-05.jpg" alt="Img" />
          											</span>
                                                      <h6 className="font-normal">Edgar Hansel</h6>
                                                  </div>
                                              </div>
                                              <div className="flex items-center icons-social">
                                                  <a href="#" className="me-2 avatar avatar-rounded avatar-sm bg-primary-transparent"><i className="text-primary ti ti-message"></i></a>
                                                  <a href="#" className="bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-phone"></i></a>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-3 col-lg-4 col-md-6">
                                  <div className="card">
                                      <div className="card-body">
                                          <div className="mb-2 flex justify-between items-start">
                                              <div className="form-check form-check-md">
                                                  <input className="form-check-input" type="checkbox" />
                                              </div>
                                              <div>
                                                  <a href="/ticket-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
                                                      <img src="/assets/img/users/user-33.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                  </a>
                                              </div>
                                              <div className="dropdown">
                                                  <button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                      <i className="ti ti-dots-vertical"></i>
                                                  </button>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_ticket"><i className="me-1 ti ti-edit"></i>Edit</a>
                                                      </li>
                                                      <li>
                                                          <a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                          </div>
                                          <div className="text-center mb-3">
                                              <h6 className="mb-1"><a href="/ticket-details">Access Denied</a></h6>
                                              <span className="text-xs font-medium badge bg-info-transparent">Tic - 004</span>
                                          </div>
                                          <div className="flex flex-col">
                                              <div className="mb-3 flex items-center justify-between">
                                                  <span>Category</span>
                                                  <h6 className="font-medium">IT Support</h6>
                                              </div>
                                              <div className="mb-3 flex items-center justify-between">
                                                  <span>Status</span>
                                                  <span className="text-xs font-medium inline-flex items-center badge bg-pink-transparent">
          											<i className="me-1 ti ti-circle-filled fs-5"></i>Open
          										</span>
                                              </div>
                                              <div className="flex items-center justify-between">
                                                  <span>Priority</span>
                                                  <span className="text-xs font-medium inline-flex items-center badge bg-outline-danger">
          											<i className="me-1 ti ti-circle-filled fs-5"></i>High
          										</span>
                                              </div>
                                          </div>
                                          <div className="pt-3 mt-3 flex items-center justify-between border-t">
                                              <div>
                                                  <p className="mb-1 text-xs">Assigned To</p>
                                                  <div className="flex items-center">
                                                      <span className="me-2 avatar avatar-xs avatar-rounded">
          												<img src="/assets/img/profiles/avatar-05.jpg" alt="Img" />
          											</span>
                                                      <h6 className="font-normal">Edgar Hansel</h6>
                                                  </div>
                                              </div>
                                              <div className="flex items-center icons-social">
                                                  <a href="#" className="me-2 avatar avatar-rounded avatar-sm bg-primary-transparent"><i className="text-primary ti ti-message"></i></a>
                                                  <a href="#" className="bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-phone"></i></a>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-3 col-lg-4 col-md-6">
                                  <div className="card">
                                      <div className="card-body">
                                          <div className="mb-2 flex justify-between items-start">
                                              <div className="form-check form-check-md">
                                                  <input className="form-check-input" type="checkbox" />
                                              </div>
                                              <div>
                                                  <a href="/ticket-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
                                                      <img src="/assets/img/users/user-34.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                  </a>
                                              </div>
                                              <div className="dropdown">
                                                  <button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                      <i className="ti ti-dots-vertical"></i>
                                                  </button>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_ticket"><i className="me-1 ti ti-edit"></i>Edit</a>
                                                      </li>
                                                      <li>
                                                          <a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                          </div>
                                          <div className="text-center mb-3">
                                              <h6 className="mb-1"><a href="/ticket-details">Display Glitch</a></h6>
                                              <span className="text-xs font-medium badge bg-info-transparent">Tic - 005</span>
                                          </div>
                                          <div className="flex flex-col">
                                              <div className="mb-3 flex items-center justify-between">
                                                  <span>Category</span>
                                                  <h6 className="font-medium">Hardware Issues</h6>
                                              </div>
                                              <div className="mb-3 flex items-center justify-between">
                                                  <span>Status</span>
                                                  <span className="text-xs font-medium inline-flex items-center badge bg-pink-transparent">
          											<i className="me-1 ti ti-circle-filled fs-5"></i>Open
          										</span>
                                              </div>
                                              <div className="flex items-center justify-between">
                                                  <span>Priority</span>
                                                  <span className="text-xs font-medium inline-flex items-center badge bg-outline-danger">
          											<i className="me-1 ti ti-circle-filled fs-5"></i>High
          										</span>
                                              </div>
                                          </div>
                                          <div className="pt-3 mt-3 flex items-center justify-between border-t">
                                              <div>
                                                  <p className="mb-1 text-xs">Assigned To</p>
                                                  <div className="flex items-center">
                                                      <span className="me-2 avatar avatar-xs avatar-rounded">
          												<img src="/assets/img/profiles/avatar-05.jpg" alt="Img" />
          											</span>
                                                      <h6 className="font-normal">Edgar Hansel</h6>
                                                  </div>
                                              </div>
                                              <div className="flex items-center icons-social">
                                                  <a href="#" className="me-2 avatar avatar-rounded avatar-sm bg-primary-transparent"><i className="text-primary ti ti-message"></i></a>
                                                  <a href="#" className="bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-phone"></i></a>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-3 col-lg-4 col-md-6">
                                  <div className="card">
                                      <div className="card-body">
                                          <div className="mb-2 flex justify-between items-start">
                                              <div className="form-check form-check-md">
                                                  <input className="form-check-input" type="checkbox" />
                                              </div>
                                              <div>
                                                  <a href="/ticket-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
                                                      <img src="/assets/img/users/user-02.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                  </a>
                                              </div>
                                              <div className="dropdown">
                                                  <button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                      <i className="ti ti-dots-vertical"></i>
                                                  </button>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_ticket"><i className="me-1 ti ti-edit"></i>Edit</a>
                                                      </li>
                                                      <li>
                                                          <a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                          </div>
                                          <div className="text-center mb-3">
                                              <h6 className="mb-1"><a href="/ticket-details">Security Alert</a></h6>
                                              <span className="text-xs font-medium badge bg-info-transparent">Tic - 006</span>
                                          </div>
                                          <div className="flex flex-col">
                                              <div className="mb-3 flex items-center justify-between">
                                                  <span>Category</span>
                                                  <h6 className="font-medium">IT Support</h6>
                                              </div>
                                              <div className="mb-3 flex items-center justify-between">
                                                  <span>Status</span>
                                                  <span className="text-xs font-medium inline-flex items-center badge bg-pink-transparent">
          											<i className="me-1 ti ti-circle-filled fs-5"></i>Open
          										</span>
                                              </div>
                                              <div className="flex items-center justify-between">
                                                  <span>Priority</span>
                                                  <span className="text-xs font-medium inline-flex items-center badge bg-outline-danger">
          											<i className="me-1 ti ti-circle-filled fs-5"></i>High
          										</span>
                                              </div>
                                          </div>
                                          <div className="pt-3 mt-3 flex items-center justify-between border-t">
                                              <div>
                                                  <p className="mb-1 text-xs">Assigned To</p>
                                                  <div className="flex items-center">
                                                      <span className="me-2 avatar avatar-xs avatar-rounded">
          												<img src="/assets/img/profiles/avatar-05.jpg" alt="Img" />
          											</span>
                                                      <h6 className="font-normal">Edgar Hansel</h6>
                                                  </div>
                                              </div>
                                              <div className="flex items-center icons-social">
                                                  <a href="#" className="me-2 avatar avatar-rounded avatar-sm bg-primary-transparent"><i className="text-primary ti ti-message"></i></a>
                                                  <a href="#" className="bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-phone"></i></a>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-3 col-lg-4 col-md-6">
                                  <div className="card">
                                      <div className="card-body">
                                          <div className="mb-2 flex justify-between items-start">
                                              <div className="form-check form-check-md">
                                                  <input className="form-check-input" type="checkbox" />
                                              </div>
                                              <div>
                                                  <a href="/ticket-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
                                                      <img src="/assets/img/users/user-35.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                  </a>
                                              </div>
                                              <div className="dropdown">
                                                  <button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                      <i className="ti ti-dots-vertical"></i>
                                                  </button>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_ticket"><i className="me-1 ti ti-edit"></i>Edit</a>
                                                      </li>
                                                      <li>
                                                          <a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                          </div>
                                          <div className="text-center mb-3">
                                              <h6 className="mb-1"><a href="/ticket-details">Connectivity Issue</a></h6>
                                              <span className="text-xs font-medium badge bg-info-transparent">Tic - 007</span>
                                          </div>
                                          <div className="flex flex-col">
                                              <div className="mb-3 flex items-center justify-between">
                                                  <span>Category</span>
                                                  <h6 className="font-medium">Connectivity</h6>
                                              </div>
                                              <div className="mb-3 flex items-center justify-between">
                                                  <span>Status</span>
                                                  <span className="text-xs font-medium inline-flex items-center badge bg-pink-transparent">
          											<i className="me-1 ti ti-circle-filled fs-5"></i>Open
          										</span>
                                              </div>
                                              <div className="flex items-center justify-between">
                                                  <span>Priority</span>
                                                  <span className="text-xs font-medium inline-flex items-center badge bg-outline-danger">
          											<i className="me-1 ti ti-circle-filled fs-5"></i>High
          										</span>
                                              </div>
                                          </div>
                                          <div className="pt-3 mt-3 flex items-center justify-between border-t">
                                              <div>
                                                  <p className="mb-1 text-xs">Assigned To</p>
                                                  <div className="flex items-center">
                                                      <span className="me-2 avatar avatar-xs avatar-rounded">
          												<img src="/assets/img/profiles/avatar-05.jpg" alt="Img" />
          											</span>
                                                      <h6 className="font-normal">Edgar Hansel</h6>
                                                  </div>
                                              </div>
                                              <div className="flex items-center icons-social">
                                                  <a href="#" className="me-2 avatar avatar-rounded avatar-sm bg-primary-transparent"><i className="text-primary ti ti-message"></i></a>
                                                  <a href="#" className="bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-phone"></i></a>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-3 col-lg-4 col-md-6">
                                  <div className="card">
                                      <div className="card-body">
                                          <div className="mb-2 flex justify-between items-start">
                                              <div className="form-check form-check-md">
                                                  <input className="form-check-input" type="checkbox" />
                                              </div>
                                              <div>
                                                  <a href="/ticket-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
                                                      <img src="/assets/img/users/user-36.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                  </a>
                                              </div>
                                              <div className="dropdown">
                                                  <button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                      <i className="ti ti-dots-vertical"></i>
                                                  </button>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_ticket"><i className="me-1 ti ti-edit"></i>Edit</a>
                                                      </li>
                                                      <li>
                                                          <a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                          </div>
                                          <div className="text-center mb-3">
                                              <h6 className="mb-1"><a href="/ticket-details">Update Error</a></h6>
                                              <span className="text-xs font-medium badge bg-info-transparent">Tic - 008</span>
                                          </div>
                                          <div className="flex flex-col">
                                              <div className="mb-3 flex items-center justify-between">
                                                  <span>Category</span>
                                                  <h6 className="font-medium">IT Support</h6>
                                              </div>
                                              <div className="mb-3 flex items-center justify-between">
                                                  <span>Status</span>
                                                  <span className="text-xs font-medium inline-flex items-center badge bg-pink-transparent">
          											<i className="me-1 ti ti-circle-filled fs-5"></i>Open
          										</span>
                                              </div>
                                              <div className="flex items-center justify-between">
                                                  <span>Priority</span>
                                                  <span className="text-xs font-medium inline-flex items-center badge bg-outline-danger">
          											<i className="me-1 ti ti-circle-filled fs-5"></i>High
          										</span>
                                              </div>
                                          </div>
                                          <div className="pt-3 mt-3 flex items-center justify-between border-t">
                                              <div>
                                                  <p className="mb-1 text-xs">Assigned To</p>
                                                  <div className="flex items-center">
                                                      <span className="me-2 avatar avatar-xs avatar-rounded">
          												<img src="/assets/img/profiles/avatar-05.jpg" alt="Img" />
          											</span>
                                                      <h6 className="font-normal">Edgar Hansel</h6>
                                                  </div>
                                              </div>
                                              <div className="flex items-center icons-social">
                                                  <a href="#" className="me-2 avatar avatar-rounded avatar-sm bg-primary-transparent"><i className="text-primary ti ti-message"></i></a>
                                                  <a href="#" className="bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-phone"></i></a>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-3 col-lg-4 col-md-6">
                                  <div className="card">
                                      <div className="card-body">
                                          <div className="mb-2 flex justify-between items-start">
                                              <div className="form-check form-check-md">
                                                  <input className="form-check-input" type="checkbox" />
                                              </div>
                                              <div>
                                                  <a href="/ticket-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
                                                      <img src="/assets/img/users/user-37.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                  </a>
                                              </div>
                                              <div className="dropdown">
                                                  <button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                      <i className="ti ti-dots-vertical"></i>
                                                  </button>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_ticket"><i className="me-1 ti ti-edit"></i>Edit</a>
                                                      </li>
                                                      <li>
                                                          <a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                          </div>
                                          <div className="text-center mb-3">
                                              <h6 className="mb-1"><a href="/ticket-details">Login Failure</a></h6>
                                              <span className="text-xs font-medium badge bg-info-transparent">Tic - 009</span>
                                          </div>
                                          <div className="flex flex-col">
                                              <div className="mb-3 flex items-center justify-between">
                                                  <span>Category</span>
                                                  <h6 className="font-medium">IT Support</h6>
                                              </div>
                                              <div className="mb-3 flex items-center justify-between">
                                                  <span>Status</span>
                                                  <span className="text-xs font-medium inline-flex items-center badge bg-pink-transparent">
          											<i className="me-1 ti ti-circle-filled fs-5"></i>Open
          										</span>
                                              </div>
                                              <div className="flex items-center justify-between">
                                                  <span>Priority</span>
                                                  <span className="text-xs font-medium inline-flex items-center badge bg-outline-danger">
          											<i className="me-1 ti ti-circle-filled fs-5"></i>High
          										</span>
                                              </div>
                                          </div>
                                          <div className="pt-3 mt-3 flex items-center justify-between border-t">
                                              <div>
                                                  <p className="mb-1 text-xs">Assigned To</p>
                                                  <div className="flex items-center">
                                                      <span className="me-2 avatar avatar-xs avatar-rounded">
          												<img src="/assets/img/profiles/avatar-05.jpg" alt="Img" />
          											</span>
                                                      <h6 className="font-normal">Edgar Hansel</h6>
                                                  </div>
                                              </div>
                                              <div className="flex items-center icons-social">
                                                  <a href="#" className="me-2 avatar avatar-rounded avatar-sm bg-primary-transparent"><i className="text-primary ti ti-message"></i></a>
                                                  <a href="#" className="bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-phone"></i></a>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-3 col-lg-4 col-md-6">
                                  <div className="card">
                                      <div className="card-body">
                                          <div className="mb-2 flex justify-between items-start">
                                              <div className="form-check form-check-md">
                                                  <input className="form-check-input" type="checkbox" />
                                              </div>
                                              <div>
                                                  <a href="/ticket-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
                                                      <img src="/assets/img/users/user-38.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                  </a>
                                              </div>
                                              <div className="dropdown">
                                                  <button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                      <i className="ti ti-dots-vertical"></i>
                                                  </button>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_ticket"><i className="me-1 ti ti-edit"></i>Edit</a>
                                                      </li>
                                                      <li>
                                                          <a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                          </div>
                                          <div className="text-center mb-3">
                                              <h6 className="mb-1"><a href="/ticket-details">Server Timeout</a></h6>
                                              <span className="text-xs font-medium badge bg-info-transparent">Tic - 010</span>
                                          </div>
                                          <div className="flex flex-col">
                                              <div className="mb-3 flex items-center justify-between">
                                                  <span>Category</span>
                                                  <h6 className="font-medium">Connectivity</h6>
                                              </div>
                                              <div className="mb-3 flex items-center justify-between">
                                                  <span>Status</span>
                                                  <span className="text-xs font-medium inline-flex items-center badge bg-pink-transparent">
          											<i className="me-1 ti ti-circle-filled fs-5"></i>Open
          										</span>
                                              </div>
                                              <div className="flex items-center justify-between">
                                                  <span>Priority</span>
                                                  <span className="text-xs font-medium inline-flex items-center badge bg-outline-danger">
          											<i className="me-1 ti ti-circle-filled fs-5"></i>High
          										</span>
                                              </div>
                                          </div>
                                          <div className="pt-3 mt-3 flex items-center justify-between border-t">
                                              <div>
                                                  <p className="mb-1 text-xs">Assigned To</p>
                                                  <div className="flex items-center">
                                                      <span className="me-2 avatar avatar-xs avatar-rounded">
          												<img src="/assets/img/profiles/avatar-05.jpg" alt="Img" />
          											</span>
                                                      <h6 className="font-normal">Edgar Hansel</h6>
                                                  </div>
                                              </div>
                                              <div className="flex items-center icons-social">
                                                  <a href="#" className="me-2 avatar avatar-rounded avatar-sm bg-primary-transparent"><i className="text-primary ti ti-message"></i></a>
                                                  <a href="#" className="bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-phone"></i></a>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-3 col-lg-4 col-md-6">
                                  <div className="card">
                                      <div className="card-body">
                                          <div className="mb-2 flex justify-between items-start">
                                              <div className="form-check form-check-md">
                                                  <input className="form-check-input" type="checkbox" />
                                              </div>
                                              <div>
                                                  <a href="/ticket-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
                                                      <img src="/assets/img/users/user-30.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                  </a>
                                              </div>
                                              <div className="dropdown">
                                                  <button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                      <i className="ti ti-dots-vertical"></i>
                                                  </button>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_ticket"><i className="me-1 ti ti-edit"></i>Edit</a>
                                                      </li>
                                                      <li>
                                                          <a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                          </div>
                                          <div className="text-center mb-3">
                                              <h6 className="mb-1"><a href="/ticket-details">Email Client Setup</a></h6>
                                              <span className="text-xs font-medium badge bg-info-transparent">Tic - 011</span>
                                          </div>
                                          <div className="flex flex-col">
                                              <div className="mb-3 flex items-center justify-between">
                                                  <span>Category</span>
                                                  <h6 className="font-medium">IT Support</h6>
                                              </div>
                                              <div className="mb-3 flex items-center justify-between">
                                                  <span>Status</span>
                                                  <span className="text-xs font-medium inline-flex items-center badge bg-pink-transparent">
          											<i className="me-1 ti ti-circle-filled fs-5"></i>Open
          										</span>
                                              </div>
                                              <div className="flex items-center justify-between">
                                                  <span>Priority</span>
                                                  <span className="text-xs font-medium inline-flex items-center badge bg-outline-danger">
          											<i className="me-1 ti ti-circle-filled fs-5"></i>High
          										</span>
                                              </div>
                                          </div>
                                          <div className="pt-3 mt-3 flex items-center justify-between border-t">
                                              <div>
                                                  <p className="mb-1 text-xs">Assigned To</p>
                                                  <div className="flex items-center">
                                                      <span className="me-2 avatar avatar-xs avatar-rounded">
          												<img src="/assets/img/profiles/avatar-05.jpg" alt="Img" />
          											</span>
                                                      <h6 className="font-normal">Edgar Hansel</h6>
                                                  </div>
                                              </div>
                                              <div className="flex items-center icons-social">
                                                  <a href="#" className="me-2 avatar avatar-rounded avatar-sm bg-primary-transparent"><i className="text-primary ti ti-message"></i></a>
                                                  <a href="#" className="bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-phone"></i></a>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-3 col-lg-4 col-md-6">
                                  <div className="card">
                                      <div className="card-body">
                                          <div className="mb-2 flex justify-between items-start">
                                              <div className="form-check form-check-md">
                                                  <input className="form-check-input" type="checkbox" />
                                              </div>
                                              <div>
                                                  <a href="/ticket-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
                                                      <img src="/assets/img/users/user-56.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                  </a>
                                              </div>
                                              <div className="dropdown">
                                                  <button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                      <i className="ti ti-dots-vertical"></i>
                                                  </button>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_ticket"><i className="me-1 ti ti-edit"></i>Edit</a>
                                                      </li>
                                                      <li>
                                                          <a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                          </div>
                                          <div className="text-center mb-3">
                                              <h6 className="mb-1"><a href="/ticket-details">Application Crashing</a></h6>
                                              <span className="text-xs font-medium badge bg-info-transparent">Tic - 012</span>
                                          </div>
                                          <div className="flex flex-col">
                                              <div className="mb-3 flex items-center justify-between">
                                                  <span>Category</span>
                                                  <h6 className="font-medium">Software Issues</h6>
                                              </div>
                                              <div className="mb-3 flex items-center justify-between">
                                                  <span>Status</span>
                                                  <span className="text-xs font-medium inline-flex items-center badge bg-pink-transparent">
          											<i className="me-1 ti ti-circle-filled fs-5"></i>Open
          										</span>
                                              </div>
                                              <div className="flex items-center justify-between">
                                                  <span>Priority</span>
                                                  <span className="text-xs font-medium inline-flex items-center badge bg-outline-danger">
          											<i className="me-1 ti ti-circle-filled fs-5"></i>High
          										</span>
                                              </div>
                                          </div>
                                          <div className="pt-3 mt-3 flex items-center justify-between border-t">
                                              <div>
                                                  <p className="mb-1 text-xs">Assigned To</p>
                                                  <div className="flex items-center">
                                                      <span className="me-2 avatar avatar-xs avatar-rounded">
          												<img src="/assets/img/profiles/avatar-05.jpg" alt="Img" />
          											</span>
                                                      <h6 className="font-normal">Edgar Hansel</h6>
                                                  </div>
                                              </div>
                                              <div className="flex items-center icons-social">
                                                  <a href="#" className="me-2 avatar avatar-rounded avatar-sm bg-primary-transparent"><i className="text-primary ti ti-message"></i></a>
                                                  <a href="#" className="bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-phone"></i></a>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-md-12">
                                  <div className="text-center mb-4">
                                      <a href="#" className="btn btn-primary"><i className="me-1 ti ti-loader-3"></i>Load More</a>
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
