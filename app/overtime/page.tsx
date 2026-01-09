import { MainWrapper } from "@/components/layout/main-wrapper";

export default function OvertimePage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Overtime</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Employee
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Overtime</li>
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
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_overtime" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Overtime</a>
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
          						<div className="card">
          							<div className="card-body">
          								<div className="flex-wrap flex items-center justify-between">
          									<div>
          										<p className="mb-0 text-xs font-medium text-gray-5">Overtime Employee</p>
          										<h4>12</h4>
          									</div>
          									<div>
          										<span className="p-2 border flex items-center justify-center br-10 bg-transparent-primary border-primary"><i className="text-primary text-lg ti ti-user-check"></i></span>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="flex-wrap flex items-center justify-between">
          									<div>
          										<p className="mb-0 text-xs font-medium text-gray-5">Overtime Hours</p>
          										<h4>118</h4>
          									</div>
          									<div>
          										<span className="p-2 border flex items-center justify-center br-10 bg-pink-transparent border-pink"><i className="text-lg ti ti-user-edit text-pink"></i></span>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="flex-wrap flex items-center justify-between">
          									<div>
          										<p className="mb-0 text-xs font-medium text-gray-5">Pending Request</p>
          										<h4>23</h4>
          									</div>
          									<div>
          										<span className="p-2 border flex items-center justify-center br-10 bg-transparent-purple border-purple"><i className="text-lg ti ti-user-exclamation text-purple"></i></span>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="flex-wrap flex items-center justify-between">
          									<div>
          										<p className="mb-0 text-xs font-medium text-gray-5">Rejected</p>
          										<h4>5</h4>
          									</div>
          									<div>
          										<span className="p-2 border flex items-center justify-center br-10 bg-skyblue-transparent border-skyblue"><i className="text-lg ti ti-user-exclamation text-skyblue"></i></span>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          				 </div>
          				 
          
          				
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5>Overtime</h5>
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
          									Employee
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Anthony Lewis</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Brian Villalobos</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Harvey Smith</a>
          									</li>
          								</ul>
          							</div>
          							<div className="me-3 dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									Project
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Office Management</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Project Management</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Hospital Administration</a>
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
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Rejected</a>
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
          										<th>Employee</th>
          										<th>Date </th>
          										<th>Overtime Hours</th>
          										<th>Project</th>
          										<th>Approved By</th>
          										<th>Status</th>
          										<th></th>
          									</tr>
          								</thead>
          								<tbody>
          									<tr>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-32.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Anthony Lewis</a></h6>
          													<span className="text-xs font-normal">UI/UX Team</span>
          												</div>
          											</div>
          										</td>
          										<td>
          											14 Jan 2024
          										</td>
          										<td>32</td>
          										<td>
          											<div className="flex items-center">
          												<a href="#" className="text-sm font-medium flex items-center text-gray-9" data-bs-toggle="modal" data-bs-target="#overtime_details">Office Management </a>
          												<a href="#" className="ms-1" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="Worked on the Management
          												design & Development"><i className="text-blue-600 ti ti-info-circle"></i></a>
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-39.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Michael Walker</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Accepted
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_overtime"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-09.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Brian Villalobos</a></h6>
          													<span className="text-xs font-normal">Development</span>
          												</div>
          											</div>
          										</td>
          										<td>
          											21 Jan 2024
          										</td>
          										<td>45</td>
          										<td>
          											<div className="flex items-center">
          												<a href="#" className="text-sm font-medium flex items-center text-gray-9" data-bs-toggle="modal" data-bs-target="#overtime_details">Project Management</a>
          												<a href="#" className="ms-1" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="Worked on the Management
          												design & Development"><i className="text-blue-600 ti ti-info-circle"></i></a>
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/reports/user-02.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Sophie Headrick</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Accepted
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_overtime"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-01.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Harvey Smith</a></h6>
          													<span className="text-xs font-normal">HR</span>
          												</div>
          											</div>
          										</td>
          										<td>
          											20 Feb 2024
          										</td>
          										<td>31</td>
          										<td>
          											<div className="flex items-center">
          												<a href="#" className="text-sm font-medium flex items-center text-gray-9" data-bs-toggle="modal" data-bs-target="#overtime_details">Project Management</a>
          												<a href="#" className="ms-1" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="Worked on the Management
          												design & Development"><i className="text-blue-600 ti ti-info-circle"></i></a>
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/reports/user-03.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Cameron Drake</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Accepted
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_overtime"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-33.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Stephan Peralt</a></h6>
          													<span className="text-xs font-normal">Management</span>
          												</div>
          											</div>
          										</td>
          										<td>
          											15 Mar 2024
          										</td>
          										<td>45</td>
          										<td>
          											<div className="flex items-center">
          												<a href="#" className="text-sm font-medium flex items-center text-gray-9" data-bs-toggle="modal" data-bs-target="#overtime_details">Hospital Administration</a>
          												<a href="#" className="ms-1" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="Worked on the Management
          												design & Development"><i className="text-blue-600 ti ti-info-circle"></i></a>
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/reports/user-04.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Doris Crowley</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-danger badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Rejected
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_overtime"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-34.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Doglas Martini</a></h6>
          													<span className="text-xs font-normal">Development</span>
          												</div>
          											</div>
          										</td>
          										<td>
          											12 Apr 2024
          										</td>
          										<td>36</td>
          										<td>
          											<div className="flex items-center">
          												<a href="#" className="text-sm font-medium flex items-center text-gray-9" data-bs-toggle="modal" data-bs-target="#overtime_details">Office Management</a>
          												<a href="#" className="ms-1" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="Worked on the Management
          												design & Development"><i className="text-blue-600 ti ti-info-circle"></i></a>
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/reports/user-06.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Thomas Bordelon</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Accepted
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_overtime"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-02.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Linda Ray</a></h6>
          													<span className="text-xs font-normal">UI/UX Team</span>
          												</div>
          											</div>
          										</td>
          										<td>
          											20 Apr 2024
          										</td>
          										<td>49</td>
          										<td>
          											<div className="flex items-center">
          												<a href="#" className="text-sm font-medium flex items-center text-gray-9" data-bs-toggle="modal" data-bs-target="#overtime_details">Hospital Administration</a>
          												<a href="#" className="ms-1" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="Worked on the Management
          												design & Development"><i className="text-blue-600 ti ti-info-circle"></i></a>
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/reports/user-06.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Kathleen Gutierrez</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Accepted
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_overtime"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-35.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Elliot Murray</a></h6>
          													<span className="text-xs font-normal">Developer</span>
          												</div>
          											</div>
          										</td>
          										<td>
          											06 Jul 2024
          										</td>
          										<td>57</td>
          										<td>
          											<div className="flex items-center">
          												<a href="#" className="text-sm font-medium flex items-center text-gray-9" data-bs-toggle="modal" data-bs-target="#overtime_details">Video Calling App</a>
          												<a href="#" className="ms-1" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="Worked on the Management
          												design & Development"><i className="text-blue-600 ti ti-info-circle"></i></a>
          											</div>
          										</td>
          										
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/reports/user-07.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Bruce Wright</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Accepted
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_overtime"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-36.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Rebecca Smtih</a></h6>
          													<span className="text-xs font-normal">UI/UX Team</span>
          												</div>
          											</div>
          										</td>
          										<td>
          											02 Sep 2024
          										</td>
          										<td>21</td>
          										<td>
          											<div className="flex items-center">
          												<a href="#" className="text-sm font-medium flex items-center text-gray-9" data-bs-toggle="modal" data-bs-target="#overtime_details">Office Management</a>
          												<a href="#" className="ms-1" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="Worked on the Management
          												design & Development"><i className="text-blue-600 ti ti-info-circle"></i></a>
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/reports/user-09.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Estelle Morgan</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-danger badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Rejected
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_overtime"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-37.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Connie Waters</a></h6>
          													<span className="text-xs font-normal">Management</span>
          												</div>
          											</div>
          										</td>
          										<td>
          											15 Nov 2024
          										</td>
          										<td>32</td>
          										<td>
          											<div className="flex items-center">
          												<a href="#" className="text-sm font-medium flex items-center text-gray-9" data-bs-toggle="modal" data-bs-target="#overtime_details">Project Management</a>
          												<a href="#" className="ms-1" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="Worked on the Management
          												design & Development"><i className="text-blue-600 ti ti-info-circle"></i></a>
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/reports/user-10.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Stephen Dias</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Accepted
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_overtime"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-38.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Connie Waters</a></h6>
          													<span className="text-xs font-normal">Management</span>
          												</div>
          											</div>
          										</td>
          										<td>
          											15 Nov 2024
          										</td>
          										<td>66</td>
          										<td>
          											<div className="flex items-center">
          												<a href="#" className="text-sm font-medium flex items-center text-gray-9" data-bs-toggle="modal" data-bs-target="#overtime_details">Ware house developement</a>
          												<a href="#" className="ms-1" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="Worked on the Management
          												design & Development"><i className="text-blue-600 ti ti-info-circle"></i></a>
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/reports/user-05.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Angela Thomas</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Accepted
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_overtime"><i className="ti ti-edit"></i></a>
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
