import { MainWrapper } from "@/components/layout/main-wrapper";

export default function AptitudeResultPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Aptitude Result</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Administration
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Aptitude Result</li>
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
          				
          
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5>Aptitude Result List</h5>
          						<div className="flex-wrap flex items-center my-xl-auto right-content row-gap-3">
                                      <div className="me-3">
          								<div className="relative input-icon-end">
          									<input type="text" className="form-control date-range bookingrange" placeholder="dd/mm/yyyy - dd/mm/yyyy" />
          									<span className="input-icon-addon">
          										<i className="ti ti-chevron-down"></i>
          									</span>
          								</div>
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
          										<th>Job Title</th>
          										<th>Department</th>
          										<th>Category Wise Mark</th>
          										<th>Total Mark</th>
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
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal"  data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-09.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
                                                          	<p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
                                                              data-bs-target="#view_details">Anthony Lewis</a></p>
                                                          	<span className="text-xs">Accountant</span>
                                                      	</div>
          											</div>
          										</td>
                                                  <td>Accountant</td>
                                                  <td>Finance</td>
                                                  <td>
                                                      <div>
                                                          <p className="mb-0">html - 1</p>
                                                          <p className="mb-0">Level1 - 0</p>
                                                      </div>
                                                  </td>
                                                  <td>1</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Action Pending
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
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-01.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
          														data-bs-target="#view_details">Brian Villalobos</a></p>
          													<span className="text-xs">Developer</span>
          												</div>
          											</div>
          										</td>
                                                  <td>App Developer</td>
                                                  <td>Application Development</td>
                                                  <td>
                                                      <div>
                                                          <p className="mb-0">html - 1</p>
                                                          <p className="mb-0">level - 0</p>
                                                      </div>
                                                  </td>
                                                  <td>1</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Action Pending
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
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-01.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
                                                          <p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
                                                              data-bs-target="#view_details">Harvey Smith</a></p>
                                                          	<span className="text-xs">Technician</span>
          												</div>
          											</div>
          										</td>
                                                  <td>Technician</td>
                                                  <td>IT Management</td>
                                                  <td>
                                                      <div>
                                                          <p className="mb-0">html - 1</p>
                                                          <p className="mb-0">level - 0</p>
                                                      </div>
                                                  </td>
                                                  <td>1</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Action Pending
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
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-33.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
                                                          <p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
                                                              data-bs-target="#view_details">Stephan Peralt</a></p>
                                                         		<span className="text-xs">Developer</span>
          												</div>
          											</div>
          										</td>
                                                  <td>Web Developer</td>
                                                  <td>Web Development</td>
                                                  <td>
                                                      <div>
                                                          <p className="mb-0">html - 1</p>
                                                          <p className="mb-0">level - 0</p>
                                                      </div>
                                                  </td>
                                                  <td>1</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Action Pending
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
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-34.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
                                                          	<p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
                                                              data-bs-target="#view_details">Doglas Martini</a></p>
                                                         		 <span className="text-xs">Designer</span>
          												</div>
          											</div>
          										</td>
                                                  <td>Designer</td>
                                                  <td>UI / UX</td>
                                                  <td>
                                                      <div>
                                                          <p className="mb-0">html - 1</p>
                                                          <p className="mb-0">level - 0</p>
                                                      </div>
                                                  </td>
                                                  <td>1</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Action Pending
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
