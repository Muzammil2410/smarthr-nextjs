import { MainWrapper } from "@/components/layout/main-wrapper";

export default function EmployeesPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          		<div className="page-wrapper">
          			<div className="content">
          
          				<!-- Breadcrumb -->
          				<div className="hidden md:flex block items-center justify-between mb-3 page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Employee</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Employee
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Employee List</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex items-center flex-wrap my-xl-auto right-content">
          						<div className="me-2 mb-2">
          							<div className="flex items-center border bg-white rounded p-1 me-2 icon-list">
          								<a href="/employees" className="text-white me-1 btn btn-icon btn-sm active bg-primary"><i className="ti ti-list-tree"></i></a>
          								<a href="/employees-grid" className="btn btn-icon btn-sm"><i className="ti ti-layout-grid"></i></a>
          							</div>
          						</div>
          						<div className="me-2 mb-2">
          							<div className="dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									<i className="me-1 ti ti-file-export"></i>Export
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="dropdown-item rounded-1"><i className="me-1 ti ti-file-type-pdf"></i>Export as PDF</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="dropdown-item rounded-1"><i className="me-1 ti ti-file-type-xls"></i>Export as Excel </a>
          									</li>
          								</ul>
          							</div>
          						</div>
          						<div className="mb-2">
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_employee" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Employee</a>
          						</div>
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				<!-- /Breadcrumb -->
          
          				<div className="row">
          
          					<!-- Total Plans -->
          					<div className="flex col-lg-3 col-md-6">
          						<div className="flex-1 card">
          							<div className="flex items-center justify-between card-body">
          								<div className="flex items-center overflow-hidden">
          									<div>
          										<span className="bg-gray-900 rounded-full avatar avatar-lg"><i className="ti ti-users"></i></span>
          									</div>
          									<div className="ms-2 overflow-hidden">
          										<p className="mb-1 truncate fs-12 fw-medium">Total Employee</p>
          										<h4>1007</h4>
          									</div>
          								</div>
          								<div>                                    
          									<span className="badge badge-soft-purple badge-sm fw-normal">
          										<i className="ti ti-arrow-wave-right-down"></i>
          										+19.01%
          									</span>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<!-- /Total Plans -->
          
          					<!-- Total Plans -->
          					<div className="flex col-lg-3 col-md-6">
          						<div className="flex-1 card">
          							<div className="flex items-center justify-between card-body">
          								<div className="flex items-center overflow-hidden">
          									<div>
          										<span className="rounded-full avatar avatar-lg bg-success"><i className="ti ti-user-share"></i></span>
          									</div>
          									<div className="ms-2 overflow-hidden">
          										<p className="mb-1 truncate fs-12 fw-medium">Active</p>
          										<h4>1007</h4>
          									</div>
          								</div>
          								<div>                                    
          									<span className="badge badge-soft-primary badge-sm fw-normal">
          										<i className="ti ti-arrow-wave-right-down"></i>
          										+19.01%
          									</span>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<!-- /Total Plans -->
          
          					<!-- Inactive Plans -->
          					<div className="flex col-lg-3 col-md-6">
          						<div className="flex-1 card">
          							<div className="flex items-center justify-between card-body">
          								<div className="flex items-center overflow-hidden">
          									<div>
          										<span className="rounded-full avatar avatar-lg bg-danger"><i className="ti ti-user-pause"></i></span>
          									</div>
          									<div className="ms-2 overflow-hidden">
          										<p className="mb-1 truncate fs-12 fw-medium">InActive</p>
          										<h4>1007</h4>
          									</div>
          								</div>
          								<div>                                    
          									<span className="badge badge-soft-dark badge-sm fw-normal">
          										<i className="ti ti-arrow-wave-right-down"></i>
          										+19.01%
          									</span>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<!-- /Inactive Companies -->
          
          					<!-- No of Plans  -->
          					<div className="flex col-lg-3 col-md-6">
          						<div className="flex-1 card">
          							<div className="flex items-center justify-between card-body">
          								<div className="flex items-center overflow-hidden">
          									<div>
          										<span className="rounded-full avatar avatar-lg bg-info"><i className="ti ti-user-plus"></i></span>
          									</div>
          									<div className="ms-2 overflow-hidden">
          										<p className="mb-1 truncate fs-12 fw-medium">New Joiners</p>
          										<h4>67</h4>
          									</div>
          								</div>
          								<div>                                    
          									<span className="badge badge-soft-secondary badge-sm fw-normal">
          										<i className="ti ti-arrow-wave-right-down"></i>
          										+19.01%
          									</span>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<!-- /No of Plans -->
          
          				</div>
          
          				<div className="card">
          					<div className="flex items-center justify-between flex-wrap card-header row-gap-3">
          						<h5>Plan List</h5>
          						<div className="flex items-center flex-wrap my-xl-auto right-content row-gap-3">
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
          									Designation
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="dropdown-item rounded-1">Finance</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="dropdown-item rounded-1">Developer</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="dropdown-item rounded-1">Executive</a>
          									</li>
          								</ul>
          							</div>
          							<div className="me-3 dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									Select Status
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="dropdown-item rounded-1">Active</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="dropdown-item rounded-1">Inactive</a>
          									</li>
          								</ul>
          							</div>
          							<div className="dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									Sort By : Last 7 Days
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="dropdown-item rounded-1">Ascending</a>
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
          										<th>Emp ID</th>
          										<th>Name</th>
          										<th>Email</th>
          										<th>Phone</th>
          										<th>Designation</th>
          										<th>Joining Date</th>
          										<th>Status</th>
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
          										<td><a href="/employee-details">Emp-001</a></td>
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="/employee-details" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-32.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="text-gray-900 mb-0"><a href="/employee-details" data-bs-toggle="modal"
          														data-bs-target="#view_details">Anthony Lewis</a></p>
          													<span className="fs-12">Finance</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>anthony@example.com</td>
                                                  <td>(123) 4567 890</td>
          										<td>
          											<div className="me-3 dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          													Finance
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="dropdown-item rounded-1">Developer</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="dropdown-item rounded-1">Executive</a>
          													</li>
          												</ul>
          											</div>
          										</td>
                                                  <td>12 Sep 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_employee"><i className="ti ti-edit"></i></a>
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
          										<td><a href="/employee-details">Emp-002</a></td>						
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="/employee-details" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-09.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="text-gray-900 mb-0"><a href="/employee-details" data-bs-toggle="modal"
          														data-bs-target="#view_details">Brian Villalobos</a></p>
          													<span className="fs-12">Developer</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>brian@example.com</td>
                                                  <td>(179) 7382 829</td>
          										<td>
          											<div className="me-3 dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          													Developer
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="dropdown-item rounded-1">Finance</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="dropdown-item rounded-1">Executive</a>
          													</li>
          												</ul>
          											</div>
          										</td>
                                                  <td>24 Oct 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_employee"><i className="ti ti-edit"></i></a>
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
          										<td><a href="/employee-details">Emp-003</a></td>									
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="/employee-details" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-01.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="text-gray-900 mb-0"><a href="/employee-details" data-bs-toggle="modal"
          														data-bs-target="#view_details">Harvey Smith</a></p>
          													<span className="fs-12">Developer</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>harvey@example.com</td>                                     
                                                  <td>(184) 2719 738</td>
          										<td>
          											<div className="me-3 dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          													Developer
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="dropdown-item rounded-1">Finance</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="dropdown-item rounded-1">Executive</a>
          													</li>
          												</ul>
          											</div>
          										</td>
                                                  <td>18 Feb 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_employee"><i className="ti ti-edit"></i></a>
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
          										<td><a href="/employee-details">Emp-004</a></td>									
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="/employee-details" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-33.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="text-gray-900 mb-0"><a href="/employee-details" data-bs-toggle="modal"
          														data-bs-target="#view_details">Stephan Peralt</a></p>
          													<span className="fs-12">Executive Officer</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>peral@example.com</td>
                                                  <td>(193) 7839 748</td>
          										<td>
          											<div className="me-3 dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          													Executive
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="dropdown-item rounded-1">Finance</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="dropdown-item rounded-1">Developer</a>
          													</li>
          												</ul>
          											</div>
          										</td>
                                                  <td>17 Oct 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_employee"><i className="ti ti-edit"></i></a>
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
          										<td><a href="/employee-details">Emp-005</a></td>							
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="/employee-details" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-33.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="text-gray-900 mb-0"><a href="/employee-details" data-bs-toggle="modal"
          														data-bs-target="#view_details">Doglas Martini</a></p>
          													<span className="fs-12">Manager</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>martniwr@example.com</td>
                                                  <td>(183) 9302 890</td>
          										<td>
          											<div className="me-3 dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          													Manager
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="dropdown-item rounded-1">Finance</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="dropdown-item rounded-1">Developer</a>
          													</li>
          												</ul>
          											</div>
          										</td>
                                                  <td>20 Jul 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_employee"><i className="ti ti-edit"></i></a>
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
          										<td><a href="/employee-details">Emp-006</a></td>									
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="/employee-details" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-02.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="text-gray-900 mb-0"><a href="/employee-details" data-bs-toggle="modal"
          														data-bs-target="#view_details">Linda Ray</a></p>
          													<span className="fs-12">Finance</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>ray456@example.com</td>
                                                  <td>(120) 3728 039</td>
          										<td>
          											<div className="me-3 dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          													Finance
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="dropdown-item rounded-1">Executive</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="dropdown-item rounded-1">Developer</a>
          													</li>
          												</ul>
          											</div>
          										</td>
                                                  <td>10 Apr 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_employee"><i className="ti ti-edit"></i></a>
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
          										<td><a href="/employee-details">Emp-007</a></td>							
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="/employee-details" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-35.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="text-gray-900 mb-0"><a href="/employee-details" data-bs-toggle="modal"
          														data-bs-target="#view_details">Elliot Murray</a></p>
          													<span className="fs-12">Finance</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>murray@example.com</td>
                                                  <td>(102) 8480 832</td>
          										<td>
          											<div className="me-3 dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          													Developer
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="dropdown-item rounded-1">Executive</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="dropdown-item rounded-1">Finance</a>
          													</li>
          												</ul>
          											</div>
          										</td>
                                                  <td>29 Aug 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_employee"><i className="ti ti-edit"></i></a>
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
          										<td><a href="/employee-details">Emp-008</a></td>							
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="/employee-details" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-36.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="text-gray-900 mb-0"><a href="/employee-details" data-bs-toggle="modal"
          														data-bs-target="#view_details">Rebecca Smtih</a></p>
          													<span className="fs-12">Executive</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>smtih@example.com</td>
                                                  <td>(162) 8920 713</td>
          										<td>
          											<div className="me-3 dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          													Executive
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="dropdown-item rounded-1">Finance</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="dropdown-item rounded-1">Developer</a>
          													</li>
          												</ul>
          											</div>
          										</td>
                                                  <td>22 Feb 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-danger badge-sm">
                                                          <i className="me-1 ti ti-point-filled"></i>Inactive
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_employee"><i className="ti ti-edit"></i></a>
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
          										<td><a href="/employee-details">Emp-009</a></td>							
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="/employee-details" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-37.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="text-gray-900 mb-0"><a href="/employee-details" data-bs-toggle="modal"
          														data-bs-target="#view_details">Connie Waters</a></p>
          													<span className="fs-12">Developer</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>connie@example.com</td>
                                                  <td>(189) 0920 723</td>
          										<td>
          											<div className="me-3 dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          													Developer
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="dropdown-item rounded-1">Executive</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="dropdown-item rounded-1">Finance</a>
          													</li>
          												</ul>
          											</div>
          										</td>
                                                  <td>03 Nov 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_employee"><i className="ti ti-edit"></i></a>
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
          										<td><a href="/employee-details">Emp-010</a></td>									
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="/employee-details" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-38.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="text-gray-900 mb-0"><a href="/employee-details" data-bs-toggle="modal"
          														data-bs-target="#view_details">Lori Broaddus</a></p>
          													<span className="fs-12">Finance</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>broaddus@example.com</td>
                                                  <td>(168) 8392 823</td>
          										<td>
          											<div className="me-3 dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          													Finance
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="dropdown-item rounded-1">Executive</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="dropdown-item rounded-1">Developer</a>
          													</li>
          												</ul>
          											</div>
          										</td>
                                                  <td>17 Dec 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_employee"><i className="ti ti-edit"></i></a>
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
          
          			<div className="hidden sm:flex items-center justify-between border-t bg-white p-3 footer">
          				<p className="mb-0">2014 - 2025 &copy; SmartHR.</p>
          				<p>Designed &amp; Developed By <a href="javascript:void(0);" className="text-primary">Dreams</a></p>
          			</div>
          
          		</div>
          		
        </div>
      </div>
    </MainWrapper>
  );
}
