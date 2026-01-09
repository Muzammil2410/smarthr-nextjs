import { MainWrapper } from "@/components/layout/main-wrapper";

export default function LeavesEmployeePage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Leaves</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Employee
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Leaves</li>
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
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_leaves" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Leave</a>
          						</div>
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				
          
          				
          				 <div className="row">
          					<div className="col-xl-3 col-md-6">
          						<div className="card bg-black-le">
          							<div className="card-body">
          								<div className="flex items-center justify-between">									
                                              <div className="text-left">
                                                  <p className="mb-1">Annual Leaves</p>
                                                  <h4>05</h4>                                        
                                              </div>         
                                              <div className="flex">
                                                  <div className="flex-shrink-0 me-2">
                                                      <span className="flex avatar avatar-md">
                                                          <i className="ti ti-calendar-event fs-32"></i>
                                                      </span>
                                                  </div>
                                              </div>                          
          								</div>
                                          <span className="badge bg-secondary-transparent">Remaining Leaves : 07</span>                                
          							</div>
          						</div>
          					</div>									
          					<div className="col-xl-3 col-md-6">
          						<div className="card bg-blue-le">
          							<div className="card-body">
          								<div className="flex items-center justify-between">									
                                              <div className="text-left">
                                                  <p className="mb-1">Medical Leaves</p>
                                                  <h4>11</h4>                                        
                                              </div>         
                                              <div className="flex">
                                                  <div className="flex-shrink-0 me-2">
                                                      <span className="flex avatar avatar-md">
                                                          <i className="ti ti-vaccine fs-32"></i>
                                                      </span>
                                                  </div>
                                              </div>                          
          								</div>
                                          <span className="badge bg-info-transparent">Remaining Leaves : 01</span>                                
          							</div>
          						</div>
          					</div>
                              <div className="col-xl-3 col-md-6">
          						<div className="card bg-purple-le">
          							<div className="card-body">
          								<div className="flex items-center justify-between">									
                                              <div className="text-left">
                                                  <p className="mb-1">Casual Leaves</p>
                                                  <h4>02</h4>                                        
                                              </div>         
                                              <div className="flex">
                                                  <div className="flex-shrink-0 me-2">
                                                      <span className="flex avatar avatar-md">
                                                          <i className="ti ti-hexagon-letter-c fs-32"></i>
                                                      </span>
                                                  </div>
                                              </div>                          
          								</div>
                                          <span className="badge bg-transparent-purple">Remaining Leaves : 10</span>                                
          							</div>
          						</div>
          					</div>								
                              <div className="col-xl-3 col-md-6">
          						<div className="card bg-pink-le">
          							<div className="card-body">
          								<div className="flex items-center justify-between">									
                                              <div className="text-left">
                                                  <p className="mb-1">Other Leaves</p>
                                                  <h4>07</h4>                                        
                                              </div>         
                                              <div className="flex">
                                                  <div className="flex-shrink-0 me-2">
                                                      <span className="flex avatar avatar-md">
                                                          <i className="ti ti-hexagonal-prism-plus fs-32"></i>
                                                      </span>
                                                  </div>
                                              </div>                          
          								</div>
                                          <span className="badge bg-pink-transparent">Remaining Leaves : 05</span>                                
          							</div>
          						</div>
          					</div>								
          				 </div>
          				 
          
          				
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">						
                                  <div className="flex">
                                      <h5 className="me-2">Leave List</h5>
                                      <span className="me-2 badge bg-primary-transparent">Total Leaves : 48</span>
                                      <span className="badge bg-secondary-transparent">Total Remaining Leaves : 23</span>
                                  </div>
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
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          									Leave Type
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Medical Leave</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Casual Leave</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Annual Leave</a>
          									</li>
          								</ul>
          							</div>
                                      <div className="me-3 dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          									Approved By
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Doglas Martini</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Warren Morales</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Doglas Martini</a>
          									</li>
          								</ul>
          							</div>
                                      <div className="me-3 dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          									Select Status
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Approved</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>Declined</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-purple"><i className="ti ti-point-filled text-purple"></i></span>New</a>
          									</li>
          								</ul>
          							</div>
          							<div className="dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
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
          										<th>Leave Type</th>
          										<th>From</th>
          										<th>Approved By</th>
          										<th>To</th>
          										<th>No of Days</th>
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
          												<p className="mb-0 text-sm font-medium flex items-center">Medical Leave</p>
          												<a href="#" className="ms-2" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="I am currently experiencing a fever and
                                                          feeling unwell.">
                                                              <i className="text-blue-600 ti ti-info-circle"></i>
                                                          </a>
          											</div>
                                                  </td>
                                                  <td>
          											14 Jan 2024
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-34.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="javascript:void(0);">Doglas Martini</a></h6>
          													<span className="text-xs font-normal">Manager</span>
          												</div>
          											</div>
          										</td>									
          										<td>
          											15 Jan 2024
          										</td>
          										<td>
          											2 Days
          										</td>
                                                  <td>
                                                      <div className="dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          													<span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span> Approved
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Approved</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>Declined</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-purple"><i className="ti ti-point-filled text-purple"></i></span>New</a>
          													</li>
          												</ul>
          											</div>
                                                  </td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leaves"><i className="ti ti-edit"></i></a>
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
                                                  <td>
                                                      <div className="flex items-center">
          												<p className="mb-0 text-sm font-medium flex items-center">Annual Leave</p>
          												<a href="#" className="ms-2" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="I am currently experiencing a fever and feeling unwell. ">
                                                              <i className="text-blue-600 ti ti-info-circle"></i>
                                                          </a>
          											</div>
                                                  </td>
                                                  <td>
          											21 Jan 2024
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-34.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="javascript:void(0);">Doglas Martini</a></h6>
          													<span className="text-xs font-normal">Manager</span>
          												</div>
          											</div>
          										</td>									
          										<td>
          											25 Jan 2024
          										</td>
          										<td>
          											5 Days
          										</td>
                                                  <td>
                                                      <div className="dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          													<span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span> Approved
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Approved</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>Declined</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-purple"><i className="ti ti-point-filled text-purple"></i></span>New</a>
          													</li>
          												</ul>
          											</div>
                                                  </td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leaves"><i className="ti ti-edit"></i></a>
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
                                                  <td>
                                                      <div className="flex items-center">
          												<p className="mb-0 text-sm font-medium flex items-center">Medical Leave</p>
          												<a href="#" className="ms-2" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="I am currently experiencing a fever and feeling unwell. ">
                                                              <i className="text-blue-600 ti ti-info-circle"></i>
                                                          </a>
          											</div>
                                                  </td>
                                                  <td>
          											20 Jan 2024
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-58.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="javascript:void(0);">Warren Morales</a></h6>
          													<span className="text-xs font-normal">Admin</span>
          												</div>
          											</div>
          										</td>									
          										<td>
          											22 Feb 2024
          										</td>
          										<td>
          											3 Days
          										</td>
                                                  <td>
                                                      <div className="dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          													<span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span> Approved
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Approved</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>Declined</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-purple"><i className="ti ti-point-filled text-purple"></i></span>New</a>
          													</li>
          												</ul>
          											</div>
                                                  </td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leaves"><i className="ti ti-edit"></i></a>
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
                                                  <td>
                                                      <div className="flex items-center">
          												<p className="mb-0 text-sm font-medium flex items-center">Annual Leave</p>
          												<a href="#" className="ms-2" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="I am currently experiencing a fever and feeling unwell. ">
                                                              <i className="text-blue-600 ti ti-info-circle"></i>
                                                          </a>
          											</div>
                                                  </td>
                                                  <td>
          											15 Mar 2024
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-34.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="javascript:void(0);">Doglas Martini</a></h6>
          													<span className="text-xs font-normal">Manager</span>
          												</div>
          											</div>
          										</td>									
          										<td>
          											17 Mar 2024
          										</td>
          										<td>
          											3 Days
          										</td>
                                                  <td>
                                                      <div className="dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          													<span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span> Approved
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Approved</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>Declined</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-purple"><i className="ti ti-point-filled text-purple"></i></span>New</a>
          													</li>
          												</ul>
          											</div>
                                                  </td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leaves"><i className="ti ti-edit"></i></a>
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
                                                  <td>
                                                      <div className="flex items-center">
          												<p className="mb-0 text-sm font-medium flex items-center">Casual Leave</p>
          												<a href="#" className="ms-2" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="I am currently experiencing a fever and feeling unwell. ">
                                                              <i className="text-blue-600 ti ti-info-circle"></i>
                                                          </a>
          											</div>
                                                  </td>
                                                  <td>
          											12 Apr 2024
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-34.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="javascript:void(0);">Doglas Martini</a></h6>
          													<span className="text-xs font-normal">Manager</span>
          												</div>
          											</div>
          										</td>									
          										<td>
          											16 Apr 2024
          										</td>
          										<td>
          											5 Days
          										</td>
                                                  <td>
                                                      <div className="dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          													<span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span> Declined
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Approved</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>Declined</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-purple"><i className="ti ti-point-filled text-purple"></i></span>New</a>
          													</li>
          												</ul>
          											</div>
                                                  </td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leaves"><i className="ti ti-edit"></i></a>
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
                                                  <td>
                                                      <div className="flex items-center">
          												<p className="mb-0 text-sm font-medium flex items-center">Medical Leave</p>
          												<a href="#" className="ms-2" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="I am currently experiencing a fever and feeling unwell. ">
                                                              <i className="text-blue-600 ti ti-info-circle"></i>
                                                          </a>
          											</div>
                                                  </td>
                                                  <td>
          											20 May 2024
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-58.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="javascript:void(0);">Warren Morales</a></h6>
          													<span className="text-xs font-normal">Admin</span>
          												</div>
          											</div>
          										</td>									
          										<td>
          											21 Mar 2024
          										</td>
          										<td>
          											2 Days
          										</td>
                                                  <td>
                                                      <div className="dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          													<span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span> Declined
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Approved</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>Declined</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-purple"><i className="ti ti-point-filled text-purple"></i></span>New</a>
          													</li>
          												</ul>
          											</div>
                                                  </td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leaves"><i className="ti ti-edit"></i></a>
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
                                                  <td>
                                                      <div className="flex items-center">
          												<p className="mb-0 text-sm font-medium flex items-center">Casual Leave</p>
          												<a href="#" className="ms-2" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="I am currently experiencing a fever and feeling unwell. ">
                                                              <i className="text-blue-600 ti ti-info-circle"></i>
                                                          </a>
          											</div>
                                                  </td>
                                                  <td>
          											06 Jul 2024
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-34.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="javascript:void(0);">Doglas Martini</a></h6>
          													<span className="text-xs font-normal">Manager</span>
          												</div>
          											</div>
          										</td>									
          										<td>
          											06 Jul 2024
          										</td>
          										<td>
          											1 Days
          										</td>
                                                  <td>
                                                      <div className="dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          													<span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span> Approved
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Approved</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>Declined</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-purple"><i className="ti ti-point-filled text-purple"></i></span>New</a>
          													</li>
          												</ul>
          											</div>
                                                  </td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leaves"><i className="ti ti-edit"></i></a>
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
                                                  <td>
                                                      <div className="flex items-center">
          												<p className="mb-0 text-sm font-medium flex items-center">Medical Leave</p>
          												<a href="#" className="ms-2" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="I am currently experiencing a fever and feeling unwell. ">
                                                              <i className="text-blue-600 ti ti-info-circle"></i>
                                                          </a>
          											</div>
                                                  </td>
                                                  <td>
          											02 Sep 2024
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-34.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="javascript:void(0);">Doglas Martini</a></h6>
          													<span className="text-xs font-normal">Manager</span>
          												</div>
          											</div>
          										</td>									
          										<td>
          											04 Sep 2024
          										</td>
          										<td>
          											3 Days
          										</td>
                                                  <td>
                                                      <div className="dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          													<span className="me-2 rounded-full flex justify-center items-center bg-transparent-purple"><i className="ti ti-point-filled text-purple"></i></span> New
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Approved</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>Declined</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-purple"><i className="ti ti-point-filled text-purple"></i></span>New</a>
          													</li>
          												</ul>
          											</div>
                                                  </td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leaves"><i className="ti ti-edit"></i></a>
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
                                                  <td>
                                                      <div className="flex items-center">
          												<p className="mb-0 text-sm font-medium flex items-center">Annual Leave</p>
          												<a href="#" className="ms-2" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="I am currently experiencing a fever and feeling unwell. ">
                                                              <i className="text-blue-600 ti ti-info-circle"></i>
                                                          </a>
          											</div>
                                                  </td>
                                                  <td>
          											15 Nov 2024
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-58.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="javascript:void(0);">Warren Morales</a></h6>
          													<span className="text-xs font-normal">Admin</span>
          												</div>
          											</div>
          										</td>									
          										<td>
          											15 Nov 2024
          										</td>
          										<td>
          											1 Days
          										</td>
                                                  <td>
                                                      <div className="dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          													<span className="me-2 rounded-full flex justify-center items-center bg-transparent-purple"><i className="ti ti-point-filled text-purple"></i></span> New
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Approved</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>Declined</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-purple"><i className="ti ti-point-filled text-purple"></i></span>New</a>
          													</li>
          												</ul>
          											</div>
                                                  </td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leaves"><i className="ti ti-edit"></i></a>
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
                                                  <td>
                                                      <div className="flex items-center">
          												<p className="mb-0 text-sm font-medium flex items-center">Casual Leave</p>
          												<a href="#" className="ms-2" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="I am currently experiencing a fever and feeling unwell. ">
                                                              <i className="text-blue-600 ti ti-info-circle"></i>
                                                          </a>
          											</div>
                                                  </td>
                                                  <td>
          											10 Dec 2024
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-34.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="javascript:void(0);">Doglas Martini</a></h6>
          													<span className="text-xs font-normal">Manager</span>
          												</div>
          											</div>
          										</td>									
          										<td>
          											11 Dec 2024
          										</td>
          										<td>
          											2 Days
          										</td>
                                                  <td>
                                                      <div className="dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          													<span className="me-2 rounded-full flex justify-center items-center bg-transparent-purple"><i className="ti ti-point-filled text-purple"></i></span> New
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Approved</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>Declined</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-purple"><i className="ti ti-point-filled text-purple"></i></span>New</a>
          													</li>
          												</ul>
          											</div>
                                                  </td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leaves"><i className="ti ti-edit"></i></a>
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
