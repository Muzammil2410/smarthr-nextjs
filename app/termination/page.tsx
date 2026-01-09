import { MainWrapper } from "@/components/layout/main-wrapper";

export default function TerminationPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
                          
                          <div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
                              <div className="my-auto mb-2">
                                  <h2 className="mb-1">Termination</h2>
                                  <nav>
                                      <ol className="mb-0 breadcrumb">
                                          <li className="breadcrumb-item">
                                              <a href="/dashboard"><i className="ti ti-smart-home"></i></a>
                                          </li>
                                          <li className="breadcrumb-item">
                                              Performance
                                          </li>
                                          <li className="breadcrumb-item active" aria-current="page">Termination</li>
                                      </ol>
                                  </nav>
                              </div>
                              <div className="flex-wrap flex items-center my-xl-auto right-content">
                                  
                                  <div className="mb-2">
                                      <a href="#" className="flex items-center btn btn-primary" data-bs-toggle="modal" data-bs-target="#new_termination"><i className="me-2 ti ti-circle-plus"></i>Add Termination</a>
                                  </div>
                                  <div className="ms-2 head-icons">
                                      <a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
                                          <i className="ti ti-chevrons-up"></i>
                                      </a>
                                  </div>
                              </div>
                          </div>
                          
          
                          
                          <div className="row">
                              <div className="col-sm-12">
                                  <div className="card">
                                      <div className="flex-wrap flex items-center justify-between card-header row-gap-3">
                                          <h5 className="flex items-center">Termination List</h5>
                                          <div className="flex-wrap flex items-center row-gap-3">
                                              <div className="me-2 relative input-icon">
                                                  <span className="input-icon-addon">
                                                      <i className="ti ti-calendar"></i>
                                                  </span>
                                                  <input type="text" className="form-control date-range bookingrange" placeholder="dd/mm/yyyy - dd/mm/yyyy " />
                                              </div>
                                              <div className="dropdown">
                                                  <a href="javascript:void(0);" className="text-xs inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                      <p className="me-1 text-xs inline-flex">Sort By : </p>
                                                      Last 7 Days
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
                                                          <th>Resigning Employee</th>
                                                          <th>Department</th>
                                                          <th>Termination Type</th>
                                                          <th>Notice Date</th>
                                                          <th>Reason</th>
                                                          <th>Resignation Date</th>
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
                                                              <div className="flex items-center">
                                                                  <a href="/invoice-details" className="me-2 avatar avatar-md">
                                                                      <img src="/assets/img/users/user-32.jpg" className="rounded-full" alt="user" />
                                                                  </a>
                                                                  <h6 className="font-medium"><a href="/invoice-details">Anthony Lewis</a></h6>
                                                              </div>
                                                          </td>
                                                          <td>Finance</td>
                                                          <td>Retirement</td>
                                                          <td>14 Jan 2024</td>
                                                          <td>Employee retires</td>
                                                          <td>14 Mar 2024</td>
                                                          <td>
                                                              <div className="inline-flex action-icon">
                                                                  <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_termination"><i className="ti ti-edit"></i></a>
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
                                                              <div className="flex items-center">
                                                                  <a href="/invoice-details" className="me-2 avatar avatar-md">
                                                                      <img src="/assets/img/users/user-09.jpg" className="rounded-full" alt="user" />
                                                                  </a>
                                                                  <h6 className="font-medium"><a href="/invoice-details">Brian Villalobos</a></h6>
                                                              </div>
                                                          </td>
                                                          <td>Application Development</td>
                                                          <td>Insubordination</td>
                                                          <td>21 Jan 2024</td>
                                                          <td>Entrepreneurial Pursuits</td>
                                                          <td>21 Mar 2024</td>
                                                          <td>
                                                              <div className="inline-flex action-icon">
                                                                  <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_termination"><i className="ti ti-edit"></i></a>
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
                                                              <div className="flex items-center">
                                                                  <a href="/invoice-details" className="me-2 avatar avatar-md">
                                                                      <img src="/assets/img/users/user-01.jpg" className="rounded-full" alt="user" />
                                                                  </a>
                                                                  <h6 className="font-medium"><a href="/invoice-details">Harvey Smith</a></h6>
                                                              </div>
                                                          </td>
                                                          <td>Web Development</td>
                                                          <td>Layoff</td>
                                                          <td>18 Feb 2024</td>
                                                          <td>Workforce reduction</td>
                                                          <td>18 Apr 2024</td>
                                                          <td>
                                                              <div className="inline-flex action-icon">
                                                                  <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_termination"><i className="ti ti-edit"></i></a>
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
                                                              <div className="flex items-center">
                                                                  <a href="/invoice-details" className="me-2 avatar avatar-md">
                                                                      <img src="/assets/img/users/user-33.jpg" className="rounded-full" alt="user" />
                                                                  </a>
                                                                  <h6 className="font-medium"><a href="/invoice-details">Stephan Peralt</a></h6>
                                                              </div>
                                                          </td>
                                                          <td>UI / UX</td>
                                                          <td>Breach of Contract</td>
                                                          <td>14 Mar 2024</td>
                                                          <td>Violates the terms of the contract</td>
                                                          <td>14 Apr 2024</td>
                                                          <td>
                                                              <div className="inline-flex action-icon">
                                                                  <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_termination"><i className="ti ti-edit"></i></a>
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
                                                              <div className="flex items-center">
                                                                  <a href="/invoice-details" className="me-2 avatar avatar-md">
                                                                      <img src="/assets/img/users/user-34.jpg" className="rounded-full" alt="user" />
                                                                  </a>
                                                                  <h6 className="font-medium"><a href="/invoice-details">Doglas Martini</a></h6>
                                                              </div>
                                                          </td>
                                                          <td>Marketing</td>
                                                          <td>Lack of Skills</td>
                                                          <td>10 Apr 2024</td>
                                                          <td>Unable to perform job duties</td>
                                                          <td>10 Jun 2024</td>
                                                          <td>
                                                              <div className="inline-flex action-icon">
                                                                  <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_termination"><i className="ti ti-edit"></i></a>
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
                          </div>
                          
                      </div>
          
                      
                      <div className="bg-white p-3 hidden sm:flex items-center justify-between border-t footer">
                          <p className="mb-0">2014 - 2025 &copy; SmartHR.</p>
                          <p>Designed &amp; Developed By <a href="#" className="text-primary">Dreams</a></p>
                      </div>
        </div>
      </div>
    </MainWrapper>
  );
}
