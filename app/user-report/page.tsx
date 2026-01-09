import { MainWrapper } from "@/components/layout/main-wrapper";

export default function UserReportPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">User Report</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									HR
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">User Report</li>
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
                              <div className="flex col-xl-6">
                                  <div className="flex-1 row">
                                      <div className="flex col-lg-6 col-md-6">
                                          <div className="flex-1 card">
                                              <div className="card-body">
          										<div className="mb-2 flex items-center justify-between">
          											<div className="flex items-center">
          												<div>
          													<p className="mb-1 text-xs font-medium truncate">Total Users</p>
          													<h4>800</h4>
          												</div>
          											</div>
          											<div className="leave-report-icon">
          												<a href="#">
          													<span className="p-2 border rounded-md flex items-center justify-center border-primary bg-transparent-primary">
          														<i className="text-primary ti ti-user"></i>
          													</span>
          												</a>
          											</div>
          										</div>
          										<p className="text-xs font-normal flex items-center truncate">
          											<span className="me-1 text-green-600 text-xs flex items-center">
          												<i className="me-1 ti ti-arrow-wave-right-up"></i>+20.01% 
          											</span> from last week
          										</p>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="flex col-lg-6 col-md-6">
                                          <div className="flex-1 card">
                                              <div className="card-body">
          										<div className="mb-2 flex items-center justify-between">
          											<div className="flex items-center">
          												<div>
          													<p className="mb-1 text-xs font-medium truncate">Active Users</p>
          													<h4>750</h4>
          												</div>
          											</div>
          											<div className="leave-report-icon">
          												<a href="#">
          													<span className="p-2 border rounded-md flex items-center justify-center border-success bg-transparent-success">
          														<i className="text-green-600 ti ti-user-check"></i>
          													</span>
          												</a>
          											</div>
          										</div>
          										<p className="text-xs font-normal flex items-center truncate">
          											<span className="me-1 text-green-600 text-xs flex items-center">
          												<i className="me-1 ti ti-arrow-wave-right-up"></i>+17.02% 
          											</span> from last week
          										</p>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="flex col-lg-6 col-md-6">
                                          <div className="flex-1 card">
                                              <div className="card-body">
          										<div className="mb-2 flex items-center justify-between">
          											<div className="flex items-center">
          												<div>
          													<p className="mb-1 text-xs font-medium truncate">New Users</p>
          													<h4>100</h4>
          												</div>
          											</div>
          											<div className="leave-report-icon">
          												<a href="#">
          													<span className="p-2 border rounded-md flex items-center justify-center border-skyblue bg-transparent-skyblue">
          														<i className="ti ti-user-up text-skyblue"></i>
          													</span>
          												</a>
          											</div>
          										</div>
          										<p className="text-xs font-normal flex items-center truncate">
          											<span className="me-1 text-green-600 text-xs flex items-center">
          												<i className="me-1 ti ti-arrow-wave-right-up"></i>+10.01% 
          											</span> from last week
          										</p>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="flex col-lg-6 col-md-6">
                                          <div className="flex-1 card">
                                              <div className="card-body">
          										<div className="mb-2 flex items-center justify-between">
          											<div className="flex items-center">
          												<div>
          													<p className="mb-1 text-xs font-medium truncate">Inactive Users</p>
          													<h4>50</h4>
          												</div>
          											</div>
          											<div className="leave-report-icon">
          												<a href="#">
          													<span className="p-2 border rounded-md flex items-center justify-center border-danger bg-transparent-danger">
          														<i className="text-red-600 ti ti-user-pause"></i>
          													</span>
          												</a>
          											</div>
          										</div>
          										<p className="text-xs font-normal flex items-center truncate">
          											<span className="me-1 text-red-600 text-xs flex items-center">
          												<i className="me-1 ti ti-arrow-wave-right-up"></i>-10.01% 
          											</span> from last week
          										</p>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
          					<div className="flex col-xl-6">
                                  <div className="flex-1 card">
          							<div className="border-0 pb-0 card-header">
          								<div className="flex-wrap flex justify-between items-center">
          									<div className="flex items-center">
          										<span className="me-2"><i className="text-red-600 ti ti-chart-bar"></i></span>
          										<h5>Users</h5>
          									</div>
          									<div className="flex items-center">
          										<p className="me-2 mb-0 inline-flex items-center">
          											<i className="me-2 text-xs text-green-600 ti ti-square-filled"></i>
          											Active Users
          										</p>
          										<p className="mb-0 me-2 inline-flex items-center">
          											<i className="me-2 text-xs ti ti-square-filled text-light"></i>
          											Inactive Users
          										</p>
          									</div>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="text-xs inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          											This Year
          										</a>
          										<ul className="p-2 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">2024</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">2023</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">2022</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          							</div>
          							<div className="py-0 card-body">
          								<div id="user-chart"> </div>
          							</div>
                                  </div>
                              </div>					
          				</div>
          
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5>Users List</h5>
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
          									Role
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Employee</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Client</a>
          									</li>
          								</ul>
          							</div>
          							<div className="me-3 dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									Status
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
          										<th>Name</th>
          										<th>Email</th>
          										<th>Created Date</th>
          										<th>Role</th>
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
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-32.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Anthony Lewis</a></h6>
          												</div>
          											</div>
          										</td>
                                                  <td>anthony@example.com</td>                                        
          										<td>12 Sep 2024</td>
          										<td>
          											<span className="inline-flex items-center badge badge-pink-transparent badge-xs">
          												Employee
          											</span>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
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
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-09.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Brian Villalobos</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>brian@example.com</td>                                        
          										<td>24 Oct 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-pink-transparent badge-xs">
          												Employee
          											</span>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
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
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-40.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Sophie Headrick</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>sophie@example.com</td>
          										<td>18 Feb 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-purple badge-xs">
          												Client
          											</span>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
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
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-33.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Stephan Peralt</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>peral@example.com</td>
          										<td>17 Oct 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-pink-transparent badge-xs">
          												Employee
          											</span>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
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
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-44.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Thomas Bordelon</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>thomas@example.com</td>
          										<td>20 Jul 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-purple badge-xs">
          												Client
          											</span>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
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
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-34.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Doglas Martini</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>martniwr@example.com</td>
          										<td>10 Apr 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-pink-transparent badge-xs">
          												Employee
          											</span>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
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
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-41.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Cameron Drake</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>cameron@example.com</td>
          										<td>29 Aug 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-purple badge-xs">
          												Client
          											</span>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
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
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-01.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Harvey Smith</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>harvey@example.com</td>
          										<td>22 Feb 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-pink-transparent badge-xs">
          												Employee
          											</span>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-danger badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Inactive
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
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-39.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Michael Walker</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>michael@example.com</td>
          										<td>03 Nov 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-purple badge-xs">
          												Client
          											</span>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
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
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-42.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Doris Crowley</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>doris@example.com</td>
          										<td>17 Dec 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-purple badge-xs">
          												Client
          											</span>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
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
