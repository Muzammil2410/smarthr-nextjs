import { MainWrapper } from "@/components/layout/main-wrapper";

export default function EmployeeReportPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Employee Report</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									HR
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Employee Report</li>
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
                                                  <div className="overflow-hidden mb-2 flex items-center">
          											<span className="me-2"><img src="/assets/img/reports-img/employee-report-icon.svg" alt="Img" className="img-fluid" /></span>
          										   <div>
          												<p className="mb-1 text-sm font-normal truncate">Total Employee</p>
          												<h5>600</h5>
          										   </div>
          										</div>
          										<div>
          											<p className="text-xs font-normal flex items-center truncate"><span className="me-1 text-green-600 text-xs flex items-center"><i className="me-1 ti ti-arrow-wave-right-up"></i>+20.01%</span>from last week</p>
          										</div>
                                              </div>
                                          </div>
                                      </div>
                                      
          
                                      
          							<div className="flex col-lg-6 col-md-6">
                                          <div className="flex-1 card">
                                              <div className="card-body">
                                                  <div className="overflow-hidden mb-2 flex items-center">
          											<span className="me-2"><img src="/assets/img/reports-img/employee-report-success.svg" alt="Img" className="img-fluid" /></span>
          										   <div>
          												<p className="mb-1 text-sm font-normal truncate">Active Employee</p>
          												<h5>600</h5>
          										   </div>
          										</div>
          										<div>
          											<p className="text-xs font-normal flex items-center truncate"><span className="me-1 text-green-600 text-xs flex items-center"><i className="me-1 ti ti-arrow-wave-right-up"></i>+20.01%</span>from last week</p>
          										</div>
                                              </div>
                                          </div>
                                      </div>
                                      
          
                                      
          							<div className="flex col-lg-6 col-md-6">
                                          <div className="flex-1 card">
                                              <div className="card-body">
                                                  <div className="overflow-hidden mb-2 flex items-center">
          											<span className="me-2"><img src="/assets/img/reports-img/employee-report-info.svg" alt="Img" className="img-fluid" /></span>
          										   <div>
          												<p className="mb-1 text-sm font-normal truncate">New Employee</p>
          												<h5>600</h5>
          										   </div>
          										</div>
          										<div>
          											<p className="text-xs font-normal flex items-center truncate"><span className="me-1 text-green-600 text-xs flex items-center"><i className="me-1 ti ti-arrow-wave-right-up"></i>+20.01%</span>from last week</p>
          										</div>
                                              </div>
                                          </div>
                                      </div>
                                      
          
                                      
                                      <div className="flex col-lg-6 col-md-6">
                                          <div className="flex-1 card">
                                              <div className="card-body">
                                                  <div className="overflow-hidden mb-2 flex items-center">
          											<span className="me-2"><img src="/assets/img/reports-img/employee-report-danger.svg" alt="Img" className="img-fluid" /></span>
          										   <div>
          												<p className="mb-1 text-sm font-normal truncate">Inactive Employee</p>
          													<h5>600</h5>
          										   </div>
          										</div>
          										<div>
          											<p className="text-xs font-normal flex items-center truncate"><span className="me-1 text-green-600 text-xs flex items-center"><i className="me-1 ti ti-arrow-wave-right-up"></i>+20.01%</span>from last week</p>
          										</div>
                                              </div>
                                          </div>
                                      </div>
                                      
                                  </div>
                              </div>
          					<div className="flex col-xl-6">
                                 <div className="flex-1 card">
          							<div className="border-0 pb-0 card-header">
          								<div className="flex-wrap flex justify-between items-center row-gap-2">
          									<div className="flex items-center">
          										<span className="me-2"><i className="text-red-600 ti ti-chart-bar"></i></span>
          										<h5>Employee </h5>
          									</div>
          									<div className="flex items-center">
          										<p className="me-3 mb-0 inline-flex items-center">
          											<i className="me-2 text-xs text-green-600 ti ti-square-filled"></i>
          											Active Employees
          										</p>
          										<p className="inline-flex items-center">
          											<i className="me-2 mb-0 text-xs ti ti-square-filled text-gray-1"></i>
          											Inactive Employees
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
          								<div id="employee-reports"></div>
          							</div>
          						</div>
                              </div>					
          				</div>
          
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5>Employees List</h5>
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
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Present</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Absent</a>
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
          										<th>Emp ID</th>
          										<th>Name</th>
          										<th>Email</th>
          										<th>Department</th>
          										<th>Phone</th>
          										<th>Joining Date</th>
          										<th>Status</th>
          									</tr>
          								</thead>
          								<tbody>
          									<tr>
                                                  <td><a href="/employee-details" className="link-default">Emp-001</a></td>
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-32.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
          														data-bs-target="#view_details">Anthony Lewis</a></p>
          													<span className="text-xs">Finance</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>anthony@example.com</td>
                                                  <td>Finance</td>
                                                  <td>(123) 4567 890</td>
                                                  <td>12 Sep 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          									</tr>
          									<tr>	
                                                  <td><a href="/employee-details" className="link-default">Emp-002</a></td>									
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-09.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
          														data-bs-target="#view_details">Brian Villalobos</a></p>
          													<span className="text-xs">Developer</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>brian@example.com</td>
                                                  <td>Application Development</td>
                                                  <td>(179) 7382 829</td>
                                                  <td>24 Oct 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          									</tr>
          									<tr>
                                                  <td><a href="/employee-details" className="link-default">Emp-003</a></td>								
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-01.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
          														data-bs-target="#view_details">Harvey Smith</a></p>
          													<span className="text-xs">Developer</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>harvey@example.com</td>
                                                  <td>IT Management</td>                                        
                                                  <td>(184) 2719 738</td>
                                                  <td>18 Feb 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          									</tr>
          									<tr>
                                                  <td><a href="/employee-details" className="link-default">Emp-004</a></td>								
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-33.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
          														data-bs-target="#view_details">Stephan Peralt</a></p>
          													<span className="text-xs">Executive Officer</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>peral@example.com</td>
                                                  <td>Web Development</td>
                                                  <td>(193) 7839 748</td>
                                                  <td>17 Oct 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          									</tr>
          									<tr>
                                                  <td><a href="/employee-details" className="link-default">Emp-005</a></td>								
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-33.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
          														data-bs-target="#view_details">Doglas Martini</a></p>
          													<span className="text-xs">Manager</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>martniwr@example.com</td>
                                                  <td>Sales</td>
                                                  <td>(183) 9302 890</td>
                                                  <td>20 Jul 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          									</tr>
          									<tr>
                                                  <td><a href="/employee-details" className="link-default">Emp-006</a></td>								
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-02.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
          														data-bs-target="#view_details">Linda Ray</a></p>
          													<span className="text-xs">Finance</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>ray456@example.com</td>
                                                  <td>UI / UX</td>
                                                  <td>(120) 3728 039</td>
                                                  <td>10 Apr 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          									</tr>
          									<tr>
                                                  <td><a href="/employee-details" className="link-default">Emp-007</a></td>							
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-35.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
          														data-bs-target="#view_details">Elliot Murray</a></p>
          													<span className="text-xs">Finance</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>murray@example.com</td>
                                                  <td>Account Management</td>
                                                  <td>(102) 8480 832</td>
                                                  <td>29 Aug 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          									</tr>
          									<tr>
                                                  <td><a href="/employee-details" className="link-default">Emp-008</a></td>							
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-36.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
          														data-bs-target="#view_details">Rebecca Smtih</a></p>
          													<span className="text-xs">Executive</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>smtih@example.com</td>
                                                  <td>Marketing</td>
                                                  <td>(162) 8920 713</td>
                                                  <td>22 Feb 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-danger badge-sm">
                                                          <i className="me-1 ti ti-point-filled"></i>Inactive
          											</span>
          										</td>
          									</tr>
          									<tr>
                                                  <td><a href="/employee-details" className="link-default">Emp-009</a></td>								
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-37.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
          														data-bs-target="#view_details">Connie Waters</a></p>
          													<span className="text-xs">Developer</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>connie@example.com</td>
                                                  <td>Administration</td>
                                                  <td>(189) 0920 723</td>
                                                  <td>03 Nov 2024</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          									</tr>
          									<tr>
                                                  <td><a href="/employee-details" className="link-default">Emp-010</a></td>								
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-38.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
          														data-bs-target="#view_details">Lori Broaddus</a></p>
          													<span className="text-xs">Developer</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>broaddus@example.com</td>
                                                  <td>Business Development</td>
                                                  <td>(168) 8392 823</td>
                                                  <td>17 Dec 2024</td>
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
