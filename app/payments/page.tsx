import { MainWrapper } from "@/components/layout/main-wrapper";

export default function PaymentsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Payments</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									HR
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Payments</li>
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
          						<h5>Payment List</h5>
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
          										
          										<th>Invoice ID</th>
          										<th>Client Name</th>
          										<th>Company Name</th>
          										<th>Payment Type</th>
          										<th>Paid Date</th>
          										
          										<th>Paid Amount</th>
          									</tr>
          								</thead>
          								<tbody>
          									<tr>
          										<td><a href="/invoice-details" className="link-info"> Inv-001</a></td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-39.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Michael Walker</a></h6>
                                                              <span className="mt-1 block">CEO</span>
          												</div>
          											</div>
          										</td>
          										<td>BrightWave Innovations</td>
          										<td>Paypal</td>
          										<td>15 Jan 2024</td>
          										<td>$3000</td>
                                              </tr>
                                              <tr>
          										<td><a href="/invoice-details" className="link-info">Inv-002</a></td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-40.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Sophie Headrick Manager</a></h6>
                                                              <span className="mt-1 block">Manager</span>
          												</div>
          											</div>
          										</td>
          										<td>Stellar Dynamics</td>
          										<td>Paypal</td>
          										<td>25 Jan 2024</td>
          										<td>$2500</td>
                                              </tr>
                                              <tr>
          										<td><a href="/invoice-details" className="link-info">Inv-003</a></td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-41.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Cameron Drake Director</a></h6>
                                                              <span className="mt-1 block">Director</span>
          												</div>
          											</div>
          										</td>
          										<td>Quantum Nexus</td>
          										<td>Paypal</td>
          										<td>22 Feb 2024</td>
          										<td>$2800</td>
          										</tr>
                                                  <tr>
          											<td><a href="/invoice-details" className="link-info">Inv-004</a></td>
                                                      <td>
                                                          <div className="flex items-center file-name-icon">
                                                              <a href="#" className="avatar avatar-md avatar-rounded">
                                                                  <img src="/assets/img/users/user-42.jpg" className="img-fluid" alt="img" />
                                                              </a>
                                                              <div className="ms-2">
                                                                  <h6 className="font-medium"><a href="#">Doris Crowley Consultant</a></h6>
                                                                  <span className="mt-1 block">Consultant</span>
                                                              </div>
                                                          </div>
                                                      </td>
                                                      <td>EcoVision Enterprises</td>
                                                      <td>Paypal</td>
                                                      <td>17 Mar 2024</td>
                                                      <td>$3300</td>
                                                      </tr>
                                                      <tr>
          												<td><a href="/invoice-details" className="link-info">Inv-005</a></td>
                                                          <td>
                                                              <div className="flex items-center file-name-icon">
                                                                  <a href="#" className="avatar avatar-md avatar-rounded">
                                                                      <img src="/assets/img/users/user-43.jpg" className="img-fluid" alt="img" />
                                                                  </a>
                                                                  <div className="ms-2">
                                                                      <h6 className="font-medium"><a href="#">Thomas Bordelon</a></h6>
                                                                      <span className="mt-1 block">Manager</span>
                                                                  </div>
                                                              </div>
                                                          </td>
                                                          <td>Aurora Technologies</td>
                                                          <td>Paypal</td>
                                                          <td>16 Apr 2024</td>
                                                          <td>$3600</td>
                                                      </tr>
                                                      
                                                      <tr>
          												<td><a href="/invoice-details" className="link-info">Inv-006</a></td>
                                                          <td>
                                                              <div className="flex items-center file-name-icon">
                                                                  <a href="#" className="avatar avatar-md avatar-rounded">
                                                                      <img src="/assets/img/users/user-44.jpg" className="img-fluid" alt="img" />
                                                                  </a>
                                                                  <div className="ms-2">
                                                                      <h6 className="font-medium"><a href="#">Kathleen Gutierrez</a></h6>
                                                                      <span className="mt-1 block">Director</span>
                                                                  </div>
                                                              </div>
                                                          </td>
                                                          <td>BlueSky Ventures</td>
                                                          <td>Paypal</td>
                                                          <td>21 Apr 2024</td>
                                                          <td>$2000</td>
                                                      </tr>
                                                      <tr>
          												<td><a href="/invoice-details" className="link-info">Inv-007</a></td>
                                                          <td>
                                                              <div className="flex items-center file-name-icon">
                                                                  <a href="#" className="avatar avatar-md avatar-rounded">
                                                                      <img src="/assets/img/users/user-45.jpg" className="img-fluid" alt="img" />
                                                                  </a>
                                                                  <div className="ms-2">
                                                                      <h6 className="font-medium"><a href="#">Bruce Wright</a></h6>
                                                                      <span className="mt-1 block">CEO</span>
                                                                  </div>
                                                              </div>
                                                          </td>
                                                          <td>TerraFusion Energy</td>
                                                          <td>Paypal</td>
                                                          <td>06 Jul 2024</td>
                                                          <td>$3400</td>
                                                      </tr>
                                                      <tr>
          												<td><a href="/invoice-details" className="link-info">Inv-008</a></td>
                                                          <td>
                                                              <div className="flex items-center file-name-icon">
                                                                  <a href="#" className="avatar avatar-md avatar-rounded">
                                                                      <img src="/assets/img/users/user-46.jpg" className="img-fluid" alt="img" />
                                                                  </a>
                                                                  <div className="ms-2">
                                                                      <h6 className="font-medium"><a href="#">Estelle Morgan</a></h6>
                                                                      <span className="mt-1 block">Manager</span>
                                                                  </div>
                                                              </div>
                                                          </td>
                                                          <td>UrbanPulse Design</td>
                                                          <td>Paypal</td>
                                                          <td>04 Sep 2024</td>
                                                          <td>$4000</td>
                                                      </tr>
                                                      <tr>
          												<td><a href="/invoice-details" className="link-info">Inv-009</a></td>
                                                          <td>
                                                              <div className="flex items-center file-name-icon">
                                                                  <a href="#" className="avatar avatar-md avatar-rounded">
                                                                      <img src="/assets/img/users/user-47.jpg" className="img-fluid" alt="img" />
                                                                  </a>
                                                                  <div className="ms-2">
                                                                      <h6 className="font-medium"><a href="#">Stephen Dias</a></h6>
                                                                      <span className="mt-1 block">CEO</span>
                                                                  </div>
                                                              </div>
                                                          </td>
                                                          <td>Nimbus Networks</td>
                                                          <td>Paypal</td>
                                                          <td>15 Nov 2024</td>
                                                          <td>$4500</td>
                                                      </tr>
                                                      <tr>
          												<td><a href="/invoice-details" className="link-info">Inv-010</a></td>
                                                          <td>
                                                              <div className="flex items-center file-name-icon">
                                                                  <a href="#" className="avatar avatar-md avatar-rounded">
                                                                      <img src="/assets/img/users/user-48.jpg" className="img-fluid" alt="img" />
                                                                  </a>
                                                                  <div className="ms-2">
                                                                      <h6 className="font-medium"><a href="#">Angela Thomas</a></h6>
                                                                      <span className="mt-1 block">Consultant</span>
                                                                  </div>
                                                              </div>
                                                          </td>
                                                          <td>Epicurean Delights</td>
                                                          <td>Paypal</td>
                                                          <td>11 Dec 2024</td>
                                                          <td>$3800</td>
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
