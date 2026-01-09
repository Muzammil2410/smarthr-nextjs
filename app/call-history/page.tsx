import { MainWrapper } from "@/components/layout/main-wrapper";

export default function CallHistoryPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Call History</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Application
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Call History</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="head-icons">
          						<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          							<i className="ti ti-chevrons-up"></i>
          						</a>
          					</div>
          				</div>
          				
          
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5>Call History List</h5>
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
          									Call Type
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Incoming</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Outgoing</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Missed Call</a>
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
          										<th>Phone</th>
          										<th>Call Type</th>
          										<th>Duration</th>
          										<th>Date & Time</th>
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
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details">
          													<img src="/assets/img/users/user-32.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
                                                          <div className="ms-2">
          													<p className="mb-0 font-medium text-gray-900"><a href="#" data-bs-toggle="modal"  data-bs-target="#view_details">Anthony Lewis</a></p>
          													<span className="text-xs">anthony@example.com</span>
          												</div>
          											</div>
          										</td>
                                                  <td>(123) 4567 890</td>
                                                  <td>
          											<div className="inline-flex items-center">
          												<i className="me-2 text-green-600 ti ti-phone-incoming"></i>Incoming
          											</div>
          										</td>
                                                  <td>00.25</td>
                                                  <td>14 Jan 2024, 04:27 AM </td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#call_history"><i className="ti ti-eye"></i></a>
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
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details">
          													<img  src="/assets/img/users/user-09.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
                                                          <div className="ms-2">
          													<p className="mb-0 font-medium text-gray-900"><a href="#" data-bs-toggle="modal" data-bs-target="#view_details">Brian Villalobos</a></p>
          													<span className="text-xs">brian@example.com</span>
                                                      	</div>
          											</div>
          										</td>
                                                  <td>(179) 7382 829</td>
                                                  <td>
          											<div className="inline-flex items-center">
          												<i className="me-2 text-green-600 ti ti-phone-outgoing"></i>Outgoing
          											</div>
          										</td>
                                                  <td>00.10</td>
                                                  <td>21 Jan 2024, 03:19 AM</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#call_history"><i className="ti ti-eye"></i></a>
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
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details">
          													<img src="/assets/img/users/user-01.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
                                                          <div className="ms-2">
                                                          	<p className="mb-0 font-medium text-gray-900"><a href="#" data-bs-toggle="modal" data-bs-target="#view_details">Harvey Smith</a></p>
                                                          	<span className="text-xs">harvey@example.com</span>
          												</div>
                                                      </div>
          										</td>                             
                                                  <td>(184) 2719 738</td>
                                                  <td>
          											<div className="inline-flex items-center">
          												<i className="me-2 text-green-600 ti ti-video"></i>Incoming
          											</div>
          										</td>
                                                  <td>00.40</td>
                                                  <td>20 Feb 2024, 12:15 PM</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#call_history"><i className="ti ti-eye"></i></a>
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
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal"  data-bs-target="#view_details">
          													<img src="/assets/img/users/user-33.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
                                                          <div className="ms-2">
                                                         		<p className="mb-0 font-medium text-gray-900"><a href="#" data-bs-toggle="modal" data-bs-target="#view_details">peral@example.com</a></p>
                                                          	<span className="text-xs">peral@example.com</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>(193) 7839 748</td>
                                                  <td>
          											<div className="inline-flex items-center">
          												<i className="me-2 text-red-600 ti ti-phone-x"></i>Missed Call
          											</div>
          										</td>
                                                  <td>00.00</td>
                                                  <td>15 Mar 2024, 12:11 AM</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#call_history"><i className="ti ti-eye"></i></a>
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
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-33.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
                                                          	<p className="mb-0 font-medium text-gray-900"><a href="#" data-bs-toggle="modal" data-bs-target="#view_details">Doglas Martini</a></p>
                                                          	<span className="text-xs">martniwr@example.com</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>(183) 9302 890</td>
                                                  <td>
          											<div className="inline-flex items-center">
          												<i className="me-2 text-green-600 ti ti-video"></i>Outgoing
          											</div>
          										</td>
                                                  <td>00.35</td>
                                                  <td>12 Apr 2024, 05:48 PM</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#call_history"><i className="ti ti-eye"></i></a>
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
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details">
          													<img src="/assets/img/users/user-02.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
                                                          <div className="ms-2">
                                                          	<p className="mb-0 font-medium text-gray-900"><a href="#" data-bs-toggle="modal"
                                                              data-bs-target="#view_details">Linda Ray</a></p>
                                                         		<span className="text-xs">ray456@example.com</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>(120) 3728 039</td>
                                                  <td>
          											<div className="inline-flex items-center">
          												<i className="me-2 text-green-600 ti ti-phone-incoming"></i>Incomiing
          											</div>
          										</td>
                                                  <td>01.40</td>
                                                  <td>20 Apr 2024, 06:11 PM</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#call_history"><i className="ti ti-eye"></i></a>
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
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details">
          													<img src="/assets/img/users/user-35.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
                                                          <div className="ms-2">
                                                          	<p className="mb-0 font-medium text-gray-900"><a href="#" data-bs-toggle="modal"
                                                              data-bs-target="#view_details">Elliot Murray</a></p>
                                                          	<span className="text-xs">murray@example.com</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>(102) 8480 832</td>
                                                  <td>
          											<div className="inline-flex items-center">
          												<i className="me-2 text-red-600 ti ti-video"></i>Missed call
          											</div>
          										</td>
                                                  <td>00.00</td>
                                                  <td>06 Jul 2024, 07:15 PM</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#call_history"><i className="ti ti-eye"></i></a>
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
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details">
          													<img src="/assets/img/users/user-36.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
                                                          <div className="ms-2">
                                                          	<p className="mb-0 font-medium text-gray-900"><a href="#" data-bs-toggle="modal"
                                                              data-bs-target="#view_details">Rebecca Smtih</a></p>
                                                          	<span className="text-xs">smtih@example.com</span>
          												</div>
          											</div>
          										</td>
                                                  <td>(162) 8920 713</td>
                                                  <td>
          											<div className="inline-flex items-center">
          												<i className="me-2 text-green-600 ti ti-phone-outgoing"></i>Outgoing
          											</div>
          										</td>
                                                  <td>00.45</td>
                                                  <td>02 Sep 2024, 09:21 PM</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#call_history"><i className="ti ti-eye"></i></a>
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
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/users/user-37.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
                                                          	<p className="mb-0 font-medium text-gray-900"><a href="#" data-bs-toggle="modal"
                                                              data-bs-target="#view_details">Connie Waters</a></p>
                                                          	<span className="text-xs">connie@example.com</span>
          												</div>
          											</div>
          										</td>
                                                  <td>(189) 0920 723</td>
                                                  <td>
          											<div className="inline-flex items-center">
          												<i className="me-2 text-green-600 ti ti-phone-incoming"></i>Incoming
          											</div>
          										</td>
                                                  <td>00.50</td>
                                                  <td>15 Nov 2024, 12:44 PM</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#call_history"><i className="ti ti-eye"></i></a>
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
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details">
          													<img src="/assets/img/users/user-38.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
                                                          <div className="ms-2">
                                                         		<p className="mb-0 font-medium text-gray-900"><a href="#" data-bs-toggle="modal"
                                                              data-bs-target="#view_details">Lori Broaddus</a></p>
                                                         		<span className="text-xs">broaddus@example.com</span>
          												</div>
          											</div>
          										</td>
                                                  <td>(168) 8392 823</td>
                                                  <td>
          											<div className="inline-flex items-center">
          												<i className="me-2 text-red-600 ti ti-phone-x"></i>Missed call
          											</div>
          										</td>
                                                  <td>00.00</td>
                                                  <td>10 Dec 2024, 11:23 PM</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#call_history"><i className="ti ti-eye"></i></a>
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
          
          			<div className="bg-white p-3 hidden sm:flex items-center justify-between border-t footer">
          				<p className="mb-0">2014 - 2025 &copy; SmartHR.</p>
          				<p>Designed &amp; Developed By <a href="javascript:void(0);" className="text-primary">Dreams</a></p>
          			</div>
        </div>
      </div>
    </MainWrapper>
  );
}
