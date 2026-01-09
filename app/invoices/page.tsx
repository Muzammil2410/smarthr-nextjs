import { MainWrapper } from "@/components/layout/main-wrapper";

export default function InvoicesPage() {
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
          									Application
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Invoices</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="me-2 mb-2">
          							<div className="dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									<i className="me-2 ti ti-file-export"></i>Export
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
          							<a href="/add-invoices" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Invoice</a>
          						</div>
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				
          
          				
          				<div className="row">
          					<div className="col-xl-3 col-sm-6">
          						<div className="flex-1 card">
          							<div className="card-body">
          								<div className="overflow-hidden mb-2 flex items-center">
          									<div>
          										<p className="mb-1 text-xs font-normal truncate">Total Invoice</p>
          										<h5>$3,237.94</h5>
          									</div>
          								</div>
          								<div className="mb-2 attendance-report-bar">
          									<div className="progress" role="progressbar" aria-label="Success example" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100" style="height: 5px;">
          										<div className="progress-bar bg-pink" style="width: 85%"></div>
          									  </div>
          								</div>
          								<div>
          									<p className="text-xs font-normal flex items-center truncate"><span className="me-1 text-green-600 text-xs flex items-center"><i className="me-1 ti ti-arrow-wave-right-up"></i>+32.40%</span>from last month</p>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-sm-6">
          						<div className="flex-1 card">
          							<div className="card-body">
          								<div className="overflow-hidden mb-2 flex items-center">
          									<div>
          										<p className="mb-1 text-xs font-normal truncate">Outstanding</p>
          										<h5>$3,237.94</h5>
          									</div>
          								</div>
          								<div className="mb-2 attendance-report-bar">
          									<div className="progress" role="progressbar" aria-label="Success example" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100" style="height: 5px;">
          										<div className="progress-bar bg-purple" style="width: 50%"></div>
          									  </div>
          								</div>
          								<div>
          									<p className="text-xs font-normal flex items-center truncate"><span className="me-1 text-red-600 text-xs flex items-center"><i className="me-1 ti ti-arrow-wave-right-up"></i>-4.40%</span>from last month</p>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-sm-6">
          						<div className="flex-1 card">
          							<div className="card-body">
          								<div className="overflow-hidden mb-2 flex items-center">
          									<div>
          										<p className="mb-1 text-xs font-normal truncate">Draft</p>
          										<h5>$3,237.94</h5>
          									</div>
          								</div>
          								<div className="mb-2 attendance-report-bar">
          									<div className="progress" role="progressbar" aria-label="Success example" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100" style="height: 5px;">
          										<div className="bg-yellow-600 progress-bar" style="width: 30%"></div>
          									  </div>
          								</div>
          								<div>
          									<p className="text-xs font-normal flex items-center truncate"><span className="me-1 text-green-600 text-xs flex items-center"><i className="me-1 ti ti-arrow-wave-right-up"></i>12%</span>from last month</p>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-sm-6">
          						<div className="flex-1 card">
          							<div className="card-body">
          								<div className="overflow-hidden mb-2 flex items-center">
          									<div>
          										<p className="mb-1 text-xs font-normal truncate">Total Overdue</p>
          										<h5>$3,237.94</h5>
          									</div>
          								</div>
          								<div className="mb-2 attendance-report-bar">
          									<div className="progress" role="progressbar" aria-label="Success example" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100" style="height: 5px;">
          										<div className="bg-red-600 progress-bar" style="width: 20%"></div>
          									  </div>
          								</div>
          								<div>
          									<p className="text-xs font-normal flex items-center truncate"><span className="me-1 text-red-600 text-xs flex items-center"><i className="me-1 ti ti-arrow-wave-right-up"></i>-15.40%</span>from last month</p>
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          				
          
          				
                          <div className="row">
          					<div className="col-sm-12">
          						<div className="card">
                                      <div className="flex-wrap flex items-center justify-between card-header row-gap-3">
                                          <h5 className="flex items-center">Invoices<span className="ms-2 badge badge-dark-transparent">2000 Invoices</span></h5>
                                          <div className="flex-wrap flex items-center row-gap-3">
                                              
                                              <div className="me-2 relative input-icon w-120">
                                                  <span className="input-icon-addon">
                                                      <i className="ti ti-calendar"></i>
                                                  </span>
                                                  <input type="text" className="form-control datetimepicker" placeholder="Created Date" />
                                              </div>
                                              <div className="me-2 relative input-icon w-120">
                                                  <span className="input-icon-addon">
                                                      <i className="ti ti-calendar"></i>
                                                  </span>
                                                  <input type="text" className="form-control datetimepicker" placeholder="Due Date" />
                                              </div>
                                              <div className="me-2 dropdown">
                                                  <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                      Select Status
                                                  </a>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Paid</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Overdue</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Pending</a>
                                                      </li>
                                                      <li>	
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Draft</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                              <div className="dropdown">
                                                  <a href="javascript:void(0);" className="text-xs inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                      <span className="me-1 text-xs inline-flex">Sort By : </span>
                                                      Last 7 Days
                                                  </a>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Last 7 Days</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Created Date</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Due Date</a>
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
          												<th>Invoice</th>
          												<th>Name</th>
          												<th>Created On</th>
          												<th>Total</th>
          												<th>Amount Due</th>
          												<th>Due Date</th>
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
                                                              <a href="/invoice-details" className="tb-data">INV-1454</a>
                                                          </td>
          												<td>
                                                              <div className="flex items-center">
                                                                  <a href="/invoice-details" className="me-2 avatar avatar-lg">
                                                                      <img src="/assets/img/users/user-32.jpg" className="rounded-full" alt="user" />
                                                                  </a>
                                                                  <div>
                                                                      <h6 className="font-medium"><a href="/invoice-details">Anthony Lewis</a>
                                                                      </h6>
                                                                      <span className="text-xs">anthony@example.com</span>
                                                                  </div>
                                                              </div>
                                                          </td>
          												<td>14 Jan 2024, 04:27 AM </td>
          												<td>$300</td>
          												<td>$0</td>
          												<td>14 Jan 2024, 04:27 AM</td>
                                                          <td>
                                                              <span className="inline-flex items-center badge badge-soft-success">
          														<i className="me-1 ti ti-point-filled"></i>Paid
          													</span>
                                                          </td>
                                                          <td>
                                                              <div className="inline-flex action-icon">
                                                                  <a href="/invoice-details" className="me-2"><i className="ti ti-eye"></i></a>
                                                                  <a href="/edit-invoices" className="me-2"><i className="ti ti-edit"></i></a>
                                                                  <a href="#delete_modal" className="" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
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
                                                              <a href="/invoice-details" className="tb-data">INV-6571</a>
                                                          </td>
          												<td>
                                                              <div className="flex items-center">
                                                                  <a href="/invoice-details" className="me-2 avatar avatar-lg">
                                                                      <img src="/assets/img/users/user-09.jpg" className="rounded-full"
                                                                          alt="user" />
                                                                  </a>
                                                                  <div>
                                                                      <h6 className="font-medium"><a href="/invoice-details">Brian Villalobos</a>
                                                                      </h6>
                                                                      <span className="text-xs">brian@example.com</span>
                                                                  </div>
                                                              </div>
                                                          </td>
          												<td>21 Jan 2024, 03:19 AM</td>
          												<td>$547</td>
          												<td>$200</td>
          												<td>21 Jan 2024, 03:19 AM</td>
                                                          <td>
          													<span className="inline-flex items-center badge badge-soft-danger">
          														<i className="me-1 ti ti-point-filled"></i>Overdue
          													</span>
                                                          </td>
                                                          <td>
                                                              <div className="inline-flex action-icon">
                                                                  <a href="/invoice-details" className="me-2"><i className="ti ti-eye"></i></a>
          														<a href="/edit-invoices" className="me-2"><i className="ti ti-edit"></i></a>
                                                                  <a href="#delete_modal" className="" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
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
                                                              <a href="/invoice-details" className="tb-data">INV-2245</a>
                                                          </td>
          												<td>
                                                              <div className="flex items-center">
                                                                  <a href="/invoice-details" className="me-2 avatar avatar-lg">
                                                                      <img src="/assets/img/users/user-01.jpg" className="rounded-full" alt="user" />
                                                                  </a>
                                                                  <div>
                                                                      <h6 className="font-medium"><a href="/invoice-details">Harvey Smith</a>
                                                                      </h6>
                                                                      <span className="text-xs">harvey@example.com</span>
                                                                  </div>
                                                              </div>
                                                          </td>
          												<td>20 Feb 2024, 12:15 PM</td>
          												<td>$325</td>
          												<td>$65</td>
          												<td>20 Feb 2024, 12:15 PM</td>
                                                          <td>
          													<span className="inline-flex items-center badge badge-soft-purple">
          														<i className="me-1 ti ti-point-filled"></i>Pending
          													</span>
                                                          </td>
                                                          <td>
                                                              <div className="inline-flex action-icon">
                                                                  <a href="/invoice-details" className="me-2"><i className="ti ti-eye"></i></a>
          														<a href="/edit-invoices" className="me-2"><i className="ti ti-edit"></i></a>
                                                                  <a href="#delete_modal" className="" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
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
                                                              <a href="/invoice-details" className="tb-data">INV-1456</a>
                                                          </td>
          												<td>
                                                              <div className="flex items-center">
                                                                  <a href="/invoice-details" className="me-2 avatar avatar-lg">
                                                                      <img src="/assets/img/users/user-33.jpg" className="rounded-full" alt="user" />
                                                                  </a>
                                                                  <div>
                                                                      <h6 className="font-medium"><a href="/invoice-details">Stephan Peralt</a>
                                                                      </h6>
                                                                      <span className="text-xs">peral@example.com</span>
                                                                  </div>
                                                              </div>
                                                          </td>
          												<td>15 Mar 2024, 12:11 AM</td>
          												<td>$471</td>
          												<td>$145</td>
          												<td>15 Mar 2024, 12:11 AM</td>
                                                          <td>
          													<span className="inline-flex items-center badge badge-soft-purple">
          														<i className="me-1 ti ti-point-filled"></i>Pending
          													</span>
                                                          </td>
                                                          <td>
                                                              <div className="inline-flex action-icon">
                                                                  <a href="/invoice-details" className="me-2"><i className="ti ti-eye"></i></a>
                                                                  <a href="#" className="me-2"><i className="ti ti-edit"></i></a>
                                                                  <a href="#" className="" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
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
                                                              <a href="/invoice-details" className="tb-data">INV-0045</a>
                                                          </td>
          												<td>
                                                              <div className="flex items-center">
                                                                  <a href="/invoice-details" className="me-2 avatar avatar-lg">
                                                                      <img src="/assets/img/users/user-34.jpg" className="rounded-full" alt="user" />
                                                                  </a>
                                                                  <div>
                                                                      <h6 className="font-medium"><a href="/invoice-details">Doglas Martini</a>
                                                                      </h6>
                                                                      <span className="text-xs">martniwr@example.com</span>
                                                                  </div>
                                                              </div>
                                                          </td>
          												<td>12 Apr 2024, 05:48 PM</td>
          												<td>$147</td>
          												<td>$32</td>
          												<td>12 Apr 2024, 05:48 PM</td>
                                                          <td>
          													<span className="inline-flex items-center badge badge-soft-danger">
          														<i className="me-1 ti ti-point-filled"></i>Overdue
          													</span>
                                                          </td>
                                                          <td>
                                                              <div className="inline-flex action-icon">
                                                                  <a href="/invoice-details" className="me-2"><i className="ti ti-eye"></i></a>
          														<a href="/edit-invoices" className="me-2"><i className="ti ti-edit"></i></a>
                                                                  <a href="#delete_modal" className="" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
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
                                                              <a href="/invoice-details" className="tb-data">INV-6244</a>
                                                          </td>
          												<td>
                                                              <div className="flex items-center">
                                                                  <a href="/invoice-details" className="me-2 avatar avatar-lg">
                                                                      <img src="/assets/img/users/user-02.jpg" className="rounded-full" alt="user" />
                                                                  </a>
                                                                  <div>
                                                                      <h6 className="font-medium"><a href="/invoice-details">Linda Ray</a>
                                                                      </h6>
                                                                      <span className="text-xs">ray456@example.com</span>
                                                                  </div>
                                                              </div>
                                                          </td>
          												<td>20 Apr 2024, 06:11 PM</td>
          												<td>$654</td>
          												<td>$140</td>
          												<td>20 Apr 2024, 06:11 PM</td>
                                                          <td>
          													<span className="inline-flex items-center badge badge-soft-warning">
          														<i className="me-1 ti ti-point-filled"></i>Draft
          													</span>
                                                          </td>
                                                          <td>
                                                              <div className="inline-flex action-icon">
                                                                  <a href="/invoice-details" className="me-2"><i className="ti ti-eye"></i></a>
          														<a href="/edit-invoices" className="me-2"><i className="ti ti-edit"></i></a>
                                                                  <a href="#delete_modal" className="" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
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
                                                              <a href="/invoice-details" className="tb-data">INV-9565</a>
                                                          </td>
          												<td>
                                                              <div className="flex items-center">
                                                                  <a href="/invoice-details" className="me-2 avatar avatar-lg">
                                                                      <img src="/assets/img/users/user-35.jpg" className="rounded-full" alt="user" />
                                                                  </a>
                                                                  <div>
                                                                      <h6 className="font-medium"><a href="/invoice-details">Elliot Murray</a>
                                                                      </h6>
                                                                      <span className="text-xs">murray@example.com</span>
                                                                  </div>
                                                              </div>
                                                          </td>
          												<td>14 Jan 2024, 04:27 AM </td>
          												<td>$300</td>
          												<td>$0</td>
          												<td>14 Jan 2024, 04:27 AM</td>
                                                          <td>
          													<span className="inline-flex items-center badge badge-soft-success">
          														<i className="me-1 ti ti-point-filled"></i>Paid
          													</span>
                                                          </td>
                                                          <td>
                                                              <div className="inline-flex action-icon">
                                                                  <a href="/invoice-details" className="me-2"><i className="ti ti-eye"></i></a>
          														<a href="/edit-invoices" className="me-2"><i className="ti ti-edit"></i></a>
                                                                  <a href="#delete_modal" className="" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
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
                                                              <a href="/invoice-details" className="tb-data">INV-6874</a>
                                                          </td>
          												<td>
                                                              <div className="flex items-center">
                                                                  <a href="/invoice-details" className="me-2 avatar avatar-lg">
                                                                      <img src="/assets/img/users/user-36.jpg" className="rounded-full" alt="user" />
                                                                  </a>
                                                                  <div>
                                                                      <h6 className="font-medium"><a href="/invoice-details">Rebecca Smtih</a>
                                                                      </h6>
                                                                      <span className="text-xs">smtih@example.com</span>
                                                                  </div>
                                                              </div>
                                                          </td>
          												<td>02 Sep 2024, 09:21 PM</td>
          												<td>$654</td>
          												<td>$65</td>
          												<td>02 Sep 2024, 09:21 PM</td>
                                                          <td>
                                                              <span className="inline-flex items-center badge badge-soft-success">
          														<i className="me-1 ti ti-point-filled"></i>Paid
          													</span>
                                                          </td>
                                                          <td>
                                                              <div className="inline-flex action-icon">
                                                                  <a href="/invoice-details" className="me-2"><i className="ti ti-eye"></i></a>
          														<a href="/edit-invoices" className="me-2"><i className="ti ti-edit"></i></a>
                                                                  <a href="#delete_modal" className="" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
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
                                                              <a href="/invoice-details" className="tb-data">INV-1454</a>
                                                          </td>
          												<td>
                                                              <div className="flex items-center">
                                                                  <a href="/invoice-details" className="me-2 avatar avatar-lg">
                                                                      <img src="/assets/img/users/user-32.jpg" className="rounded-full" alt="user" />
                                                                  </a>
                                                                  <div>
                                                                      <h6 className="font-medium"><a href="/invoice-details">Anthony Lewis</a>
                                                                      </h6>
                                                                      <span className="text-xs">anthony@example.com</span>
                                                                  </div>
                                                              </div>
                                                          </td>
          												<td>14 Jan 2024, 04:27 AM </td>
          												<td>$300</td>
          												<td>$0</td>
          												<td>14 Jan 2024, 04:27 AM</td>
                                                          <td>
          													<span className="inline-flex items-center badge badge-soft-warning">
          														<i className="me-1 ti ti-point-filled"></i>Draft
          													</span>
                                                          </td>
                                                          <td>
                                                              <div className="inline-flex action-icon">
                                                                  <a href="/invoice-details" className="me-2"><i className="ti ti-eye"></i></a>
          														<a href="/edit-invoices" className="me-2"><i className="ti ti-edit"></i></a>
                                                                  <a href="#delete_modal" className="" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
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
                                                              <a href="/invoice-details" className="tb-data">INV-6587</a>
                                                          </td>
          												<td>
                                                              <div className="flex items-center">
                                                                  <a href="/invoice-details" className="me-2 avatar avatar-lg">
                                                                      <img src="/assets/img/users/user-37.jpg" className="rounded-full" alt="user" />
                                                                  </a>
                                                                  <div>
                                                                      <h6 className="font-medium"><a href="/invoice-details">Connie Waters</a>
                                                                      </h6>
                                                                      <span className="text-xs">connie@example.com</span>
                                                                  </div>
                                                              </div>
                                                          </td>
          												<td>15 Nov 2024, 12:44 PM</td>
          												<td>$987</td>
          												<td>$47</td>
          												<td>15 Nov 2024, 12:44 PM</td>
                                                          <td>
          													<span className="inline-flex items-center badge badge-soft-purple">
          														<i className="me-1 ti ti-point-filled"></i>Pending
          													</span>
                                                          </td>
                                                          <td>
                                                              <div className="inline-flex action-icon">
                                                                  <a href="/invoice-details" className="me-2"><i className="ti ti-eye"></i></a>
          														<a href="/edit-invoices" className="me-2"><i className="ti ti-edit"></i></a>
                                                                  <a href="#delete_modal" className="" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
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
                                                              <a href="/invoice-details" className="tb-data">INV-5879</a>
                                                          </td>
          												<td>
                                                              <div className="flex items-center">
                                                                  <a href="/invoice-details" className="me-2 avatar avatar-lg">
                                                                      <img src="/assets/img/users/user-38.jpg" className="rounded-full" alt="user" />
                                                                  </a>
                                                                  <div>
                                                                      <h6 className="font-medium"><a href="/invoice-details">Lori Broaddus</a>
                                                                      </h6>
                                                                      <span className="text-xs">broaddus@example.com</span>
                                                                  </div>
                                                              </div>
                                                          </td>
          												<td>10 Dec 2024, 11:23 PM</td>
          												<td>$365</td>
          												<td>$21</td>
          												<td>10 Dec 2024, 11:23 PM</td>
                                                          <td>
          													<span className="inline-flex items-center badge badge-soft-danger">
          														<i className="me-1 ti ti-point-filled"></i>Overdue
          													</span>
                                                          </td>
                                                          <td>
                                                              <div className="inline-flex action-icon">
                                                                  <a href="/invoice-details" className="me-2"><i className="ti ti-eye"></i></a>
          														<a href="/edit-invoices" className="me-2"><i className="ti ti-edit"></i></a>
                                                                  <a href="#delete_modal" className="" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
                                                              </div>
                                                          </td>
          											</tr>
          										</tbody>
          									</table>
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          				
          			</div>
          
          			
          			<div className="bg-white p-3 hidden sm:flex items-center justify-between border-t footer">
          				<p className="mb-0">2014 - 2025 &copy; SmartHR.</p>
          				<p>Designed &amp; Developed By <a href="#" className="text-primary">Dreams</a></p>
          			</div>
          			
          
          		
        </div>
      </div>
    </MainWrapper>
  );
}
