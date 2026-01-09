import { MainWrapper } from "@/components/layout/main-wrapper";

export default function TaskReportPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
                          
                          <div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
                              <div className="my-auto mb-2">
                                  <h2 className="mb-1">Task Report</h2>
                                  <nav>
                                      <ol className="mb-0 breadcrumb">
                                          <li className="breadcrumb-item">
                                              <a href="/dashboard"><i className="ti ti-smart-home"></i></a>
                                          </li>
                                          <li className="breadcrumb-item">
                                              HR
                                          </li>
                                          <li className="breadcrumb-item active" aria-current="page">Task Report</li>
                                      </ol>
                                  </nav>
                              </div>
                              <div className="flex-wrap flex items-center my-xl-auto right-content">
                                  <div className="mb-2">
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
                                  <div className="ms-2 head-icons">
                                      <a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
                                          <i className="ti ti-chevrons-up"></i>
                                      </a>
                                  </div>
                              </div>
                          </div>
                          
          
                          <div className="row">
          
                              
                              <div className="flex col-lg-6 col-md-6">
                                  <div className="flex-1 row">
                                      <div className="flex col-lg-6 col-md-6">
                                          <div className="flex-1 card">
                                              <div className="card-body">
                                                  <div className="items-center row">
                                                      <div className="col-8">
                                                          <div>
                                                              <span className="mb-1 text-sm font-normal truncate">Total Tasks</span>
                                                              <h5>800</h5>
                                                          </div>
                                                      </div>
                                                      <div className="col-4">
                                                          <p className="data-attributes">
                                                              <span data-peity='{ "fill": ["#F26522", "rgba(67, 87, 133, .09)"], "innerRadius": 16, "radius": 32 }'>6/7</span>
                                                          </p>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="flex col-lg-6 col-md-6">
                                          <div className="flex-1 card">
                                              <div className="card-body">
                                                  <div className="items-center row">
                                                      <div className="col-8">
                                                          <div>
                                                              <span className="mb-1 text-sm font-normal truncate">Total Tasks</span>
                                                              <h5>800</h5>
                                                          </div>
                                                      </div>
                                                      <div className="col-4">
                                                          <p className="data-attributes">
                                                              <span data-peity='{ "fill": ["#03C95A", "rgba(67, 87, 133, .09)"], "innerRadius": 16, "radius": 32 }'>4/7</span>
                                                          </p>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="flex col-lg-6 col-md-6">
                                          <div className="flex-1 card">
                                              <div className="card-body">
                                                  <div className="items-center row">
                                                      <div className="col-8">
                                                          <div>
                                                              <span className="mb-1 text-sm font-normal truncate">Total Tasks</span>
                                                              <h5>800</h5>
                                                          </div>
                                                      </div>
                                                      <div className="col-4">
                                                          <p className="data-attributes">
                                                              <span data-peity='{ "fill": ["#FD3995", "rgba(67, 87, 133, .09)"], "innerRadius": 16, "radius": 32 }'>2/7</span>
                                                          </p>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="flex col-lg-6 col-md-6">
                                          <div className="flex-1 card">
                                              <div className="card-body">
                                                  <div className="items-center row">
                                                      <div className="col-8">
                                                          <div>
                                                              <span className="mb-1 text-sm font-normal truncate">Total Tasks</span>
                                                              <h5>800</h5>
                                                          </div>
                                                      </div>
                                                      <div className="col-4">
                                                          <p className="data-attributes">
                                                              <span data-peity='{ "fill": ["#0DCAF0", "rgba(67, 87, 133, .09)"], "innerRadius": 16, "radius": 32 }'>1/7</span>
                                                          </p>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              
          
                              
                              <div className="flex col-lg-6 col-md-6">
                                  <div className="flex-1 card">
                                      <div className="border-0 card-header">
                                          <div className="flex-wrap flex justify-between items-center">
                                              <div className="flex items-center">
                                                  <span className="me-2"><i className="text-red-600 ti ti-chart-pie"></i></span>
                                                  <h5>Tasks</h5>
                                              </div>
                                              <div className="dropdown">
                                                  <a href="javascript:void(0);" className="text-xs inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          											Office Management App
          										</a>
                                                  <ul className="p-2 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">PRO-001</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">PRO-002</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">PRO-004</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="pt-0 card-body">
                                          <div className="items-center row">
                                              <div className="flex items-center justify-center col-md-6">
                                                  <div className="relative payment-total">
                                                      <div id="task-reports"></div>
                                                      <div className="task-total-content">
                                                          <p className="mb-0 text-base font-normal">Pending</p>
                                                          <span className="font-bold display-3 fs-24 text-skyblue">30%</span>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="col-md-6">
                                                  <div className="row gy-4">
                                                      <div className="col-md-6">
                                                          <div className="flex task-report-icons">
                                                              <span className="me-2"><i className="text-green-600 ti ti-arrow-badge-right-filled"></i></span>
                                                              <h6 className="text-base">Completed <span className="text-sm font-normal">40%</span></h6>
                                                          </div>
                                                      </div>
                                                      <div className="col-md-6">
                                                          <div className="flex task-report-icons">
                                                              <span className="me-2"><i className="ti ti-arrow-badge-right-filled text-skyblue"></i></span>
                                                              <h6 className="text-base">Pending <span className="text-sm font-normal">30 %</span></h6>
                                                          </div>
                                                      </div>
                                                      <div className="col-md-6">
                                                          <div className="flex task-report-icons">
                                                              <span className="me-2"><i className="text-yellow-600 ti ti-arrow-badge-right-filled"></i></span>
                                                              <h6 className="text-base">Inprogress  <span className="text-sm font-normal">20 %</span></h6>
                                                          </div>
                                                      </div>
                                                      <div className="col-md-6">
                                                          <div className="flex task-report-icons">
                                                              <span className="me-2"><i className="ti ti-arrow-badge-right-filled text-purple"></i></span>
                                                              <h6 className="text-base">On Hold <span className="text-sm font-normal">10 %</span></h6>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              
                          </div>
                          <div className="card">
                              <div className="flex-wrap flex items-center justify-between card-header row-gap-3">
                                  <h5>Tasks List</h5>
                                  <div className="flex-wrap flex items-center my-xl-auto right-content row-gap-3">
                                      <div className="me-3">
                                          <div className="relative input-icon-end">
                                              <input type="text" className="form-control date-range bookingrange" placeholder="dd/mm/yyyy - dd/mm/yyyy" />
                                              <span className="input-icon-addon">
          										<i className="ti ti-chevron-down"></i>
          									</span>
                                          </div>
                                      </div>
                                      <div className="me-3 dropdown">
                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									Select Priority
          								</a>
                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                              <li>
                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Low</a>
                                              </li>
                                              <li>
                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Medium</a>
                                              </li>
                                              <li>
                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">High</a>
                                              </li>
                                          </ul>
                                      </div>
                                      <div className="me-3 dropdown">
                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									Select Status
          								</a>
                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                              <li>
                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Active</a>
                                              </li>
                                              <li>
                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Inactive</a>
                                              </li>
                                          </ul>
                                      </div>
                                      <div className="dropdown">
                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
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
                              <div className="p-0 card-body">
                                  <div className="custom-datatable-filter table-responsive">
                                      <table className="table datatable">
                                          <thead className="thead-light">
                                              <tr>
                                                  <th className="no-sort">
                                                      <div className="form-check form-check-md">
                                                          <input className="form-check-input" type="checkbox" id="select-all" />
                                                      </div>
                                                  </th>
                                                  <th>Task Name</th>
                                                  <th>Project Name</th>
                                                  <th>Created Date</th>
                                                  <th>Due Date</th>
                                                  <th>Priority</th>
                                                  <th>Status</th>
                                              </tr>
                                          </thead>
                                          <tbody>
                                              <tr>
                                                  <td>
                                                      <div className="form-check form-check-md">
                                                          <input className="form-check-input" type="checkbox" />
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <div className="flex items-center file-name-icon">
                                                          <h6 className="font-medium"><a href="#">Patient Appointment Booking</a></h6>
                                                      </div>
                                                  </td>
                                                  <td>
                                                      Hospital Administration
                                                  </td>
                                                  <td>
                                                      14 Jan 2024
                                                  </td>
                                                  <td>
                                                      15 Jan 2024
                                                  </td>
                                                  <td>
                                                      <span className="badge badge-success-transparent"><i className="me-1 ti ti-point-filled"></i>Low</span>
                                                  </td>
                                                  <td>
                                                      <span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Completed
          											</span>
                                                  </td>
                                              </tr>
                                              <tr>
                                                  <td>
                                                      <div className="form-check form-check-md">
                                                          <input className="form-check-input" type="checkbox" />
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <div className="flex items-center file-name-icon">
                                                          <h6 className="font-medium"><a href="#">Payment Gateway</a></h6>
                                                      </div>
                                                  </td>
                                                  <td>
                                                      Educational Platform
                                                  </td>
                                                  <td>
                                                      21 Jan 2024
                                                  </td>
                                                  <td>
                                                      25 Jan 2024
                                                  </td>
                                                  <td>
                                                      <span className="badge badge-warning-transparent"><i className="me-1 ti ti-point-filled"></i>Medium</span>
                                                  </td>
                                                  <td>
                                                      <span className="inline-flex items-center badge badge-purple badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Inprogress
          											</span>
                                                  </td>
                                              </tr>
                                              <tr>
                                                  <td>
                                                      <div className="form-check form-check-md">
                                                          <input className="form-check-input" type="checkbox" />
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <div className="flex items-center file-name-icon">
                                                          <h6 className="font-medium"><a href="#">Doctor available module</a></h6>
                                                      </div>
                                                  </td>
                                                  <td>
                                                      Clinic Management
                                                  </td>
                                                  <td>
                                                      20 Feb 2024
                                                  </td>
                                                  <td>
                                                      22 Feb 2024
                                                  </td>
                                                  <td>
                                                      <span className="badge badge-danger-transparent"><i className="me-1 ti ti-point-filled"></i>High</span>
                                                  </td>
                                                  <td>
                                                      <span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Completed
          											</span>
                                                  </td>
                                              </tr>
                                              <tr>
                                                  <td>
                                                      <div className="form-check form-check-md">
                                                          <input className="form-check-input" type="checkbox" />
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <div className="flex items-center file-name-icon">
                                                          <h6 className="font-medium"><a href="#">Video Conferencing Module</a></h6>
                                                      </div>
                                                  </td>
                                                  <td>
                                                      Chat & Call Mobile App
                                                  </td>
                                                  <td>
                                                      15 Mar 2024
                                                  </td>
                                                  <td>
                                                      17 Mar 2024
                                                  </td>
                                                  <td>
                                                      <span className="badge badge-success-transparent"><i className="me-1 ti ti-point-filled"></i>Low</span>
                                                  </td>
                                                  <td>
                                                      <span className="inline-flex items-center badge badge-warning badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>On Hold
          											</span>
                                                  </td>
                                              </tr>
                                              <tr>
                                                  <td>
                                                      <div className="form-check form-check-md">
                                                          <input className="form-check-input" type="checkbox" />
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <div className="flex items-center file-name-icon">
                                                          <h6 className="font-medium"><a href="#">Private Chat Module</a></h6>
                                                      </div>
                                                  </td>
                                                  <td>
                                                      Travel Planning Website
                                                  </td>
                                                  <td>
                                                      12 Apr 2024
                                                  </td>
                                                  <td>
                                                      16 Apr 2024
                                                  </td>
                                                  <td>
                                                      <span className="badge badge-danger-transparent"><i className="me-1 ti ti-point-filled"></i>High</span>
                                                  </td>
                                                  <td>
                                                      <span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Completed
          											</span>
                                                  </td>
                                              </tr>
                                              <tr>
                                                  <td>
                                                      <div className="form-check form-check-md">
                                                          <input className="form-check-input" type="checkbox" />
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <div className="flex items-center file-name-icon">
                                                          <h6 className="font-medium"><a href="#">Services List & Grid View</a></h6>
                                                      </div>
                                                  </td>
                                                  <td>
                                                      Service Booking Software
                                                  </td>
                                                  <td>
                                                      20 Apr 2024
                                                  </td>
                                                  <td>
                                                      21 Apr 2024
                                                  </td>
                                                  <td>
                                                      <span className="badge badge-success-transparent"><i className="me-1 ti ti-point-filled"></i>Low</span>
                                                  </td>
                                                  <td>
                                                      <span className="inline-flex items-center badge badge-skyblue badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Pending
          											</span>
                                                  </td>
                                              </tr>
                                              <tr>
                                                  <td>
                                                      <div className="form-check form-check-md">
                                                          <input className="form-check-input" type="checkbox" />
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <div className="flex items-center file-name-icon">
                                                          <h6 className="font-medium"><a href="#">Car Detail Moodule</a></h6>
                                                      </div>
                                                  </td>
                                                  <td>
                                                      Car & Bike Rental Software
                                                  </td>
                                                  <td>
                                                      06 Jul 2024
                                                  </td>
                                                  <td>
                                                      06 Jul 2024
                                                  </td>
                                                  <td>
                                                      <span className="badge badge-warning-transparent"><i className="me-1 ti ti-point-filled"></i>Medium</span>
                                                  </td>
                                                  <td>
                                                      <span className="inline-flex items-center badge badge-purple badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Inprogress
          											</span>
                                                  </td>
                                              </tr>
                                              <tr>
                                                  <td>
                                                      <div className="form-check form-check-md">
                                                          <input className="form-check-input" type="checkbox" />
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <div className="flex items-center file-name-icon">
                                                          <h6 className="font-medium"><a href="#">Location Module</a></h6>
                                                      </div>
                                                  </td>
                                                  <td>
                                                      Food Order App
                                                  </td>
                                                  <td>
                                                      02 Sep 2024
                                                  </td>
                                                  <td>
                                                      04 Sep 2024
                                                  </td>
                                                  <td>
                                                      <span className="badge badge-success-transparent"><i className="me-1 ti ti-point-filled"></i>Low</span>
                                                  </td>
                                                  <td>
                                                      <span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Completed
          											</span>
                                                  </td>
                                              </tr>
                                              <tr>
                                                  <td>
                                                      <div className="form-check form-check-md">
                                                          <input className="form-check-input" type="checkbox" />
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <div className="flex items-center file-name-icon">
                                                          <h6 className="font-medium"><a href="#">Hotel List & Grid View</a></h6>
                                                      </div>
                                                  </td>
                                                  <td>
                                                      Hotel Booking App
                                                  </td>
                                                  <td>
                                                      15 Nov 2024
                                                  </td>
                                                  <td>
                                                      15 Nov 2024
                                                  </td>
                                                  <td>
                                                      <span className="badge badge-warning-transparent"><i className="me-1 ti ti-point-filled"></i>Medium</span>
                                                  </td>
                                                  <td>
                                                      <span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Completed
          											</span>
                                                  </td>
                                              </tr>
                                              <tr>
                                                  <td>
                                                      <div className="form-check form-check-md">
                                                          <input className="form-check-input" type="checkbox" />
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <div className="flex items-center file-name-icon">
                                                          <h6 className="font-medium"><a href="#">Warehouse Module</a></h6>
                                                      </div>
                                                  </td>
                                                  <td>
                                                      POS Admin Software
                                                  </td>
                                                  <td>
                                                      10 Dec 2024
                                                  </td>
                                                  <td>
                                                      11 Dec 2024
                                                  </td>
                                                  <td>
                                                      <span className="badge badge-success-transparent"><i className="me-1 ti ti-point-filled"></i>Low</span>
                                                  </td>
                                                  <td>
                                                      <span className="inline-flex items-center badge badge-skyblue badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Pending
          											</span>
                                                  </td>
                                              </tr>
                                          </tbody>
                                      </table>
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
