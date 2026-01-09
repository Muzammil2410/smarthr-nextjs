import { MainWrapper } from "@/components/layout/main-wrapper";

export default function LeaveReportPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Leave Report</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									HR
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Leave Report</li>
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
                                                  <div className="mb-2 overflow-hidden flex items-center justify-between">
                                                      <div>
                                                          <p className="mb-1 text-xs font-normal truncate">Total Leaves</p>
                                                          <h4>15</h4>
                                                      </div>
          											<div className="leave-report-icon">
          												<a href="#"><span className="p-2 border rounded-full flex items-center justify-center border-primary bg-transparent-primary"><i className="text-primary ti ti-calendar-x"></i></span></a>
          											</div>
                                                  </div>
          										<div className="p-2 bg-gray-100 br-5">
          											<div className="flex items-center justify-between">
          												<p className="mb-0 text-xs font-normal">Last Month</p>
          												<span className="text-xs font-normal text-green-600 flex items-center"><i className="me-1 text-green-600 ti ti-arrow-wave-right-up"></i>+17.02%</span>
          											</div>
          										</div>
                                              </div>
                                          </div>
                                      </div>
                                      
          
                                       
                                      <div className="flex col-lg-6 col-md-6">
                                          <div className="flex-1 card">
                                              <div className="card-body">
                                                  <div className="mb-2 overflow-hidden flex items-center justify-between">
                                                      <div>
                                                          <p className="mb-1 text-xs font-normal truncate">Approved Leaves</p>
                                                          <h4>15</h4>
                                                      </div>
          											<div className="leave-report-icon">
          												<a href="#"><span className="p-2 border rounded-full flex items-center justify-center border-success bg-transparent-success"><i className="text-green-600 ti ti-calendar-x"></i></span></a>
          											</div>
                                                  </div>
          										<div className="p-2 bg-gray-100 br-5">
          											<div className="flex items-center justify-between">
          												<p className="mb-0 text-xs font-normal">Last Month</p>
          												<span className="text-xs font-normal text-green-600 flex items-center"><i className="me-1 text-green-600 ti ti-arrow-wave-right-up"></i>+17.02%</span>
          											</div>
          										</div>
                                                  
                                              </div>
                                          </div>
                                      </div>
                                      
          
                                      
          							<div className="flex col-lg-6 col-md-6">
                                          <div className="flex-1 card">
                                              <div className="card-body">
                                                  <div className="mb-2 overflow-hidden flex items-center justify-between">
                                                      <div>
                                                          <p className="mb-1 text-xs font-normal truncate">Pending Requests</p>
                                                          <h4>5</h4>
                                                      </div>
          											<div className="leave-report-icon">
          												<a href="#"><span className="p-2 border rounded-full flex items-center justify-center border-skyblue bg-transparent-skyblue"><i className="ti ti-calendar-x text-skyblue"></i></span></a>
          											</div>
                                                  </div>
          										<div className="p-2 bg-gray-100 br-5">
          											<div className="flex items-center justify-between">
          												<p className="mb-0 text-xs font-normal">Last Month</p>
          												<span className="text-xs font-normal text-green-600 flex items-center"><i className="me-1 text-green-600 ti ti-arrow-wave-right-up"></i>+17.02%</span>
          											</div>
          										</div>
                                                  
                                              </div>
                                          </div>
                                      </div>
                                      
          
                                      
                                      <div className="flex col-lg-6 col-md-6">
                                          <div className="flex-1 card">
                                              <div className="card-body">
                                                  <div className="mb-2 overflow-hidden flex items-center justify-between">
                                                      <div>
                                                          <p className="mb-1 text-xs font-normal truncate">Rejected Leaves</p>
                                                          <h4>5</h4>
                                                      </div>
          											<div className="leave-report-icon">
          												<a href="#"><span className="p-2 border rounded-full flex items-center justify-center border-danger bg-transparent-danger"><i className="text-red-600 ti ti-calendar-x"></i></span></a>
          											</div>
                                                  </div>
          										<div className="p-2 bg-gray-100 br-5">
          											<div className="flex items-center justify-between">
          												<p className="mb-0 text-xs font-normal">Last Month</p>
          												<span className="text-xs font-normal text-green-600 flex items-center"><i className="me-1 text-green-600 ti ti-arrow-wave-right-up"></i>+17.02%</span>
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
          								<div className="flex-wrap flex justify-between items-center row-gap-2">
          									<div className="flex items-center">
          										<span className="me-2"><i className="text-red-600 ti ti-chart-bar"></i></span>
          										<h5>Leaves </h5>
          									</div>
          									<div className="flex items-center">
          										<p className="me-2 mb-0 inline-flex items-center">
          											<i className="me-2 text-xs text-green-600 ti ti-square-filled"></i>
          											Annual 
          										</p>
          										<p className="mb-0 me-2 inline-flex items-center">
          											<i className="me-2 text-xs text-yellow-600 ti ti-square-filled"></i>
          											Casual
          										</p>
          										<p className="mb-0 me-2 inline-flex items-center">
          											<i className="me-2 text-xs text-gray-900 ti ti-square-filled"></i>
          											Medical
          										</p>
          										<p className="inline-flex items-center">
          											<i className="me-2 text-xs text-primary ti ti-square-filled"></i>
          											Others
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
          								<div id="leave-report"> </div>
          							</div>
                                  </div>
                              </div>
          				</div>
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5>Invoice List</h5>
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
          									$0.00 - $0.00
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">$3000</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">$2500</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">$2800</a>
          									</li>
          								</ul>
          							</div>
                                      <div className="me-3 dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									Select Status
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Paid</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Sent</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Partially Paid</a>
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
          										<th>Invoice ID</th>
          										<th>Client Name</th>
          										<th>Company Name</th>
          										<th>Created Date</th>
          										<th>Due Date</th>
          										<th>Amount</th>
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
          										<td><a href="/invoice-details" className="link-default">Inv-001</a></td>
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/reports/user-01.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
          														data-bs-target="#view_details">Michael Walker</a></p>
          													<span className="text-xs">CEO</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>BrightWave Innovations</td>
                                                  <td>14 Jan 2024</td>
                                                  <td>15 Jan 2024</td>
                                                  <td>$3000</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-success badge-xs">
                                                          Paid
          											</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td><a href="/invoice-details" className="link-default">Inv-002</a></td>
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/reports/user-02.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
          														data-bs-target="#view_details">Sophie Headrick</a></p>
          													<span className="text-xs">Manager</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>Stellar Dynamics</td>
                                                  <td>21 Jan 2024</td>
                                                  <td>25 Jan 2024</td>
                                                  <td>$2500</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-purple badge-xs">
                                                          Sent
          											</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td><a href="/invoice-details" className="link-default">Inv-003</a></td>
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/reports/user-03.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
          														data-bs-target="#view_details">Cameron Drake</a></p>
          													<span className="text-xs">Director</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>Quantum Nexus</td>
                                                  <td>20 Feb 2024</td>
                                                  <td>22 Feb 2024</td>
                                                  <td>$2800</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-warning badge-xs">
                                                          Partially Paid
          											</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td><a href="/invoice-details" className="link-default">Inv-004</a></td>
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/reports/user-04.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
          														data-bs-target="#view_details">Doris Crowley</a></p>
          													<span className="text-xs">Consultant</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>EcoVision Enterprises</td>
                                                  <td>15 Mar 2024</td>
                                                  <td>17 Mar 2024</td>
                                                  <td>$3300</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-purple badge-xs">
                                                          Sent
          											</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td><a href="/invoice-details" className="link-default">Inv-005</a></td>
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/reports/user-05.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
          														data-bs-target="#view_details">Thomas Bordelon</a></p>
          													<span className="text-xs">Manager</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>Aurora Technologies</td>
                                                  <td>12 Apr 2024</td>
                                                  <td>16 Apr 2024</td>
                                                  <td>$3600</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-success badge-xs">
                                                          Paid
          											</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td><a href="/invoice-details" className="link-default">Inv-006</a></td>
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/reports/user-06.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
          														data-bs-target="#view_details">Kathleen Gutierrez</a></p>
          													<span className="text-xs">Director</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>BlueSky Ventures</td>
                                                  <td>20 Apr 2024</td>
                                                  <td>21 Apr 2024</td>
                                                  <td>$2000</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-warning badge-xs">
                                                          Partially Paid
          											</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td><a href="/invoice-details" className="link-default">Inv-007</a></td>
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/reports/user-07.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
          														data-bs-target="#view_details">Bruce Wright</a></p>
          													<span className="text-xs">CEO</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>TerraFusion Energy</td>
                                                  <td>06 Jul 2024</td>
                                                  <td>06 Jul 2024</td>
                                                  <td>$3400</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-purple badge-xs">
                                                          Sent
          											</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td><a href="/invoice-details" className="link-default">Inv-008</a></td>
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/reports/user-08.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
          														data-bs-target="#view_details">Estelle Morgan</a></p>
          													<span className="text-xs">Manager</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>UrbanPulse Design</td>
                                                  <td>02 Sep 2024</td>
                                                  <td>04 Sep 2024</td>
                                                  <td>$4000</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-success badge-xs">
                                                          Paid
          											</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td><a href="/invoice-details" className="link-default">Inv-009</a></td>
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/reports/user-09.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
          														data-bs-target="#view_details">Stephen Dias</a></p>
          													<span className="text-xs">CEO</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>Nimbus Networks</td>
                                                  <td>15 Nov 2024</td>
                                                  <td>15 Nov 2024</td>
                                                  <td>$4500</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-warning badge-xs">
                                                          Partially Paid
          											</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td><a href="/invoice-details" className="link-default">Inv-010</a></td>
                                                  <td>
          											<div className="flex items-center">
                                                          <a href="#" className="avatar avatar-md" data-bs-toggle="modal" data-bs-target="#view_details"><img
                                                              src="/assets/img/reports/user-10.jpg" className="rounded-full img-fluid" alt="img" /></a>
                                                          <div className="ms-2">
          													<p className="mb-0 text-gray-900"><a href="#" data-bs-toggle="modal"
          														data-bs-target="#view_details">Angela Thomas</a></p>
          													<span className="text-xs">Consultant</span>
          												</div>
                                                      </div>
          										</td>
                                                  <td>Epicurean Delights</td>
                                                  <td>10 Dec 2024</td>
                                                  <td>11 Dec 2024</td>
                                                  <td>$3800</td>
                                                  <td>
          											<span className="inline-flex items-center badge badge-soft-success badge-xs">
                                                          Paid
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
