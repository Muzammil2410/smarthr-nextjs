import { MainWrapper } from "@/components/layout/main-wrapper";

export default function DailyReportPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Daily Report</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									HR
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Daily Report</li>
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
                                                  <div className="flex items-center justify-between">
                                                      <div>
                                                          <p className="mb-1 text-xs font-normal truncate">Total Present</p>
                                                          <h4>300</h4>
                                                      </div>
          											<div className="leave-report-icon">
          												<a href="#"><span className="p-2 border rounded-full flex items-center justify-center border-primary bg-transparent-primary"><i className="text-primary ti ti-user-check"></i></span></a>
          											</div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                      
          
                                       
                                       <div className="flex col-lg-6 col-md-6">
                                          <div className="flex-1 card">
                                              <div className="card-body">
                                                  <div className="flex items-center justify-between">
                                                      <div>
                                                          <p className="mb-1 text-xs font-normal truncate">Completed Tasks</p>
                                                          <h4>100</h4>
                                                      </div>
          											<div className="leave-report-icon">
          												<a href="#"><span className="p-2 border rounded-full flex items-center justify-center border-success bg-transparent-success"><i className="text-green-600 ti ti-subtask"></i></span></a>
          											</div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                      
          
                                      
                                       <div className="flex col-lg-6 col-md-6">
                                          <div className="flex-1 card">
                                              <div className="card-body">
                                                  <div className="flex items-center justify-between">
                                                      <div>
                                                          <p className="mb-1 text-xs font-normal truncate">Total Absent</p>
                                                          <h4>15</h4>
                                                      </div>
          											<div className="leave-report-icon">
          												<a href="#"><span className="p-2 border rounded-full flex items-center justify-center border-danger bg-transparent-danger"><i className="text-red-600 ti ti-user-x"></i></span></a>
          											</div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                      
          
                                      
                                       <div className="flex col-lg-6 col-md-6">
                                          <div className="flex-1 card">
                                              <div className="card-body">
                                                  <div className="flex items-center justify-between">
                                                      <div>
                                                          <p className="mb-1 text-xs font-normal truncate">Pending Tasks</p>
                                                          <h4>125</h4>
                                                      </div>
          											<div className="leave-report-icon">
          												<a href="#"><span className="p-2 border rounded-full flex items-center justify-center border-skyblue bg-transparent-skyblue"><i className="ti ti-user-x text-skyblue"></i></span></a>
          											</div>
                                                  </div>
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
          										<h5>Daily Attendance</h5>
          									</div>
          									<div className="flex items-center">
          										<p className="me-2 mb-0 inline-flex items-center">
          											<i className="me-2 text-xs text-green-600 ti ti-square-filled"></i>
          											Present
          										</p>
          										<p className="mb-0 me-2 inline-flex items-center">
          											<i className="me-2 text-xs text-red-600 ti ti-square-filled"></i>
          											Absent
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
          								<div id="daily-report"> </div>
          							</div>
                                  </div>
                              </div>				
          				</div>
          
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5>Daily Attendance List</h5>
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
          									Select Status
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
          										<th>Name</th>
          										<th>Date</th>
          										<th>Department</th>
          										<th>Status</th>
          									</tr>
          								</thead>
          								<tbody>
          									<tr>
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-32.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
                                                          <div className="ms-2">
          													<p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
          														data-bs-target="#view_details">Anthony Lewis</a></p>
          													<span className="text-xs">Finance</span>
                                                      	</div>
          											</div>
          										</td>
                                                  <td>14 Jan 2024</td>
                                                  <td>Finance</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Present
          											</span>
          										</td>
          									</tr>
          									<tr>										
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
                                                  <td>14 Jan 2024</td>
                                                  <td>Application Development</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Present
          											</span>
          										</td>
          									</tr>
          									<tr>										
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
                                                  <td>14 Jan 2024</td>
                                                  <td>IT Management</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Present
          											</span>
          										</td>
          									</tr>
          									<tr>										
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
                                                  <td>14 Jan 2024</td>
                                                  <td>Web Development</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Present
          											</span>
          										</td>
          									</tr>
          									<tr>										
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
                                                  <td>14 Jan 2024</td>
                                                  <td>Sales</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Present
          											</span>
          										</td>
          									</tr>
          									<tr>										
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
                                                  <td>14 Jan 2024</td>
                                                  <td>UI / UX</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Present
          											</span>
          										</td>
          									</tr>
          									<tr>										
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
                                                  <td>14 Jan 2024</td>
                                                  <td>Account Management</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Present
          											</span>
          										</td>
          									</tr>
          									<tr>										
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
                                                  <td>14 Jan 2024</td>
                                                  <td>Marketing</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Present
          											</span>
          										</td>
          									</tr>
          									<tr>										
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
                                                  <td>14 Jan 2024</td>
                                                  <td>Administration</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-success badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Present
          											</span>
          										</td>
          									</tr>
          									<tr>										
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
                                                  <td>14 Jan 2024</td>
                                                  <td>Business Development</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-danger badge-xs">
                                                          <i className="me-1 ti ti-point-filled"></i>Absent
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
