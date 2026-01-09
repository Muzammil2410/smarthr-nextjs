import { MainWrapper } from "@/components/layout/main-wrapper";

export default function ManageJobsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
                          
                          <div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
                              <div className="my-auto mb-2">
                                  <h2 className="mb-1">Manage Jobs</h2>
                                  <nav>
                                      <ol className="mb-0 breadcrumb">
                                          <li className="breadcrumb-item">
                                              <a href="/dashboard"><i className="ti ti-smart-home"></i></a>
                                          </li>
                                          <li className="breadcrumb-item">
                                              Administration
                                          </li>
                                          <li className="breadcrumb-item active" aria-current="page">Manage Jobs</li>
                                      </ol>
                                  </nav>
                              </div>
                              <div className="flex-wrap flex items-center my-xl-auto right-content">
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
                                      <a href="#" className="flex items-center btn btn-primary" data-bs-toggle="modal" data-bs-target="#add_job"><i className="me-2 ti ti-circle-plus"></i>Add Job</a>
                                  </div>
                              </div>
                          </div>
                          
          
          
                          
                          <div className="card">
                              <div className="flex-wrap flex items-center justify-between card-header row-gap-3">
                                  <h5>Job List</h5>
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
          									Department
          								</a>
                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                              <li>
                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Finance</a>
                                              </li>
                                              <li>
                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Application Development</a>
                                              </li>
                                              <li>
                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Web Development</a>
                                              </li>
                                              <li>
                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">UI / UX</a>
                                              </li>
                                          </ul>
                                      </div>
                                      <div className="me-3 dropdown">
                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									Job Type
          								</a>
                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                              <li>
                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Full Time</a>
                                              </li>
                                              <li>
                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Part Time</a>
                                              </li>
                                              <li>
                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Internship</a>
                                              </li>
                                              <li>
                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Other</a>
                                              </li>
                                          </ul>
                                      </div>
                                      <div className="me-3 dropdown">
                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									Status
          								</a>
                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                              <li>
                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Open</a>
                                              </li>
                                              <li>
                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Closed</a>
                                              </li>
                                              <li>
                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Canceled</a>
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
                                                  <th>Job Title</th>
                                                  <th>Department</th>
                                                  <th>Start Date</th>
                                                  <th>Expire Date</th>
                                                  <th>Job Type</th>
                                                  <th>Status</th>
                                                  <th>Applicants</th>
                                                  <th></th>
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
                                                      <h6 className="font-medium">Accountant</h6>
                                                  </td>
                                                  <td>Finance</td>
                                                  <td>14 Jan 2024</td>
                                                  <td>20 Feb 2024</td>
                                                  <td>
                                                      <select className="select">
                                                          <option>Full Time</option>
                                                          <option>Part Time</option>
                                                          <option>Internship</option>
                                                      </select>
                                                  </td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                              <span className="border me-1 rounded-full flex justify-center items-center border-purple bg-transparent-purple"><i className="ti ti-point-filled text-purple"></i></span>Open
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Open</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Closed</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Cancelled</a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <span className="badge badge-primary badge-md">3 Candidates</span>
                                                  </td>
                                                  <td>
                                                      <div className="inline-flex action-icon">
                                                          <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="ti ti-edit"></i></a>
                                                          <a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
                                                      </div>
                                                  </td>
                                              </tr>
                                              <tr>
                                                  <td>
                                                      <div className="form-check form-check-md">
                                                          <input className="form-check-input" type="checkbox" />
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <h6 className="font-medium"><a href="#">App Developer</a></h6>
                                                  </td>
                                                  <td>Application Development</td>
                                                  <td>21 Feb 2024</td>
                                                  <td>11 Mar 2024</td>
                                                  <td>
                                                      <select className="select">
                                                          <option>Full Time</option>
                                                          <option>Part Time</option>
                                                          <option>Internship</option>
                                                      </select>
                                                  </td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                              <span className="border me-1 rounded-full flex justify-center items-center border-success bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Closed
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Open</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Closed</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Cancelled</a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <span className="badge badge-primary badge-md">3 Candidates</span>
                                                  </td>
                                                  <td>
                                                      <div className="inline-flex action-icon">
                                                          <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="ti ti-edit"></i></a>
                                                          <a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
                                                      </div>
                                                  </td>
                                              </tr>
                                              <tr>
                                                  <td>
                                                      <div className="form-check form-check-md">
                                                          <input className="form-check-input" type="checkbox" />
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <h6 className="font-medium"><a href="#">Technician</a></h6>
                                                  </td>
                                                  <td>IT Management</td>
                                                  <td>18 Mar 2024</td>
                                                  <td>05 Apr 2024</td>
                                                  <td>
                                                      <select className="select">
                                                          <option>Full Time</option>
                                                          <option>Part Time</option>
                                                          <option selected>Internship</option>
                                                      </select>
                                                  </td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                              <span className="border me-1 rounded-full flex justify-center items-center border-danger bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>Cancelled
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Open</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Closed</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Cancelled</a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <span className="badge badge-primary badge-md">3 Candidates</span>
                                                  </td>
                                                  <td>
                                                      <div className="inline-flex action-icon">
                                                          <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="ti ti-edit"></i></a>
                                                          <a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
                                                      </div>
                                                  </td>
                                              </tr>
                                              <tr>
                                                  <td>
                                                      <div className="form-check form-check-md">
                                                          <input className="form-check-input" type="checkbox" />
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <h6 className="font-medium"><a href="#">Web Developer</a></h6>
                                                  </td>
                                                  <td>UI / UX</td>
                                                  <td>10 Apr 2024</td>
                                                  <td>10 Apr 2024</td>
                                                  <td>
                                                      <select className="select">
                                                          <option>Full Time</option>
                                                          <option selected>Part Time</option>
                                                          <option>Internship</option>
                                                      </select>
                                                  </td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                              <span className="border me-1 rounded-full flex justify-center items-center border-danger bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>Cancelled
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Open</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Closed</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Cancelled</a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <span className="badge badge-primary badge-md">3 Candidates</span>
                                                  </td>
                                                  <td>
                                                      <div className="inline-flex action-icon">
                                                          <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="ti ti-edit"></i></a>
                                                          <a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
                                                      </div>
                                                  </td>
                                              </tr>
                                              <tr>
                                                  <td>
                                                      <div className="form-check form-check-md">
                                                          <input className="form-check-input" type="checkbox" />
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <h6 className="font-medium"><a href="#">Designer</a></h6>
                                                  </td>
                                                  <td>UI / UX</td>
                                                  <td>14 Mar 2024</td>
                                                  <td>14 Mar 2024</td>
                                                  <td>
                                                      <select className="select">
                                                          <option>Full Time</option>
                                                          <option selected>Part Time</option>
                                                          <option>Internship</option>
                                                      </select>
                                                  </td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                              <span className="border me-1 rounded-full flex justify-center items-center border-danger bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>Cancelled
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Open</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Closed</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item">Cancelled</a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <span className="badge badge-primary badge-md">3 Candidates</span>
                                                  </td>
                                                  <td>
                                                      <div className="inline-flex action-icon">
                                                          <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="ti ti-edit"></i></a>
                                                          <a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
                                                      </div>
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
