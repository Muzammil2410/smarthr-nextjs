import { MainWrapper } from "@/components/layout/main-wrapper";

export default function GoalTrackingPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
                          
                          <div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
                              <div className="my-auto mb-2">
                                  <h2 className="mb-1">Goal Tracking</h2>
                                  <nav>
                                      <ol className="mb-0 breadcrumb">
                                          <li className="breadcrumb-item">
                                              <a href="/dashboard"><i className="ti ti-smart-home"></i></a>
                                          </li>
                                          <li className="breadcrumb-item">
                                              Performance
                                          </li>
                                          <li className="breadcrumb-item active" aria-current="page">Goal Tracking</li>
                                      </ol>
                                  </nav>
                              </div>
                              <div className="flex-wrap flex items-center my-xl-auto right-content">
                                  
                                  <div className="mb-2">
                                      <a href="#" data-bs-toggle="modal" data-bs-target="#add_goal" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Goal </a>
                                  </div>
                                  <div className="ms-2 head-icons">
                                      <a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
                                          <i className="ti ti-chevrons-up"></i>
                                      </a>
                                  </div>
                              </div>
                          </div>
                          
          
                          
                          <div className="card">
                              <div className="flex-wrap flex items-center justify-between card-header row-gap-3">
                                  <h5>Goal Tracking List</h5>
                                  <div className="flex-wrap flex items-center my-xl-auto right-content row-gap-3">
                                     
                                     
                                      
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
                                                  <th>Goal Type</th>
                                                  <th>Subject</th>
                                                  <th>Target Achievement</th>
                                                  <th>Start Date</th>
                                                  <th>End Date</th>
                                                  <th>Description</th>
                                                  <th>Status</th>
                                                  <th>Progress</th>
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
                                                      Development Goals
                                                  </td>
                                                  <td>Programming Skills</td>
                                                  <td>
                                                      Complete a HTML course
                                                  </td>
                                                  <td>
                                                      14 Jan 2024
                                                  </td>
                                                  <td>
                                                      13 Mar 2024
                                                  </td>
                                                  <td>
                                                      Improve proficiency
                                                  </td>
                                                  <td>
                                                      <span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
                                                  </td>
                                                  <td>
                                                      <span className="mb-1 text-xs">Completed 70%</span>
                                                      <div className="progress" role="progressbar" aria-label="Success example" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100" style="width: 87px;height: 5px;">
                                                          <div className="bg-primary progress-bar" style="width: 80%"></div>
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <div className="inline-flex action-icon">
                                                          <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_goal"><i className="ti ti-edit"></i></a>
                                                          <a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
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
                                                      Project Goals
                                                  </td>
                                                  <td>App Development</td>
                                                  <td>
                                                      Deliver the app
                                                  </td>
                                                  <td>
                                                      21 Jan 2024
                                                  </td>
                                                  <td>
                                                      21 Feb 2024
                                                  </td>
                                                  <td>
                                                      Complete the app
                                                  </td>
                                                  <td>
                                                      <span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
                                                  </td>
                                                  <td>
                                                      <span className="mb-1 text-xs">Completed 40%</span>
                                                      <div className="progress" role="progressbar" aria-label="Success example" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100" style="width: 87px;height: 5px;">
                                                          <div className="bg-primary progress-bar" style="width: 40%"></div>
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <div className="inline-flex action-icon">
                                                          <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_goal"><i className="ti ti-edit"></i></a>
                                                          <a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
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
                                                      Project Goals
                                                  </td>
                                                  <td>Web Development</td>
                                                  <td>
                                                      Deliver the template
                                                  </td>
                                                  <td>
                                                      18 Feb 2024
                                                  </td>
                                                  <td>
                                                      18 Mar 2024
                                                  </td>
                                                  <td>
                                                      Complete the template
                                                  </td>
                                                  <td>
                                                      <span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
                                                  </td>
                                                  <td>
                                                      <span className="mb-1 text-xs">Completed 60%</span>
                                                      <div className="progress" role="progressbar" aria-label="Success example" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100" style="width: 87px;height: 5px;">
                                                          <div className="bg-primary progress-bar" style="width: 60%"></div>
                                                      </div>
                                                  </td>
                                                  <td>
                                                      <div className="inline-flex action-icon">
                                                          <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_goal"><i className="ti ti-edit"></i></a>
                                                          <a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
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
