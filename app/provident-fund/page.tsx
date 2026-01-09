import { MainWrapper } from "@/components/layout/main-wrapper";

export default function ProvidentFundPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Provident Fund</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									HR
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Provident Fund</li>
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
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_provident-fund" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add New Provident Fund</a>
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
          						<h5>Expenses List</h5>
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
          									Select status
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Approved</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Pending</a>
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
          										<th>Employee Name</th>
          										<th>Provident Fund Type</th>
          										<th>Employee Share</th>
          										<th>Organization Share</th>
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
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-32.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Anthony Lewis</a></h6>
                                                              <span className="mt-1 block">Finance</span>
          												</div>
          											</div>
          										</td>
          										<td>Employee Provident Fund</td>
          										<td>2%</td>
          										<td>2%</td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                              <span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span> Approved
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Approved</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"><i className="ti ti-point-filled text-skyblue"></i></span>Pending </a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_provident-fund"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-09.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Brian Villalobos</a></h6>
                                                              <span className="mt-1 block">Developer</span>
          												</div>
          											</div>
          										</td>
          										<td>Employee Provident Fund</td>
          										<td>2%</td>
          										<td>2%</td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                              <span className="me-2 rounded-full flex justify-center items-center bg-transparent-info"><i className="text-green-600 ti ti-point-filled"></i></span> Pending
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Approved</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"><i className="ti ti-point-filled text-skyblue"></i></span>Pending </a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_provident-fund"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-01.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Harvey Smith</a></h6>
                                                              <span className="mt-1 block">Developer</span>
          												</div>
          											</div>
          										</td>
          										<td>Voluntary Provident Fund</td>
          										<td>5%</td>
          										<td>2%</td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                              <span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span> Approved
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Approved</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"><i className="ti ti-point-filled text-skyblue"></i></span>Pending </a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_provident-fund"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-33.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Stephan Peralt</a></h6>
                                                              <span className="mt-1 block">Executive Officer</span>
          												</div>
          											</div>
          										</td>
          										<td>Voluntary Provident Fund</td>
          										<td>3%</td>
          										<td>2%</td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                              <span className="me-2 rounded-full flex justify-center items-center bg-transparent-info"><i className="text-green-600 ti ti-point-filled"></i></span> Pending
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Approved</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"><i className="ti ti-point-filled text-skyblue"></i></span>Pending </a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_provident-fund"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-34.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Doglas Martini</a></h6>
                                                              <span className="mt-1 block">Manager</span>
          												</div>
          											</div>
          										</td>
          										<td>Employee Provident Fund</td>
          										<td>2%</td>
          										<td>2%</td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                              <span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span> Approved
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Approved</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"><i className="ti ti-point-filled text-skyblue"></i></span>Pending </a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_provident-fund"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-02.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Linda Ray</a></h6>
                                                              <span className="mt-1 block">Finance</span>
          												</div>
          											</div>
          										</td>
          										<td>Employee Provident Fund</td>
          										<td>2%</td>
          										<td>2%</td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                              <span className="me-2 rounded-full flex justify-center items-center bg-transparent-info"><i className="text-green-600 ti ti-point-filled"></i></span> Pending
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Approved</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"><i className="ti ti-point-filled text-skyblue"></i></span>Pending </a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_provident-fund"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-35.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Elliot Murray</a></h6>
                                                              <span className="mt-1 block">Developer</span>
          												</div>
          											</div>
          										</td>
          										<td>Voluntary Provident Fund</td>
          										<td>6%</td>
          										<td>2%</td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                              <span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span> Approved
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Approved</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"><i className="ti ti-point-filled text-skyblue"></i></span>Pending </a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_provident-fund"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-36.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Rebecca Smtih</a></h6>
                                                              <span className="mt-1 block">Executive</span>
          												</div>
          											</div>
          										</td>
          										<td>Voluntary Provident Fund</td>
          										<td>4%</td>
          										<td>2%</td>
                                                  <td>
          											<div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                              <span className="me-2 rounded-full flex justify-center items-center bg-transparent-info"><i className="text-green-600 ti ti-point-filled"></i></span> Pending
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Approved</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"><i className="ti ti-point-filled text-skyblue"></i></span>Pending </a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_provident-fund"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-37.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Connie Waters</a></h6>
                                                              <span className="mt-1 block">Developer</span>
          												</div>
          											</div>
          										</td>
          										<td>Employee Provident Fund</td>
          										<td>2%</td>
          										<td>2%</td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                              <span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span> Approved
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Approved</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"><i className="ti ti-point-filled text-skyblue"></i></span>Pending </a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_provident-fund"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-38.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Lori Broaddus</a></h6>
                                                              <span className="mt-1 block">Finance</span>
          												</div>
          											</div>
          										</td>
          										<td>Voluntary Provident Fund</td>
          										<td>7%</td>
          										<td>2%</td>
                                                  <td>
                                                      <div className="dropdown">
                                                          <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                              <span className="me-2 rounded-full flex justify-center items-center bg-transparent-info"><i className="text-green-600 ti ti-point-filled"></i></span> Pending
                                                          </a>
                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Approved</a>
                                                              </li>
                                                              <li>
                                                                  <a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-skyblue"><i className="ti ti-point-filled text-skyblue"></i></span>Pending </a>
                                                              </li>
                                                          </ul>
                                                      </div>
                                                  </td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_provident-fund"><i className="ti ti-edit"></i></a>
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
