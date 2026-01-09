import { MainWrapper } from "@/components/layout/main-wrapper";

export default function OfferApprovalsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Offer Approvals</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Administration
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Offer Approvals</li>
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
          					</div>
          				</div>
          				
          
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5>Offer Approvals List</h5>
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
          									Job Title
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Accountant</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">App Developer</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Technician</a>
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
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Part time</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Internship</a>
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
          										<th>Job Title</th>
          										<th>Job Type</th>
          										<th>Pay</th>
          										<th>Annual IP</th>
          										<th>Long Term IP</th>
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
                                                  <td>
                                                      <div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-32.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
                                                          <p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
                                                              data-bs-target="#view_details">Anthony Lewis</a></p>
                                                          <span className="text-xs">Accountant</span>
                                                      </div>
                                                  </div>
          										</td>
                                                  <td>Accountant</td>
                                                  <td>Full Time</td>
                                                  <td>$20000</td>
                                                  <td>12%</td>
                                                  <td>No</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-warning badge-xs">
          												Requested
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2"><i className="ti ti-check"></i></a>
          												<a href="#" className=""><i className="ti ti-x"></i></a>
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
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-09.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
                                                          <p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
                                                              data-bs-target="#view_details">Brian Villalobos</a></p>
                                                          <span className="text-xs">Developer</span>
                                                      </div>
                                                  </div>
          										</td>
                                                  <td>App Developer</td>
                                                  <td>Part time</td>
                                                  <td>$25000</td>
                                                  <td>15%</td>
                                                  <td>No</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-danger badge-xs">
          												Rejected
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2"><i className="ti ti-check"></i></a>
          												<a href="#" className=""><i className="ti ti-x"></i></a>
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
                                                  <td>Internship</td>
                                                  <td>$15000</td>
                                                  <td>10%</td>
                                                  <td>No</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-success badge-xs">
          												Approved
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2"><i className="ti ti-check"></i></a>
          												<a href="#" className=""><i className="ti ti-x"></i></a>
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
                                                  <td>$25000</td>
                                                  <td>15%</td>
                                                  <td>No</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-danger badge-xs">
          												Rejected
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2"><i className="ti ti-check"></i></a>
          												<a href="#" className=""><i className="ti ti-x"></i></a>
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
                                                  <td>Others</td>
                                                  <td>$22000</td>
                                                  <td>13%</td>
                                                  <td>No</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-success badge-xs">
          												Approved
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2"><i className="ti ti-check"></i></a>
          												<a href="#" className=""><i className="ti ti-x"></i></a>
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
