import { MainWrapper } from "@/components/layout/main-wrapper";

export default function LeavesPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Leaves</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Employee
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Leaves</li>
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
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_leaves" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Leave</a>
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
          						<div className="card bg-green-img">
          							<div className="card-body">
          								<div className="flex items-center justify-between">
          									<div className="flex items-center">
          										<div className="flex-shrink-0 me-2">
          											<span className="bg-white rounded-full flex items-center justify-center avatar avatar-md">
          												<i className="text-green-600 text-lg ti ti-user-check"></i>
          											</span>
          										</div>
          									</div>
                                              <div className="text-right">
                                                  <p className="mb-1">Total Present</p>
                                                  <h4>180/200</h4>
                                              </div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-md-6">
          						<div className="card bg-pink-img">
          							<div className="card-body">
          								<div className="flex items-center justify-between">
          									<div className="flex items-center">
          										<div className="flex-shrink-0 me-2">
          											<span className="bg-white rounded-full flex items-center justify-center avatar avatar-md">
          												<i className="text-lg ti ti-user-edit text-pink"></i>
          											</span>
          										</div>
          									</div>
                                              <div className="text-right">
                                                  <p className="mb-1">Planned Leaves</p>
                                                  <h4>10</h4>
                                              </div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-md-6">
          						<div className="card bg-yellow-img">
          							<div className="card-body">
          								<div className="flex items-center justify-between">
          									<div className="flex items-center">
          										<div className="flex-shrink-0 me-2">
          											<span className="bg-white rounded-full flex items-center justify-center avatar avatar-md">
          												<i className="text-yellow-600 text-lg ti ti-user-exclamation"></i>
          											</span>
          										</div>
          									</div>
                                              <div className="text-right">
                                                  <p className="mb-1">Unplanned Leaves</p>
                                                  <h4>10</h4>
                                              </div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-md-6">
          						<div className="card bg-blue-img">
          							<div className="card-body">
          								<div className="flex items-center justify-between">
          									<div className="flex items-center">
          										<div className="flex-shrink-0 me-2">
          											<span className="bg-white rounded-full flex items-center justify-center avatar avatar-md">
          												<i className="text-blue-600 text-lg ti ti-user-question"></i>
          											</span>
          										</div>
          									</div>
                                              <div className="text-right">
                                                  <p className="mb-1">Pending Requests</p>
                                                  <h4>15</h4>
                                              </div>
          								</div>
          							</div>
          						</div>
          					</div>					
          				 </div>
          				 
          
          				
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5>Leave List</h5>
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
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          									Leave Type
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Medical Leave</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Casual Leave</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Annual Leave</a>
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
          										<th>Employee</th>
          										<th>Leave Type</th>
          										<th>From</th>
          										<th>To</th>
          										<th>No of Days</th>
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
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-32.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="javascript:void(0);">Anthony Lewis</a></h6>
          													<span className="text-xs font-normal">Finance</span>
          												</div>
          											</div>
          										</td>
          										<td>
                                                      <div className="flex items-center">
          												<p className="mb-0 text-sm font-medium flex items-center">Medical Leave</p>
          												<a href="#" className="ms-2" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="I am currently experiencing a fever and design & Development">
                                                              <i className="text-blue-600 ti ti-info-circle"></i>
                                                          </a>
          											</div>
                                                  </td>
          										<td>
          											14 Jan 2024
          										</td>
          										<td>
          											15 Jan 2024
          										</td>
          										<td>
          											2 Days
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leaves"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-09.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="javascript:void(0);">Brian Villalobos</a></h6>
          													<span className="text-xs font-normal">Developer</span>
          												</div>
          											</div>
          										</td>
          										<td>
                                                      <div className="flex items-center">
          												<p className="mb-0 text-sm font-medium flex items-center">Casual Leave</p>
          												<a href="#" className="ms-2" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="I am currently experiencing a fever and design & Development">
                                                              <i className="text-blue-600 ti ti-info-circle"></i>
                                                          </a>
          											</div>
                                                  </td>
          										<td>
          											21 Jan 2024
          										</td>
          										<td>
          											25 Jan 2024
          										</td>
          										<td>
          											5 Days
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leaves"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-01.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="javascript:void(0);">Harvey Smith</a></h6>
          													<span className="text-xs font-normal">Developer</span>
          												</div>
          											</div>
          										</td>
          										<td>
                                                      <div className="flex items-center">
          												<p className="mb-0 text-sm font-medium flex items-center">Medical Leave</p>
          												<a href="#" className="ms-2" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="I am currently experiencing a fever and design & Development">
                                                              <i className="text-blue-600 ti ti-info-circle"></i>
                                                          </a>
          											</div>
                                                  </td>
          										<td>
          											20 Feb 2024
          										</td>
          										<td>
          											22 Feb 2024
          										</td>
          										<td>
          											3 Days
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leaves"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-33.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="javascript:void(0);">Stephan Peralt</a></h6>
          													<span className="text-xs font-normal">Executive Officer</span>
          												</div>
          											</div>
          										</td>
          										<td>
                                                      <div className="flex items-center">
          												<p className="mb-0 text-sm font-medium flex items-center">Annual Leave</p>
          												<a href="#" className="ms-2" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="I am currently experiencing a fever and design & Development">
                                                              <i className="text-blue-600 ti ti-info-circle"></i>
                                                          </a>
          											</div>
                                                  </td>
          										<td>
          											15 Mar 2024
          										</td>
          										<td>
          											17 Mar 2024
          										</td>
          										<td>
          											3 Days
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leaves"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-34.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="javascript:void(0);">Doglas Martini</a></h6>
          													<span className="text-xs font-normal">Manager</span>
          												</div>
          											</div>
          										</td>
          										<td>
                                                      <div className="flex items-center">
          												<p className="mb-0 text-sm font-medium flex items-center">Casual Leave</p>
          												<a href="#" className="ms-2" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="I am currently experiencing a fever and design & Development">
                                                              <i className="text-blue-600 ti ti-info-circle"></i>
                                                          </a>
          											</div>
                                                  </td>
          										<td>
          											12 Apr 2024
          										</td>
          										<td>
          											16 Apr 2024
          										</td>
          										<td>
          											5 Days
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leaves"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-02.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="javascript:void(0);">Linda Ray</a></h6>
          													<span className="text-xs font-normal">Finance</span>
          												</div>
          											</div>
          										</td>
          										<td>
                                                      <div className="flex items-center">
          												<p className="mb-0 text-sm font-medium flex items-center">Medical Leave</p>
          												<a href="#" className="ms-2" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="I am currently experiencing a fever and design & Development">
                                                              <i className="text-blue-600 ti ti-info-circle"></i>
                                                          </a>
          											</div>
                                                  </td>
          										<td>
          											20 Apr 2024
          										</td>
          										<td>
          											21 Apr 2024
          										</td>
          										<td>
          											2 Days
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leaves"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-35.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="javascript:void(0);">Elliot Murray</a></h6>
          													<span className="text-xs font-normal">Developer</span>
          												</div>
          											</div>
          										</td>
          										<td>
                                                      <div className="flex items-center">
          												<p className="mb-0 text-sm font-medium flex items-center">Casual Leave</p>
          												<a href="#" className="ms-2" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="I am currently experiencing a fever and design & Development">
                                                              <i className="text-blue-600 ti ti-info-circle"></i>
                                                          </a>
          											</div>
                                                  </td>
          										<td>
          											06 Jul 2024
          										</td>
          										<td>
          											06 Jul 2024
          										</td>
          										<td>
          											1 Day
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leaves"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-36.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="javascript:void(0);">Rebecca Smtih</a></h6>
          													<span className="text-xs font-normal">Executive</span>
          												</div>
          											</div>
          										</td>
          										<td>
                                                      <div className="flex items-center">
          												<p className="mb-0 text-sm font-medium flex items-center">Medical Leave</p>
          												<a href="#" className="ms-2" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="I am currently experiencing a fever and design & Development">
                                                              <i className="text-blue-600 ti ti-info-circle"></i>
                                                          </a>
          											</div>
                                                  </td>
          										<td>
          											02 Sep 2024
          										</td>
          										<td>
          											04 Sep 2024
          										</td>
          										<td>
          											3 Days
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leaves"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-37.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="javascript:void(0);">Connie Waters</a></h6>
          													<span className="text-xs font-normal">Developer</span>
          												</div>
          											</div>
          										</td>
          										<td>
                                                      <div className="flex items-center">
          												<p className="mb-0 text-sm font-medium flex items-center">Annual Leave</p>
          												<a href="#" className="ms-2" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="I am currently experiencing a fever and design & Development">
                                                              <i className="text-blue-600 ti ti-info-circle"></i>
                                                          </a>
          											</div>
                                                  </td>
          										<td>
          											15 Nov 2024
          										</td>
          										<td>
          											15 Nov 2024
          										</td>
          										<td>
          											1 Day
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leaves"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-38.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="javascript:void(0);">Lori Broaddus</a></h6>
          													<span className="text-xs font-normal">Finance</span>
          												</div>
          											</div>
          										</td>
          										<td>
                                                      <div className="flex items-center">
          												<p className="mb-0 text-sm font-medium flex items-center">Casual Leave </p>
          												<a href="#" className="ms-2" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="I am currently experiencing a fever and design & Development">
                                                              <i className="text-blue-600 ti ti-info-circle"></i>
                                                          </a>
          											</div>
                                                  </td>
          										<td>
          											10 Dec 2024
          										</td>
          										<td>
          											11 Dec 2024
          										</td>
          										<td>
          											2 Days
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leaves"><i className="ti ti-edit"></i></a>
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
