import { MainWrapper } from "@/components/layout/main-wrapper";

export default function EmployeeSalaryPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Employee Salary</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									HR
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Employee Salary</li>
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
          							<a href="#" data-bs-toggle="modal" data-bs-target="#new-employee-salary" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Salary</a>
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
          						<h5>Employee Salary List</h5>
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
          									Designation
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Finance</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Developer</a>
          									</li>
                                              <li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Executive</a>
          									</li>
                                              <li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Manager</a>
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
          										<th>Emp ID</th>
                                                  <th>Name</th>
          										<th>Email</th>
          										<th>Phone</th>
          										<th>Designation</th>
                                                  <th>Joining Date</th>
                                                  <th>Salary</th>
                                                  <th>Payslip</th>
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
                                                  <td>Emp-001</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-32.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Anthony Lewis</a></h6>
                                                              <span className="mt-1 block">Finance</span>
          												</div>
          											</div>
          										</td>
          										<td>anthony@example.com</td>
          										<td>(123) 4567 890</td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                              <span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"></span> Finance
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"></span>Finance</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Developer </a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Executive </a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Manager </a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
          										
                                                  <td>$12 Sep 2024 </td>
                                                  <td>$40000</td>
                                                  <td><span className="badge badge-dark badge-md">Generate Slip</span></td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit-employee-salary"><i className="ti ti-edit"></i></a>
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
                                                  <td>Emp-002</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-09.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Brian Villalobos</a></h6>
                                                              <span className="mt-1 block">Developer</span>
          												</div>
          											</div>
          										</td>
          										<td>brian@example.com</td>
          										<td>(179) 7382 829</td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                              <span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"></span> Developer
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"></span>Finance</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Developer </a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Executive </a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Manager </a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
          										
                                                  <td>24 Oct 2024</td>
                                                  <td>$35000</td>
                                                  <td><span className="badge badge-dark badge-md">Generate Slip</span></td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit-employee-salary"><i className="ti ti-edit"></i></a>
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
                                                  <td>Emp-003</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-01.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Harvey Smith</a></h6>
                                                              <span className="mt-1 block">Developer</span>
          												</div>
          											</div>
          										</td>
          										<td>harvey@example.com</td>
          										<td>(184) 2719 738</td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                              <span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"></span> Executive
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"></span>Finance</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Developer </a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Executive </a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Manager </a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
          										
                                                  <td>18 Feb 2024</td>
                                                  <td>$20000</td>
                                                  <td><span className="badge badge-dark badge-md">Generate Slip</span></td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit-employee-salary"><i className="ti ti-edit"></i></a>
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
                                                  <td>Emp-004</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-33.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Stephan Peralt</a></h6>
                                                              <span className="mt-1 block">Executive Officer</span>
          												</div>
          											</div>
          										</td>
          										<td>peral@example.com</td>
          										<td>(193) 7839 748</td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                              <span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"></span> Executive
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"></span>Finance</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Developer </a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Executive </a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Manager </a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
          										
                                                  <td>17 Oct 2024</td>
                                                  <td>$$22000</td>
                                                  <td><span className="badge badge-dark badge-md">Generate Slip</span></td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit-employee-salary"><i className="ti ti-edit"></i></a>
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
                                                  <td>Emp-005</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-34.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Doglas Martini</a></h6>
                                                              <span className="mt-1 block">Manager</span>
          												</div>
          											</div>
          										</td>
          										<td>martniwr@example.com</td>
          										<td>(183) 9302 890</td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                              <span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"></span> Manager
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"></span>Finance</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Developer </a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Executive </a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Manager </a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
          										
                                                  <td>20 Jul 2024</td>
                                                  <td>$25000</td>
                                                  <td><span className="badge badge-dark badge-md">Generate Slip</span></td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit-employee-salary"><i className="ti ti-edit"></i></a>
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
                                                  <td>Emp-006</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-02.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Linda Ray</a></h6>
                                                              <span className="mt-1 block">Finance</span>
          												</div>
          											</div>
          										</td>
          										<td>ray456@example.com</td>
          										<td>(120) 3728 039</td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                              <span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"></span> Finance
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"></span>Finance</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Developer </a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Executive </a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Manager </a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
          										
                                                  <td>10 Apr 2024</td>
                                                  <td>$30000</td>
                                                  <td><span className="badge badge-dark badge-md">Generate Slip</span></td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit-employee-salary"><i className="ti ti-edit"></i></a>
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
                                                  <td>Emp-007</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-35.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Elliot Murray</a></h6>
                                                              <span className="mt-1 block">Developer</span>
          												</div>
          											</div>
          										</td>
          										<td>murray@example.com</td>
          										<td>(102) 8480 832</td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                              <span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"></span> Finance
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"></span>Finance</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Developer </a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Executive </a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Manager </a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
          										
                                                  <td>29 Aug 2024</td>
                                                  <td>$35000</td>
                                                  <td><span className="badge badge-dark badge-md">Generate Slip</span></td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit-employee-salary"><i className="ti ti-edit"></i></a>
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
                                                  <td>Emp-008</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-36.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Rebecca Smtih</a></h6>
                                                              <span className="mt-1 block">Executive</span>
          												</div>
          											</div>
          										</td>
          										<td>smtih@example.com</td>
          										<td>(162) 8920 713</td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                              <span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"></span> Executive
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"></span>Finance</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Developer </a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Executive </a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Manager </a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
          										
                                                  <td>22 Feb 2024</td>
                                                  <td>$45000</td>
                                                  <td><span className="badge badge-dark badge-md">Generate Slip</span></td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit-employee-salary"><i className="ti ti-edit"></i></a>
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
                                                  <td>Emp-009</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-37.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Connie Waters</a></h6>
                                                              <span className="mt-1 block">Developer</span>
          												</div>
          											</div>
          										</td>
          										<td>connie@example.com</td>
          										<td>(189) 0920 723</td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                              <span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"></span> Developer
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"></span>Finance</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Developer </a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Executive </a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Manager </a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
          										
                                                  <td>03 Nov 2024</td>
                                                  <td>$50000</td>
                                                  <td><span className="badge badge-dark badge-md">Generate Slip</span></td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit-employee-salary"><i className="ti ti-edit"></i></a>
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
                                                  <td>Emp-010</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-38.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Lori Broaddus</a></h6>
                                                              <span className="mt-1 block">Finance</span>
          												</div>
          											</div>
          										</td>
          										<td>broaddus@example.com</td>
          										<td>(168) 8392 823</td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                              <span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"></span> Finance
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"></span>Finance</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Developer </a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Executive </a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"></span>Manager </a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
          										
                                                  <td>17 Dec 2024</td>
                                                  <td>$25000</td>
                                                  <td><span className="badge badge-dark badge-md">Generate Slip</span></td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit-employee-salary"><i className="ti ti-edit"></i></a>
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
