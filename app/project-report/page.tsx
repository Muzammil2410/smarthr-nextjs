import { MainWrapper } from "@/components/layout/main-wrapper";

export default function ProjectReportPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Project Report</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									HR
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Project Report</li>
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
          
          					
          					<div className="flex col-lg-6 col-md-6">
          						<div className="flex-1 row">
          							<div className="flex col-lg-6 col-md-6">
          								<div className="flex-1 card">
          									<div className="card-body">
          										<div>
          												<div className="mb-2">
          													<span className="mb-1 text-sm font-normal truncate">Total Projects</span>
          													<h5>300</h5>
          												</div>
          												<div className="progress" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" style="width: 100%;height: 5px;">
          													<div className="progress-bar bg-pink" style="width: 70%"></div>
          												</div>
          										</div>
          										<div className="mt-2 flex">
          											<p className="text-xs font-normal flex items-center truncate"><span className="me-1 text-green-600 text-xs flex items-center"><i className="me-1 ti ti-arrow-wave-right-up"></i>+10.54%</span>from last month</p>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="flex col-lg-6 col-md-6">
          								<div className="flex-1 card">
          									<div className="card-body">
          										<div>
          												<div className="mb-2">
          													<span className="mb-1 text-sm font-normal truncate">Completed Projects</span>
          													<h5>250</h5>
          												</div>
          												<div className="progress" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" style="width: 100%;height: 5px;">
          													<div className="bg-green-600 progress-bar" style="width: 80%"></div>
          												</div>
          										</div>
          										<div className="mt-2 flex">
          											<p className="text-xs font-normal flex items-center truncate"><span className="me-1 text-green-600 text-xs flex items-center"><i className="me-1 ti ti-arrow-wave-right-up"></i>+12.84%</span>from last month</p>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="flex col-lg-6 col-md-6">
          								<div className="flex-1 card">
          									<div className="card-body">
          										<div>
          												<div className="mb-2">
          													<span className="mb-1 text-sm font-normal truncate">Pending Projects</span>
          													<h5>50</h5>
          												</div>
          												<div className="progress" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" style="width: 100%;height: 5px;">
          													<div className="bg-red-600 progress-bar" style="width: 20%"></div>
          												</div>
          										</div>
          										<div className="mt-2 flex">
          											<p className="text-xs font-normal flex items-center truncate"><span className="me-1 text-red-600 text-xs flex items-center"><i className="me-1 ti ti-arrow-wave-right-up"></i>-10.75%</span>from last month</p>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="flex col-lg-6 col-md-6">
          								<div className="flex-1 card">
          									<div className="card-body">
          										<div>
          												<div className="mb-2">
          													<span className="mb-1 text-sm font-normal truncate">New Projects</span>
          													<h5>30</h5>
          												</div>
          												<div className="progress" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" style="width: 100%;height: 5px;">
          													<div className="progress-bar bg-purple" style="width: 60%"></div>
          												</div>
          										</div>
          										<div className="mt-2 flex">
          											<p className="text-xs font-normal flex items-center truncate"><span className="me-1 text-green-600 text-xs flex items-center"><i className="me-1 ti ti-arrow-wave-right-up"></i>+15.74%</span>from last month</p>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          
          					</div>
          					
          
          					
          					<div className="flex col-lg-6 col-md-6">
          						<div className="flex-1 card">
          							<div className="border-0 card-header">
          								<div className="flex-wrap flex justify-between items-center">
          									<div className="flex items-center">
          										<span className="me-2"><i className="text-red-600 ti ti-chart-pie"></i></span>
          										<h5>Projects By Tasks</h5>
          									</div>
          									<div className="dropdown">
          										<a href="javascript:void(0);"
          											className="text-xs inline-flex items-center dropdown-toggle btn btn-sm btn-white"
          											data-bs-toggle="dropdown">
          											Office Management App
          										</a>
          										<ul className="p-2 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">PRO-001</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">PRO-002</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">PRO-004</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          							</div>
          							<div className="pt-0 card-body">
          								<div className="items-center row">
          									<div className="flex justify-center col-md-6">
          										<div id="project-report">
          										</div>
          									</div>
          									<div className="col-md-6">
          										<div className="row gy-4">
          											<div className="col-md-6">
          												<p className="mb-0 text-base font-normal project-report-badge-blue text-gray-5">Pending </p>
          												<p className="text-xl font-bold text-gray-900">30%</p>
          											</div>
          											<div className="col-md-6">
          												<p className="mb-0 text-base font-normal project-report-badge-purple text-gray-5">On Hold</p>
          												<p className="text-xl font-bold text-gray-900">10%</p>
          											</div>
          											<div className="col-md-6">
          												<p className="mb-0 text-base font-normal project-report-badge-warning text-gray-5">Inprogress </p>
          												<p className="text-xl font-bold text-gray-900">20%</p>
          											</div>
          											<div className="col-md-6">
          												<p className="mb-0 text-base font-normal project-report-badge-success text-gray-5">Completed</p>
          												<p className="text-xl font-bold text-gray-900">40%</p>
          											</div>
          										</div>
          									</div>
          								</div>
          								
          
          							</div>
          						</div>
          					</div>
          					
          
          
          				</div>
          
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5>Project List</h5>
          						<div className="flex-wrap flex items-center my-xl-auto right-content row-gap-3">
          							<div className="me-3">
          								<div className="relative input-icon-end">
          									<input type="text" className="form-control date-range bookingrange"
          										placeholder="dd/mm/yyyy - dd/mm/yyyy" />
          									<span className="input-icon-addon">
          										<i className="ti ti-chevron-down"></i>
          									</span>
          								</div>
          							</div>
          							<div className="me-3 dropdown">
          								<a href="javascript:void(0);"
          									className="inline-flex items-center dropdown-toggle btn btn-white"
          									data-bs-toggle="dropdown">
          									Select Priority
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Low</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Medium</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">High</a>
          									</li>
          								</ul>
          							</div>
          							<div className="me-3 dropdown">
          								<a href="javascript:void(0);"
          									className="inline-flex items-center dropdown-toggle btn btn-white"
          									data-bs-toggle="dropdown">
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
          								<a href="javascript:void(0);"
          									className="inline-flex items-center dropdown-toggle btn btn-white"
          									data-bs-toggle="dropdown">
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
          											PRO-001
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<h6 className="font-medium"><a href="#">Office Management App</a></h6>
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-32.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="text-sm font-normal text-gray-5">Anthony Lewis</h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-09.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-47.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-44.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 bg-primary text-xs rounded-full avatar group-counts">
          											    +2
          											</span>
          											</div>
          										</td>
          										<td>
          											12 Sep 2024           
          										</td>
          										<td>
          											<span className="badge badge-success-transparent"><i className="me-1 ti ti-point-filled"></i>Low</span>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											PRO-002
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<h6 className="font-medium"><a href="#">Clinic Management </a></h6>
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-09.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="text-sm font-normal text-gray-5">Brian Villalobos</h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-17.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-08.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-18.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 bg-primary text-xs rounded-full avatar group-counts">
          											    +3
          											</span>
          											</div>
          										</td>
          										<td>
          											24 Oct 2024         
          										</td>
          										<td>
          											<span className="badge badge-warning-transparent"><i className="me-1 ti ti-point-filled"></i>Medium</span>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											PRO-003
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<h6 className="font-medium"><a href="#">Educational Platform</a></h6>
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-01.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="text-sm font-normal text-gray-5">Harvey Smith</h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-21.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-22.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-33.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 bg-primary text-xs rounded-full avatar group-counts">
          											    +1
          											</span>
          											</div>
          										</td>
          										<td>
          											18 Feb 2024      
          										</td>
          										<td>
          											<span className="badge badge-danger-transparent"><i className="me-1 ti ti-point-filled"></i>High</span>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											PRO-004
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<h6 className="font-medium"><a href="#"> Chat & Call  Mobile App</a></h6>
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-33.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="text-sm font-normal text-gray-5">Stephan Peralt</h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-16.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-26.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-35.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 bg-primary text-xs rounded-full avatar group-counts">
          											    +3
          											</span>
          											</div>
          										</td>
          										<td>
          											17 Oct 2024   
          										</td>
          										<td>
          											<span className="badge badge-success-transparent"><i className="me-1 ti ti-point-filled"></i>Low</span>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											PRO-005
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<h6 className="font-medium"><a href="#"> Travel Planning Website</a></h6>
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-34.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="text-sm font-normal text-gray-5">Doglas Martini</h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-16.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-36.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-10.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 bg-primary text-xs rounded-full avatar group-counts">
          											    +4
          											</span>
          											</div>
          										</td>
          										<td>
          											20 Jul 2024 
          										</td>
          										<td>
          											<span className="badge badge-danger-transparent"><i className="me-1 ti ti-point-filled"></i>High</span>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											PRO-006
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<h6 className="font-medium"><a href="#"> Service Booking Software</a></h6>
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-02.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="text-sm font-normal text-gray-5">Linda Ray</h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-11.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-19.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-20.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 bg-primary text-xs rounded-full avatar group-counts">
          											    +5
          											</span>
          											</div>
          										</td>
          										<td>
          											10 Apr 2024
          										</td>
          										<td>
          											<span className="badge badge-success-transparent"><i className="me-1 ti ti-point-filled"></i>Low</span>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											PRO-007
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<h6 className="font-medium"><a href="#"> Hotel Booking App</a></h6>
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-22.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="text-sm font-normal text-gray-5">Elliot Murray</h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-14.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-29.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-22.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 bg-primary text-xs rounded-full avatar group-counts">
          											    +4
          											</span>
          											</div>
          										</td>
          										<td>
          											29 Aug 2024
          										</td>
          										<td>
          											<span className="badge badge-warning-transparent"><i className="me-1 ti ti-point-filled"></i>Medium</span>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											PRO-008
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<h6 className="font-medium"><a href="#"> Car & Bike Rental Software</a></h6>
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-36.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="text-sm font-normal text-gray-5">Rebecca Smtih</h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-08.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-38.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-42.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 bg-primary text-xs rounded-full avatar group-counts">
          											    +2
          											</span>
          											</div>
          										</td>
          										<td>
          											22 Feb 2024
          										</td>
          										<td>
          											<span className="badge badge-success-transparent"><i className="me-1 ti ti-point-filled"></i>Low</span>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-danger badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Inactive
          											</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											PRO-009
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<h6 className="font-medium"><a href="#"> Food Order App</a></h6>
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-37.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="text-sm font-normal text-gray-5">Connie Waters</h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-26.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-02.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-40.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 bg-primary text-xs rounded-full avatar group-counts">
          											    +1
          											</span>
          											</div>
          										</td>
          										<td>
          											03 Nov 2024
          										</td>
          										<td>
          											<span className="badge badge-warning-transparent"><i className="me-1 ti ti-point-filled"></i>Medium</span>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											PRO-010
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<h6 className="font-medium"><a href="#"> POS Admin Software</a></h6>
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-38.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="text-sm font-normal text-gray-5">Lori Broaddus</h6>
          												</div>
          											</div>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-13.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-11.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 avatar">
          												<img src="/assets/img/users/user-18.jpg" className="rounded-full"
          													alt="img" />
          											</span>
          											<span className="border-0 bg-primary text-xs rounded-full avatar group-counts">
          											    +3
          											</span>
          											</div>
          										</td>
          										<td>
          											17 Dec 2024
          										</td>
          										<td>
          											<span className="badge badge-success-transparent"><i className="me-1 ti ti-point-filled"></i>Low</span>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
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
