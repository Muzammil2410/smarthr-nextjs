import { MainWrapper } from "@/components/layout/main-wrapper";

export default function PricingPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Pricing</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Pages
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Pricing</li>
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
          							<a href="#" className="flex items-center btn btn-primary" data-bs-toggle="modal" data-bs-target="#add_plans">
          								<i className="me-2 ti ti-circle-plus"></i>Add Plan
          							</a>
          						</div>
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				
          
                          
          				<div className="card">
                              <div className="pb-1 card-body">
                                  <div className="mb-4 flex justify-center items-center">
                                      <p className="mb-0 me-2">Monthly</p>
                                      <div className="form-check form-switch">
                                          <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />
                                      </div>
                                      <p>Yearly</p>
                                  </div>
                                  <div className="justify-center row">
                                      <div className="col-lg-4 col-md-6 col-sm-12">
                                          <div className="mb-3 card">
                                              <div className="card-body">
                                                  <div className="card">
                                                      <div className="card-body">
                                                          <h4>Basic</h4>
                                                          <h1>$50<span className="text-sm font-normal text-gray">/monthly</span></h1>
                                                      </div>
                                                  </div>
                                                  <div className="rounded mb-3 bg-gray-100 pricing-content">
                                                      <div className="price-hdr">
                                                          <h6 className="text-sm font-medium w-full text-gray">Features Includes</h6>
                                                      </div>
                                                      <div>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>10 Employees</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>50 Projects</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>50 Clients</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>50 GB Storage</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-red-600 ti ti-circle-x-filled"></i>Voice & Video Chat</span>
                                                          <span className="text-gray-900 flex items-center"><i className="me-2 text-red-600 ti ti-circle-x-filled"></i>CRM</span>
                                                      </div>
                                                  </div>
                                                  <a href="#" className="w-full btn btn-dark">Choose Plan</a>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="col-lg-4 col-md-6 col-sm-12">
                                          <div className="mb-3 card">
                                              <div className="card-body">
                                                  <div className="card">
                                                      <div className="card-body">
                                                          <h4>Professional</h4>
                                                          <h1>$100<span className="text-sm font-normal text-gray">/monthly</span></h1>
                                                      </div>
                                                  </div>
                                                  <div className="rounded mb-3 bg-gray-100 pricing-content">
                                                      <div className="price-hdr">
                                                          <h6 className="text-sm font-medium w-full text-gray">Features Includes</h6>
                                                      </div>
                                                      <div>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>50 Employees</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>100 Projects</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>100 Clients</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>50 GB Storage</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>Voice & Video Chat</span>
                                                          <span className="text-gray-900 flex items-center"><i className="me-2 text-red-600 ti ti-circle-x-filled"></i>CRM</span>
                                                      </div>
                                                  </div>
                                                  <a href="#" className="w-full btn btn-dark">Choose Plan</a>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="col-lg-4 col-md-6 col-sm-12">
                                          <div className="mb-3 card">
                                              <div className="card-body">
                                                  <div className="card">
                                                      <div className="card-body">
                                                          <h4>Enterprise</h4>
                                                          <h1>$200<span className="text-sm font-normal text-gray">/monthly</span></h1>
                                                      </div>
                                                  </div>
                                                  <div className="rounded mb-3 bg-gray-100 pricing-content">
                                                      <div className="price-hdr">
                                                          <h6 className="text-sm font-medium w-full text-gray">Features Includes</h6>
                                                      </div>
                                                      <div>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>100 Employees</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>200 Projects</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>200 Clients</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>Unlimited Storage</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>Voice & Video Chat</span>
                                                          <span className="text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>CRM</span>
                                                      </div>
                                                  </div>
                                                  <a href="#" className="w-full btn btn-dark">Choose Plan</a>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                          </div>
                          
          
                          
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5>Plan Details</h5>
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
          										<th>Plan</th>
          										<th>Plan Type</th>
          										<th>Created Date</th>
          										<th>Modified Date</th>
          										<th>Amount</th>
          										<th>Subscribed Users</th>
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
          											<h6 className="font-medium"><a href="#">Basic</a></h6>
          										</td>
          										<td>Monthly</td>
          										<td>14 Jan 2024</td>
          										<td>20 Feb 2024</td>
          										<td>$50</td>
          										<td>30 Users</td>
          									</tr>
                                              <tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<h6 className="font-medium"><a href="#">Professional</a></h6>
          										</td>
          										<td>Monthly</td>
          										<td>21 Feb 2024</td>
          										<td>11 Mar 2024</td>
          										<td>$100</td>
          										<td>40 Users</td>
          									</tr>
                                              <tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<h6 className="font-medium"><a href="#">Enterprise</a></h6>
          										</td>
          										<td>Monthly</td>
          										<td>18 Mar 2024</td>
          										<td>05 Apr 2024</td>
          										<td>$200</td>
          										<td>50 Users</td>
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
