import { MainWrapper } from "@/components/layout/main-wrapper";

export default function InvoicePage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Invoices</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									HR
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Invoices</li>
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
          							<a href="/add-invoices" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Invoices</a>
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
          						<h5>Invoices List</h5>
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
          									$0.00 - $00
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">$0.00 - $00</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">$3000</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">$2500</a>
          									</li>
          								</ul>
          							</div>
          							<div className="me-3 dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									Select Status
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Accepted</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">sent</a>
          									</li>
                                              <li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Expired</a>
          									</li>
                                              <li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Declined</a>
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
          										<th>Client Name</th>
                                                  <th></th>
          										<th>Company Name</th>
          										<th>Estimate Date</th>
          										<th>Expiry Date</th>
                                                  <th>Amount</th>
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
                                                  <td className="text-blue-600">Inv-001</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-09.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Michael Walker</a></h6>
                                                              <span className="mt-1 block">CEO</span>
          												</div>
          											</div>
          										</td>
          										<td>BrightWave Innovations</td>
          										<td>14 Jan 2024</td>
          										<td>15 Jan 2024</td>
                                                  <td>$3000</td>
                                                  <td><span className="badge badge-soft-success"><i className="ti ti-point-filled"></i>Sent</span></td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                  <td className="text-blue-600">Inv-002</td>
          										<td>
                                                     
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-40.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Sophie Headrick</a></h6>
                                                              <span className="mt-1 block">Manager</span>
          												</div>
          											</div>
          										</td>
          										<td>Stellar Dynamics</td>
          										<td>21 Jan 2024</td>
          										<td>25 Jan 2024</td>
                                                  <td>$2500</td>
                                                  <td><span className="badge badge-soft-purple"><i className="ti ti-point-filled"></i>Sent</span></td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                  <td className="text-blue-600">Inv-003</td>
          										<td>
                                                    
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-41.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Cameron Drake</a></h6>
                                                              <span className="mt-1 block">Director</span>
          												</div>
          											</div>
          										</td>
          										<td>Quantum Nexus</td>
          										<td>20 Feb 2024</td>
          										<td>22 Feb 2024</td>
                                                  <td>$2800</td>
                                                  <td><span className="badge badge-soft-purple"><i className="ti ti-point-filled"></i>Expired</span></td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                  <td className="text-blue-600">Inv-004</td>
          										<td>
                                                      
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-42.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Doris Crowley</a></h6>
                                                              <span className="mt-1 block">Consultant</span>
          												</div>
          											</div>
          										</td>
          										<td>EcoVision Enterprises</td>
          										<td>15 Mar 2024</td>
          										<td>17 Mar 2024</td>
                                                  <td>$3300</td>
                                                  <td><span className="badge badge-soft-purple"><i className="ti ti-point-filled"></i>Accepted</span></td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                  <td className="text-blue-600">Inv-005</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-44.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Thomas Bordelon</a></h6>
                                                              <span className="mt-1 block">Manager</span>
          												</div>
          											</div>
          										</td>
          										<td>Aurora Technologies</td>
          										<td>12 Apr 2024</td>
          										<td>16 Apr 2024</td>
                                                  <td>$3600</td>
                                                  <td><span className="badge badge-soft-purple"><i className="ti ti-point-filled"></i>Declined</span></td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                  <td className="text-blue-600">Inv-006</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-45.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Kathleen Gutierrez</a></h6>
                                                              <span className="mt-1 block">Director</span>
          												</div>
          											</div>
          										</td>
          										<td>BlueSky Ventures</td>
          										<td>20 Apr 2024</td>
          										<td>21 Apr 2024</td>
                                                  <td>$2000</td>
                                                  <td><span className="badge badge-soft-purple"><i className="ti ti-point-filled"></i>sent</span></td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                  <td className="text-blue-600">Inv-007</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-46.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Bruce Wright</a></h6>
                                                              <span className="mt-1 block">CEO</span>
          												</div>
          											</div>
          										</td>
          										<td>TerraFusion Energy</td>
          										<td>06 Jul 2024</td>
          										<td>06 Jul 2024</td>
                                                  <td>$3400</td>
                                                  <td><span className="badge badge-soft-purple"><i className="ti ti-point-filled"></i>Expired</span></td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                  <td className="text-blue-600">Inv-008</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-47.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Estelle Morgan</a></h6>
                                                              <span className="mt-1 block">Manager</span>
          												</div>
          											</div>
          										</td>
          										<td>UrbanPulse Design</td>
          										<td>02 Sep 2024</td>
          										<td>04 Sep 2024</td>
                                                  <td>$4000</td>
                                                  <td><span className="badge badge-soft-purple"><i className="ti ti-point-filled"></i>Declined</span></td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                  <td className="text-blue-600">Inv-009</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-48.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Stephen Dias</a></h6>
                                                              <span className="mt-1 block">CEO</span>
          												</div>
          											</div>
          										</td>
          										<td>Nimbus Networks</td>
          										<td>15 Nov 2024</td>
          										<td>15 Nov 2024</td>
                                                  <td>$4500</td>
                                                  <td>
          											<div>
          												<span className="flex badge badge-soft-purple"><i className="ti ti-point-filled"></i>Accepted</span>
          											</div>
          											
          										</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2"><i className="ti ti-edit"></i></a>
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
                                                  <td className="text-blue-600">Inv-010</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-43.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Angela Thomas</a></h6>
                                                              <span className="mt-1 block">Consultant</span>
          												</div>
          											</div>
          										</td>
          										<td>Epicurean Delights</td>
          										<td>10 Dec 2024</td>
          										<td>11 Dec 2024</td>
                                                  <td>$3800</td>
                                                  <td><span className="badge badge-soft-purple"><i className="ti ti-point-filled"></i>sent</span></td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2"><i className="ti ti-edit"></i></a>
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
