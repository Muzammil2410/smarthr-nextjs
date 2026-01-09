import { MainWrapper } from "@/components/layout/main-wrapper";

export default function ProjectsGridPage() {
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
          								<li className="breadcrumb-item active" aria-current="page">Projects Grid</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="me-2 mb-2">
          							<div className="border bg-white rounded p-1 me-2 flex items-center icon-list">
          								<a href="/projects" className="me-1 btn btn-icon btn-sm"><i className="ti ti-list-tree"></i></a>
          								<a href="/projects-grid" className="text-white bg-primary btn btn-icon btn-sm active"><i className="ti ti-layout-grid"></i></a>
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
          					<div className="p-3 card-body">
          						<div className="flex-wrap flex items-center justify-between row-gap-3">
          							<h5>Projects Grid</h5>
          							<div className="flex-wrap flex items-center row-gap-3">
          								<div className="me-2 dropdown">
          									<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
          										Select Status
          									</a>
          									<ul className="p-3 dropdown-menu dropdown-menu-end">
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Select Status</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Active</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Inactive</a>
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
          					</div>
          				</div>
          
          				
          				<div className="row">
          					<div className="col-xxl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex items-center justify-between">
          									<h6><a href="/project-details">Office Management</a></h6>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_project"><i className="me-2 ti ti-edit"></i>Edit</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal" ><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="mb-3 pb-3 border-b">
          									<p className="mb-0 truncate line-clamb-3">An office management app project streamlines administrative tasks by integrating 
          										tools for scheduling, communication, and 
          										task management, enhancing overall productivity and efficiency.
          									</p>
          								</div>
          								<div className="mb-3 pb-3 flex items-center justify-between border-b">
          										<div className="flex items-center file-name-icon">
          											<a href="javascript:void(0);" className="flex-shrink-0 avatar avatar-sm avatar-rounded">
          												<img src="/assets/img/users/user-39.jpg" className="img-fluid" alt="img" />
          											</a>
          											<div className="ms-2">
          												<h6 className="text-xs font-normal"><a href="javascript:void(0);">Anthony Lewis</a></h6>
          												<span className="text-xs font-normal">Project Leader</span>
          											</div>
          										</div>
          									<div className="flex items-center">
          										<div>
          											<span className="text-xs font-normal">Deadline</span>
          											<p className="mb-0 text-xs">14 Jan 2024</p>
          										</div>
          									</div>
          								</div>
          								<div className="flex items-center justify-between">
          									<div  className="flex items-center">
          										<span className="flex-shrink-0 me-2 avatar avatar-sm avatar-rounded bg-success-transparent">
          											<i className="text-green-600 text-base ti ti-checklist"></i>
          										</span>
          										<p>
          											<small>Tasks : </small>
          											<span className="text-gray-900">6</span>/10
          										</p>
          									</div>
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
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex items-center justify-between">
          									<h6><a href="/project-details">Clinic Management </a></h6>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_project"><i className="me-2 ti ti-edit"></i>Edit</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="mb-3 pb-3 border-b">
          									<p className="mb-0 truncate line-clamb-3">A clinic management project streamlines patient records, appointments, and billing processes to improve operational efficiency.
          									</p>
          								</div>
          								<div className="mb-3 pb-3 flex items-center justify-between border-b">
          									<div className="flex items-center file-name-icon">
          										<a href="javascript:void(0);" className="flex-shrink-0 avatar avatar-sm avatar-rounded">
          											<img src="/assets/img/users/user-40.jpg" className="img-fluid" alt="img" />
          										</a>
          										<div className="ms-2">
          											<h6 className="text-xs font-normal"><a href="javascript:void(0);">Sophie Headrick</a></h6>
          											<span className="text-xs font-normal">Project Leader</span>
          										</div>
          									</div>
          									<div className="flex items-center">
          										
          										<div>
          											<span className="text-xs font-normal">Deadline</span>
          											<p className="mb-0 text-xs">15 Jan 2024</p>
          										</div>
          									</div>
          								</div>
          								<div className="flex items-center justify-between">
          									<div  className="flex items-center">
          										<span className="flex-shrink-0 me-2 avatar avatar-sm avatar-rounded bg-success-transparent">
          											<i className="text-green-600 text-base ti ti-checklist"></i>
          										</span>
          										<p>
          											<small>Tasks : </small>
          											<span className="text-gray-900">7</span>/10
          										</p>
          									</div>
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
          											+2
          										</a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex items-center justify-between">
          									<h6><a href="/project-details">Educational Platform</a></h6>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_project"><i className="me-2 ti ti-edit"></i>Edit</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="mb-3 pb-3 border-b">
          									<p className="mb-0 truncate line-clamb-3">An educational platform project provides a centralized space for delivering online courses, tracking progress, and managing student assessments.
          									</p>
          								</div>
          								<div className="mb-3 pb-3 flex items-center justify-between border-b">
          									<div className="flex items-center file-name-icon">
          										<a href="javascript:void(0);" className="flex-shrink-0 avatar avatar-sm avatar-rounded">
          											<img src="/assets/img/users/user-41.jpg" className="img-fluid" alt="img" />
          										</a>
          										<div className="ms-2">
          											<h6 className="text-xs font-normal"><a href="javascript:void(0);">Cameron Drake</a></h6>
          											<span className="text-xs font-normal">Project Leader</span>
          										</div>
          									</div>
          									<div className="flex items-center">
          										
          										<div>
          											<span className="text-xs font-normal">Deadline</span>
          											<p className="mb-0 text-xs">16 Jan 2024</p>
          										</div>
          									</div>
          								</div>
          								<div className="flex items-center justify-between">
          									<div  className="flex items-center">
          										<span className="flex-shrink-0 me-2 avatar avatar-sm avatar-rounded bg-success-transparent">
          											<i className="text-green-600 text-base ti ti-checklist"></i>
          										</span>
          										<p>
          											<small>Tasks : </small>
          											<span className="text-gray-900">5</span>/10
          										</p>
          									</div>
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
          											+2
          										</a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex items-center justify-between">
          									<h6><a href="/project-details"> Chat & Call  Mobile App</a></h6>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_project"><i className="me-2 ti ti-edit"></i>Edit</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="mb-3 pb-3 border-b">
          									<p className="mb-0 truncate line-clamb-3">A chat and call mobile app enables users to send messages, make voice and video calls, and share media seamlessly across devices.
          									</p>
          								</div>
          								<div className="mb-3 pb-3 flex items-center justify-between border-b">
          									<div className="flex items-center file-name-icon">
          										<a href="javascript:void(0);" className="flex-shrink-0 avatar avatar-sm avatar-rounded">
          											<img src="/assets/img/users/user-42.jpg" className="img-fluid" alt="img" />
          										</a>
          										<div className="ms-2">
          											<h6 className="text-xs font-normal"><a href="javascript:void(0);">Doris Crowley</a></h6>
          											<span className="text-xs font-normal">Project Leader</span>
          										</div>
          									</div>
          									<div className="flex items-center">
          										
          										<div>
          											<span className="text-xs font-normal">Deadline</span>
          											<p className="mb-0 text-xs">17 Jan 2024</p>
          										</div>
          									</div>
          								</div>
          								<div className="flex items-center justify-between">
          									<div  className="flex items-center">
          										<span className="flex-shrink-0 me-2 avatar avatar-sm avatar-rounded bg-success-transparent">
          											<i className="text-green-600 text-base ti ti-checklist"></i>
          										</span>
          										<p>
          											<small>Tasks : </small>
          											<span className="text-gray-900">6</span>/10
          										</p>
          									</div>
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
          											+2
          										</a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex items-center justify-between">
          									<h6><a href="/project-details">Travel Planning Website</a></h6>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_project"><i className="me-2 ti ti-edit"></i>Edit</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="mb-3 pb-3 border-b">
          									<p className="mb-0 truncate line-clamb-3">A travel planning website helps users explore destinations, compare flights and accommodations, and create personalized itineraries.
          									</p>
          								</div>
          								<div className="mb-3 pb-3 flex items-center justify-between border-b">
          									<div className="flex items-center file-name-icon">
          										<a href="javascript:void(0);" className="flex-shrink-0 avatar avatar-sm avatar-rounded">
          											<img src="/assets/img/users/user-43.jpg" className="img-fluid" alt="img" />
          										</a>
          										<div className="ms-2">
          											<h6 className="text-xs font-normal"><a href="javascript:void(0);">Thomas Bordelon</a></h6>
          											<span className="text-xs font-normal">Manager</span>
          										</div>
          									</div>
          									<div className="flex items-center">
          										
          										<div>
          											<span className="text-xs font-normal">Deadline</span>
          											<p className="mb-0 text-xs">18 Jan 2024</p>
          										</div>
          									</div>
          								</div>
          								<div className="flex items-center justify-between">
          									<div  className="flex items-center">
          										<span className="flex-shrink-0 me-2 avatar avatar-sm avatar-rounded bg-success-transparent">
          											<i className="text-green-600 text-base ti ti-checklist"></i>
          										</span>
          										<p>
          											<small>Tasks : </small>
          											<span className="text-gray-900">8</span>/10
          										</p>
          									</div>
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
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex items-center justify-between">
          									<h6><a href="/project-details">Service Booking Software</a></h6>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_project"><i className="me-2 ti ti-edit"></i>Edit</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="mb-3 pb-3 border-b">
          									<p className="mb-0 truncate line-clamb-3">Service booking software enables users to schedule appointments, manage bookings, and handle payments for various services.
          									</p>
          								</div>
          								<div className="mb-3 pb-3 flex items-center justify-between border-b">
          									<div className="flex items-center file-name-icon">
          										<a href="javascript:void(0);" className="flex-shrink-0 avatar avatar-sm avatar-rounded">
          											<img src="/assets/img/users/user-45.jpg" className="img-fluid" alt="img" />
          										</a>
          										<div className="ms-2">
          											<h6 className="text-xs font-normal"><a href="javascript:void(0);">Kathleen Gutierrez</a></h6>
          											<span className="text-xs font-normal">Project Leader</span>
          										</div>
          									</div>
          									<div className="flex items-center">
          										
          										<div>
          											<span className="text-xs font-normal">Deadline</span>
          											<p className="mb-0 text-xs">19 Jan 2024</p>
          										</div>
          									</div>
          								</div>
          								<div className="flex items-center justify-between">
          									<div  className="flex items-center">
          										<span className="flex-shrink-0 me-2 avatar avatar-sm avatar-rounded bg-success-transparent">
          											<i className="text-green-600 text-base ti ti-checklist"></i>
          										</span>
          										<p>
          											<small>Tasks : </small>
          											<span className="text-gray-900">8</span>/10
          										</p>
          									</div>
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
          											+2
          										</a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex items-center justify-between">
          									<h6><a href="/project-details">Hotel Booking App</a></h6>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_project"><i className="me-2 ti ti-edit"></i>Edit</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="mb-3 pb-3 border-b">
          									<p className="mb-0 truncate line-clamb-3">A hotel booking app allows users to search, compare, and book accommodations with ease, offering a wide range of options.
          									</p>
          								</div>
          								<div className="mb-3 pb-3 flex items-center justify-between border-b">
          									<div className="flex items-center file-name-icon">
          										<a href="javascript:void(0);" className="flex-shrink-0 avatar avatar-sm avatar-rounded">
          											<img src="/assets/img/users/user-46.jpg" className="img-fluid" alt="img" />
          										</a>
          										<div className="ms-2">
          											<h6 className="text-xs font-normal"><a href="javascript:void(0);">Bruce Wright</a></h6>
          											<span className="text-xs font-normal">Project Leader</span>
          										</div>
          									</div>
          									<div className="flex items-center">
          										
          										<div>
          											<span className="text-xs font-normal">Deadline</span>
          											<p className="mb-0 text-xs">20 Jan 2024</p>
          										</div>
          									</div>
          								</div>
          								<div className="flex items-center justify-between">
          									<div  className="flex items-center">
          										<span className="flex-shrink-0 me-2 avatar avatar-sm avatar-rounded bg-success-transparent">
          											<i className="text-green-600 text-base ti ti-checklist"></i>
          										</span>
          										<p>
          											<small>Tasks : </small>
          											<span className="text-gray-900">8</span>/10
          										</p>
          									</div>
          									<div className="avatar-list-stacked avatar-group-sm">
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-24.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-23.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-22.jpg" alt="img" />
          										</span>
          										<a className="bg-primary text-xs font-medium avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          											+1
          										</a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex items-center justify-between">
          									<h6><a href="/project-details">Car & Bike Rental Software</a></h6>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_project"><i className="me-2 ti ti-edit"></i>Edit</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="mb-3 pb-3 border-b">
          									<p className="mb-0 truncate line-clamb-3">Car and bike rental software allows users to browse, reserve, and rent vehicles efficiently through an online platform.
          									</p>
          								</div>
          								<div className="mb-3 pb-3 flex items-center justify-between border-b">
          									<div className="flex items-center file-name-icon">
          										<a href="javascript:void(0);" className="flex-shrink-0 avatar avatar-sm avatar-rounded">
          											<img src="/assets/img/users/user-47.jpg" className="img-fluid" alt="img" />
          										</a>
          										<div className="ms-2">
          											<h6 className="text-xs font-normal"><a href="javascript:void(0);">Rebecca Smtih</a></h6>
          											<span className="text-xs font-normal">Project Leader</span>
          										</div>
          									</div>
          									<div className="flex items-center">
          										
          										<div>
          											<span className="text-xs font-normal">Deadline</span>
          											<p className="mb-0 text-xs">17 Jan 2024</p>
          										</div>
          									</div>
          								</div>
          								<div className="flex items-center justify-between">
          									<div  className="flex items-center">
          										<span className="flex-shrink-0 me-2 avatar avatar-sm avatar-rounded bg-success-transparent">
          											<i className="text-green-600 text-base ti ti-checklist"></i>
          										</span>
          										<p>
          											<small>Tasks : </small>
          											<span className="text-gray-900">6</span>/10
          										</p>
          									</div>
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
          											+2
          										</a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex items-center justify-between">
          									<h6><a href="/project-details">Navigation and Safety App</a></h6>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_project"><i className="me-2 ti ti-edit"></i>Edit</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="mb-3 pb-3 border-b">
          									<p className="mb-0 truncate line-clamb-3">A navigation and safety app provides real-time GPS guidance, traffic updates, and route optimization to help users reach their destinations efficiently.A navigation and safety app provides real-time GPS guidance, traffic updates, and route optimization to help users reach their destinations efficiently.
          									</p>
          								</div>
          								<div className="mb-3 pb-3 flex items-center justify-between border-b">
          									<div className="flex items-center file-name-icon">
          										<a href="javascript:void(0);" className="flex-shrink-0 avatar avatar-sm avatar-rounded">
          											<img src="/assets/img/users/user-28.jpg" className="img-fluid" alt="img" />
          										</a>
          										<div className="ms-2">
          											<h6 className="text-xs font-normal"><a href="javascript:void(0);">Connie Waters</a></h6>
          											<span className="text-xs font-normal">Project Leader</span>
          										</div>
          									</div>
          									<div className="flex items-center">
          										
          										<div>
          											<span className="text-xs font-normal">Deadline</span>
          											<p className="mb-0 text-xs">14 Jan 2024</p>
          										</div>
          									</div>
          								</div>
          								<div className="flex items-center justify-between">
          									<div  className="flex items-center">
          										<span className="flex-shrink-0 me-2 avatar avatar-sm avatar-rounded bg-success-transparent">
          											<i className="text-green-600 text-base ti ti-checklist"></i>
          										</span>
          										<p>
          											<small>Tasks : </small>
          											<span className="text-gray-900">6</span>/10
          										</p>
          									</div>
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
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex items-center justify-between">
          									<h6><a href="/project-details">Food Order App</a></h6>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_project"><i className="me-2 ti ti-edit"></i>Edit</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="mb-3 pb-3 border-b">
          									<p className="mb-0 truncate line-clamb-3">A food order app allows users to browse menus, place orders, and track delivery from their favorite restaurants with ease.
          									</p>
          								</div>
          								<div className="mb-3 pb-3 flex items-center justify-between border-b">
          									<div className="flex items-center file-name-icon">
          										<a href="javascript:void(0);" className="flex-shrink-0 avatar avatar-sm avatar-rounded">
          											<img src="/assets/img/users/user-42.jpg" className="img-fluid" alt="img" />
          										</a>
          										<div className="ms-2">
          											<h6 className="text-xs font-normal"><a href="javascript:void(0);">Lori Broaddus</a></h6>
          											<span className="text-xs font-normal">Project Leader</span>
          										</div>
          									</div>
          									<div className="flex items-center">
          										
          										<div>
          											<span className="text-xs font-normal">Deadline</span>
          											<p className="mb-0 text-xs">15 Jan 2024</p>
          										</div>
          									</div>
          								</div>
          								<div className="flex items-center justify-between">
          									<div  className="flex items-center">
          										<span className="flex-shrink-0 me-2 avatar avatar-sm avatar-rounded bg-success-transparent">
          											<i className="text-green-600 text-base ti ti-checklist"></i>
          										</span>
          										<p>
          											<small>Tasks : </small>
          											<span className="text-gray-900">7</span>/10
          										</p>
          									</div>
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
          											+2
          										</a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex items-center justify-between">
          									<h6><a href="/project-details">POS Admin Software</a></h6>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_project"><i className="me-2 ti ti-edit"></i>Edit</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="mb-3 pb-3 border-b">
          									<p className="mb-0 truncate line-clamb-3">POS admin software enables businesses to manage sales, track inventory, and process transactions efficiently through a centralized platform.
          									</p>
          								</div>
          								<div className="mb-3 pb-3 flex items-center justify-between border-b">
          									<div className="flex items-center file-name-icon">
          										<a href="javascript:void(0);" className="flex-shrink-0 avatar avatar-sm avatar-rounded">
          											<img src="/assets/img/users/user-48.jpg" className="img-fluid" alt="img" />
          										</a>
          										<div className="ms-2">
          											<h6 className="text-xs font-normal"><a href="javascript:void(0);">Stephen Dias</a></h6>
          											<span className="text-xs font-normal">CEO</span>
          										</div>
          									</div>
          									<div className="flex items-center">
          										
          										<div>
          											<span className="text-xs font-normal">Deadline</span>
          											<p className="mb-0 text-xs">22 Jan 2024</p>
          											
          										</div>
          									</div>
          								</div>
          								<div className="flex items-center justify-between">
          									<div  className="flex items-center">
          										<span className="flex-shrink-0 me-2 avatar avatar-sm avatar-rounded bg-success-transparent">
          											<i className="text-green-600 text-base ti ti-checklist"></i>
          										</span>
          										<p>
          											<small>Tasks : </small>
          											<span className="text-gray-900">5</span>/10
          										</p>
          									</div>
          									<div className="avatar-list-stacked avatar-group-sm">
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-26.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-27.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-28.jpg" alt="img" />
          										</span>
          										<a className="bg-primary text-xs font-medium avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          											+2
          										</a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex items-center justify-between">
          									<h6><a href="/project-details">Invoicing & Billing Software</a></h6>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_project"><i className="me-2 ti ti-edit"></i>Edit</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="mb-3 pb-3 border-b">
          									<p className="mb-0 truncate line-clamb-3">Invoicing and billing software automates the creation, sending, and tracking of invoices, making payment processes quicker and more efficient.
          									</p>
          								</div>
          								<div className="mb-3 pb-3 flex items-center justify-between border-b">
          									<div className="flex items-center file-name-icon">
          										<a href="javascript:void(0);" className="flex-shrink-0 avatar avatar-sm avatar-rounded">
          											<img src="/assets/img/users/user-50.jpg" className="img-fluid" alt="img" />
          										</a>
          										<div className="ms-2">
          											<h6 className="text-xs font-normal"><a href="javascript:void(0);">Angela Thomas</a></h6>
          											<span className="text-xs font-normal">Project Leader</span>
          										</div>
          									</div>
          									<div className="flex items-center">
          										
          										<div>
          											<span className="text-xs font-normal">Deadline</span>
          											<p className="mb-0 text-xs">23 Jan 2024</p>
          											
          										</div>
          									</div>
          								</div>
          								<div className="flex items-center justify-between">
          									<div  className="flex items-center">
          										<span className="flex-shrink-0 me-2 avatar avatar-sm avatar-rounded bg-success-transparent">
          											<i className="text-green-600 text-base ti ti-checklist"></i>
          										</span>
          										<p>
          											<small>Tasks : </small>
          											<span className="text-gray-900">8</span>/10
          										</p>
          									</div>
          									<div className="avatar-list-stacked avatar-group-sm">
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-30.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          										</span>
          										<a className="bg-primary text-xs font-medium avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          											+2
          										</a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-md-12">
          						<div className="text-center mb-4">
          							<a href="#" className="btn btn-primary"><i className="me-1 ti ti-loader-3"></i>Load More</a>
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
