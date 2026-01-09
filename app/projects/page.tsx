import { MainWrapper } from "@/components/layout/main-wrapper";

export default function ProjectsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Projects</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Employee
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Projects</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="me-2 mb-2">
          							<div className="border bg-white rounded p-1 me-2 flex items-center icon-list">
          								<a href="/projects" className="text-white me-1 bg-primary btn btn-icon btn-sm active"><i className="ti ti-list-tree"></i></a>
          								<a href="/projects-grid" className="btn btn-icon btn-sm"><i className="ti ti-layout-grid"></i></a>
          							</div>
          						</div>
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
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_project" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Project</a>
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
          						<h5>Project List</h5>
          						<div className="flex-wrap flex items-center my-xl-auto right-content row-gap-3">
          							<div className="me-3 dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									Select Status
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
          										<th>Project ID</th>
          										<th>Project Name</th>
          										<th>Leader</th>
          										<th>Team</th>
          										<th>Deadline</th>
          										<th>Priority</th>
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
          										<td><a href="/project-details">PRO-001</a></td>
          										<td><h6 className="font-medium"><a href="/project-details">Office Management App</a></h6></td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-sm avatar-rounded">
          													<img src="/assets/img/users/user-39.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-normal"><a href="javascript:void(0);">Michael Walker</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          												</span>
          												<a className="bg-primary text-xs font-medium avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          													+1
          												</a>
          											</div>
          										</td>
          										<td>
          											12 Sep 2024           
          										</td>
          										<td>
          											<div className="dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          													<span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span> High
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>High</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-warning"><i className="text-yellow-600 ti ti-point-filled"></i></span>Medium</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Low</a>
          													</li>
          												</ul>
          											</div>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_project"><i className="ti ti-edit"></i></a>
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
          										<td><a href="/project-details">PRO-002</a></td>
          										<td><h6 className="font-medium"><a href="/project-details">Clinic Management</a></h6></td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-sm avatar-rounded">
          													<img src="/assets/img/users/user-09.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-normal"><a href="javascript:void(0);">Brian Villalobos</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-06.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-07.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-08.jpg" alt="img" />
          												</span>
          												<a className="bg-primary text-xs font-medium avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          													+1
          												</a>
          											</div>
          										</td>
          										<td>
          											24 Oct 2024    
          										</td>
          										<td>
          											<div className="dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          													<span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span> Low
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>High</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-warning"><i className="text-yellow-600 ti ti-point-filled"></i></span>Medium</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Low</a>
          													</li>
          												</ul>
          											</div>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_project"><i className="ti ti-edit"></i></a>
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
          										<td><a href="/project-details">PRO-003</a></td>
          										<td><h6 className="font-medium"><a href="/project-details">Educational Platform</a></h6></td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-sm avatar-rounded">
          													<img src="/assets/img/users/user-01.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-normal"><a href="javascript:void(0);">Harvey Smith</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-09.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-10.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-11.jpg" alt="img" />
          												</span>
          												<a className="bg-primary text-xs font-medium avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          													+1
          												</a>
          											</div>
          										</td>
          										<td>
          											18 Feb 2024
          										</td>
          										<td>
          											<div className="dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          													<span className="me-2 rounded-full flex justify-center items-center bg-transparent-warning"><i className="text-yellow-600 ti ti-point-filled"></i></span> Medium
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>High</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-warning"><i className="text-yellow-600 ti ti-point-filled"></i></span>Medium</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Low</a>
          													</li>
          												</ul>
          											</div>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_project"><i className="ti ti-edit"></i></a>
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
          										<td><a href="/project-details">PRO-004</a></td>
          										<td><h6 className="font-medium"><a href="/project-details">Chat & Call  Mobile App</a> </h6></td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-sm avatar-rounded">
          													<img src="/assets/img/users/user-33.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-normal"><a href="javascript:void(0);">Stephan Peralt</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-12.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-13.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-14.jpg" alt="img" />
          												</span>
          												<a className="bg-primary text-xs font-medium avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          													+3
          												</a>
          											</div>
          										</td>
          										<td>
          											17 Oct 2024
          										</td>
          										<td>
          											<div className="dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          													<span className="me-2 rounded-full flex justify-center items-center bg-transparent-warning"><i className="text-yellow-600 ti ti-point-filled"></i></span> Medium
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>High</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-warning"><i className="text-yellow-600 ti ti-point-filled"></i></span>Medium</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Low</a>
          													</li>
          												</ul>
          											</div>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_project"><i className="ti ti-edit"></i></a>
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
          										<td><a href="/project-details">PRO-005</a></td>
          										<td><h6 className="font-medium"> <a href="/project-details">Travel Planning Website</a></h6></td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-sm avatar-rounded">
          													<img src="/assets/img/users/user-34.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-normal"><a href="javascript:void(0);">Doglas Martini</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-15.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-17.jpg" alt="img" />
          												</span>
          												<a className="bg-primary text-xs font-medium avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          													+2
          												</a>
          											</div>
          										</td>
          										<td>
          											20 Jul 2024
          										</td>
          										<td>
          											<div className="dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          													<span className="me-2 rounded-full flex justify-center items-center bg-transparent-warning"><i className="text-yellow-600 ti ti-point-filled"></i></span> Medium
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>High</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-warning"><i className="text-yellow-600 ti ti-point-filled"></i></span>Medium</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Low</a>
          													</li>
          												</ul>
          											</div>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_project"><i className="ti ti-edit"></i></a>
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
          										<td><a href="/project-details">PRO-006</a></td>
          										<td><h6 className="font-medium"><a href="/project-details">Service Booking Software</a></h6></td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-sm avatar-rounded">
          													<img src="/assets/img/users/user-02.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-normal"><a href="javascript:void(0);">Linda Ray</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-18.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-20.jpg" alt="img" />
          												</span>
          												<a className="bg-primary text-xs font-medium avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          													+4
          												</a>
          											</div>
          										</td>
          										<td>
          											10 Apr 2024
          										</td>
          										<td>
          											<div className="dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          													<span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span> High
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>High</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-warning"><i className="text-yellow-600 ti ti-point-filled"></i></span>Medium</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Low</a>
          													</li>
          												</ul>
          											</div>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_project"><i className="ti ti-edit"></i></a>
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
          										<td><a href="/project-details">PRO-007</a></td>
          										<td><h6 className="font-medium"><a href="/project-details">Hotel Booking App</a></h6></td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-sm avatar-rounded">
          													<img src="/assets/img/users/user-35.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-normal"><a href="javascript:void(0);">Elliot Murray</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-21.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-22.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-23.jpg" alt="img" />
          												</span>
          												<a className="bg-primary text-xs font-medium avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          													+4
          												</a>
          											</div>
          										</td>
          										<td>
          											10 Apr 2024
          										</td>
          										<td>
          											<div className="dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          													<span className="me-2 rounded-full flex justify-center items-center bg-transparent-warning"><i className="text-yellow-600 ti ti-point-filled"></i></span> Medium
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>High</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-warning"><i className="text-yellow-600 ti ti-point-filled"></i></span>Medium</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Low</a>
          													</li>
          												</ul>
          											</div>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_project"><i className="ti ti-edit"></i></a>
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
          										<td><a href="/project-details">PRO-008</a></td>
          										<td><h6 className="font-medium"><a href="/project-details">Car & Bike Rental Software</a></h6></td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-sm avatar-rounded">
          													<img src="/assets/img/users/user-36.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-normal"><a href="javascript:void(0);">Rebecca Smtih</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-24.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-25.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-26.jpg" alt="img" />
          												</span>
          												<a className="bg-primary text-xs font-medium avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          													+2
          												</a>
          											</div>
          										</td>
          										<td>
          											22 Feb 2024
          										</td>
          										<td>
          											<div className="dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          													<span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span> Low
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>High</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-warning"><i className="text-yellow-600 ti ti-point-filled"></i></span>Medium</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Low</a>
          													</li>
          												</ul>
          											</div>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-danger badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Inactive
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_project"><i className="ti ti-edit"></i></a>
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
          										<td><a href="/project-details">PRO-009</a></td>
          										<td><h6 className="font-medium"><a href="/project-details">Food Order App</a></h6></td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-sm avatar-rounded">
          													<img src="/assets/img/users/user-37.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-normal"><a href="javascript:void(0);">Connie Waters</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-27.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-28.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          												</span>
          												<a className="bg-primary text-xs font-medium avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          													+3
          												</a>
          											</div>
          										</td>
          										<td>
          											03 Nov 2024
          										</td>
          										<td>
          											<div className="dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          													<span className="me-2 rounded-full flex justify-center items-center bg-transparent-warning"><i className="text-yellow-600 ti ti-point-filled"></i></span> Medium
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>High</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-warning"><i className="text-yellow-600 ti ti-point-filled"></i></span>Medium</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Low</a>
          													</li>
          												</ul>
          											</div>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_project"><i className="ti ti-edit"></i></a>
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
          										<td><a href="/project-details">PRO-010</a></td>
          										<td><h6 className="font-medium"><a href="/project-details">POS Admin Software</a></h6></td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="javascript:void(0);" className="border avatar avatar-sm avatar-rounded">
          													<img src="/assets/img/users/user-38.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-normal"><a href="javascript:void(0);">Lori Broaddus</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-30.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-13.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          												</span>
          												<a className="bg-primary text-xs font-medium avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          													+4
          												</a>
          											</div>
          										</td>
          										<td>
          											17 Dec 2024
          										</td>
          										<td>
          											<div className="dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          													<span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span> High
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-danger"><i className="text-red-600 ti ti-point-filled"></i></span>High</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-warning"><i className="text-yellow-600 ti ti-point-filled"></i></span>Medium</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm flex justify-start items-center dropdown-item"><span className="me-2 rounded-full flex justify-center items-center bg-transparent-success"><i className="text-green-600 ti ti-point-filled"></i></span>Low</a>
          													</li>
          												</ul>
          											</div>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_project"><i className="ti ti-edit"></i></a>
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
