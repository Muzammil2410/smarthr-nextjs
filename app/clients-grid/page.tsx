import { MainWrapper } from "@/components/layout/main-wrapper";

export default function ClientsGridPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Clients</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Employee
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Client Grid</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="me-2 mb-2">
          							<div className="border bg-white rounded p-1 me-2 flex items-center icon-list">
          								<a href="/clients" className="me-1 btn btn-icon btn-sm"><i className="ti ti-list-tree"></i></a>
          								<a href="/clients-grid" className="text-white bg-primary btn btn-icon btn-sm active"><i className="ti ti-layout-grid"></i></a>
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
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_client" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Client</a>
          						</div>
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				
          
          				
          				<div className="row">
          					<div className="flex col-xl-3 col-md-6">
          						<div className="flex-1 card">
          						<div className="card-body">
          							<div className="flex items-center justify-between">
          								<div className="flex items-center">
          									<div className="flex-shrink-0 me-2">
          										<span className="p-2 border flex items-center justify-center br-10 bg-pink-transparent border-pink">
          											<i className="text-lg ti ti-users-group text-pink"></i>
          										</span>
          									</div>
          									<div>
          										<p className="mb-0 mb-1 text-xs font-medium text-gray-5">Total Clients</p>
          										<h4>300</h4>
          									</div>
          								</div>
          								<span className="font-normal inline-flex items-center badge bg-transparent-purple">
          									<i className="me-1 ti ti-arrow-wave-right-down"></i>
          									+19.01%
          								</span>
          							</div>
          						</div>
          					</div>
          				</div>
          				<div className="flex col-xl-3 col-md-6">
          					<div className="flex-1 card">
          						<div className="card-body">
          							<div className="flex items-center justify-between">
          								<div className="flex items-center">
          									<div className="flex-shrink-0 me-2">
          										<span className="p-2 border flex items-center justify-center br-10 bg-success-transparent border-success">
          											<i className="text-lg ti ti-user-share"></i>
          										</span>
          									</div>
          									<div>
          										<p className="mb-0 mb-1 text-xs font-medium text-gray-5">Active Clients</p>
          										<h4>270</h4>
          									</div>
          								</div>
          								<span className="text-primary font-normal inline-flex items-center badge bg-transparent-primary">
          									<i className="me-1 ti ti-arrow-wave-right-down"></i>
          									+19.01%
          								</span>
          							</div>
          						</div>
          					</div>
          				</div>
          				<div className="flex col-xl-3 col-md-6">
          					<div className="flex-1 card">
          						<div className="card-body">
          							<div className="flex items-center justify-between">
          								<div className="flex items-center">
          									<div className="flex-shrink-0 me-2">
          										<span className="p-2 border flex items-center justify-center br-10 bg-danger-transparent border-danger">
          											<i className="text-lg ti ti-user-pause"></i>
          										</span>
          									</div>
          									<div>
          										<p className="mb-0 mb-1 text-xs font-medium text-gray-5">Inactive Clients</p>
          										<h4>30</h4>
          									</div>
          								</div>
          								<span className="font-normal text-gray-900 inline-flex items-center badge bg-transparent-dark">
          									<i className="me-1 ti ti-arrow-wave-right-down"></i>
          									+19.01%
          								</span>
          							</div>
          						</div>
          					</div>
          				</div>
          				<div className="flex col-xl-3 col-md-6">
          					<div className="flex-1 card">
          						<div className="card-body">
          							<div className="flex items-center justify-between">
          								<div className="flex items-center">
          									<div className="flex-shrink-0 me-2">
          										<span className="p-2 border flex items-center justify-center br-10 bg-info-transparent border-info">
          											<i className="text-lg ti ti-user-plus"></i>
          										</span>
          									</div>
          									<div>
          										<p className="mb-0 mb-1 text-xs font-medium text-gray-5">New Clients</p>
          										<h4>300</h4>
          									</div>
          								</div>
          								<span className="font-normal text-gray-900 inline-flex items-center badge bg-transparent-secondary">
          									<i className="me-1 ti ti-arrow-wave-right-down"></i>
          									+19.01%
          								</span>
          							</div>
          						</div>
          					</div>
          				</div>
          				</div>
          				
          
          				<div className="card">
          					<div className="p-3 card-body">
          						<div className="flex-wrap flex items-center justify-between row-gap-3">
          							<h5>Client Grid</h5>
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
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/client-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
          											<img src="/assets/img/users/user-39.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_client">
          													<i className="me-1 ti ti-edit"></i>Edit
          												</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/client-details">Michael Walker</a></h6>
          									<span className="text-xs font-medium badge bg-pink-transparent">CEO</span>
          								</div>
          								<div>
          									<p className="mb-2 truncate">Project : Office Management App</p>
          									<div className="mb-2 progress progress-xs">
          										<div className="progress-bar bg-purple" role="progressbar" style="width: 60%"></div>
          									</div>
          									<div className="flex items-center justify-between">
          										<div className="avatar-list-stacked avatar-group-sm">
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-01.jpg" className="border border-white" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-02.jpg" className="border border-white" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-03.jpg" className="border border-white" alt="img" />
          											</span>
          											<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          												+1
          											</a>
          										</div>
          										<span className="text-purple">60%</span>
          									</div>
          								</div>
          								<div className="pt-3 mt-3 flex items-center justify-between border-t">
          									<div>
          										<p className="mb-1 text-xs">Company</p>
          										<h6 className="font-normal truncate">BrightWave Innovations</h6>
          									</div>
          									<div className="flex items-center icons-social">
          										<a href="#" className="me-2 bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-message"></i></a>
          										<a href="#" className="bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-phone"></i></a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/client-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
          											<img src="/assets/img/users/user-40.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_client">
          													<i className="me-1 ti ti-edit"></i>Edit
          												</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/client-details">Sophie Headrick</a></h6>
          									<span className="text-xs font-medium badge bg-pink-transparent">Manager</span>
          								</div>
          								<div>
          									<p className="mb-2 truncate">Project : Clinic Management </p>
          									<div className="mb-2 progress progress-xs">
          										<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 40%"></div>
          									</div>
          									<div className="flex items-center justify-between">
          										<div className="avatar-list-stacked avatar-group-sm">
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-04.jpg" className="border border-white" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-05.jpg" className="border border-white" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-06.jpg" className="border border-white" alt="img" />
          											</span>
          											<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          												+2
          											</a>
          										</div>
          										<span className="text-yellow-600">40%</span>
          									</div>
          								</div>
          								<div className="pt-3 mt-3 flex items-center justify-between border-t">
          									<div>
          										<p className="mb-1 text-xs">Company</p>
          										<h6 className="font-normal truncate">Stellar Dynamics</h6>
          									</div>
          									<div className="flex items-center icons-social">
          										<a href="#" className="me-2 bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-message"></i></a>
          										<a href="#" className="bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-phone"></i></a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/client-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
          											<img src="/assets/img/users/user-41.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_client">
          													<i className="me-1 ti ti-edit"></i>Edit
          												</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/client-details">Cameron Drake</a></h6>
          									<span className="text-xs font-medium badge bg-pink-transparent">Director</span>
          								</div>
          								<div>
          									<p className="mb-2 truncate">Project :Educational Platform</p>
          									<div className="mb-2 progress progress-xs">
          										<div className="bg-red-600 progress-bar" role="progressbar" style="width: 15%"></div>
          									</div>
          									<div className="flex items-center justify-between">
          										<div className="avatar-list-stacked avatar-group-sm">
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-07.jpg" className="border border-white" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-08.jpg" className="border border-white" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-09.jpg" className="border border-white" alt="img" />
          											</span>
          											<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          												+2
          											</a>
          										</div>
          										<span className="text-red-600">15%</span>
          									</div>
          								</div>
          								<div className="pt-3 mt-3 flex items-center justify-between border-t">
          									<div>
          										<p className="mb-1 text-xs">Company</p>
          										<h6 className="font-normal truncate">Quantum Nexus</h6>
          									</div>
          									<div className="flex items-center icons-social">
          										<a href="#" className="me-2 bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-message"></i></a>
          										<a href="#" className="bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-phone"></i></a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/client-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
          											<img src="/assets/img/users/user-42.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_client">
          													<i className="me-1 ti ti-edit"></i>Edit
          												</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/client-details">Doris Crowley</a></h6>
          									<span className="text-xs font-medium badge bg-pink-transparent">Consultant</span>
          								</div>
          								<div>
          									<p className="mb-2 truncate">Project : Navigation and Safety App</p>
          									<div className="mb-2 progress progress-xs">
          										<div className="progress-bar bg-pink" role="progressbar" style="width: 85%"></div>
          									</div>
          									<div className="flex items-center justify-between">
          										<div className="avatar-list-stacked avatar-group-sm">
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-10.jpg" className="border border-white" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-11.jpg" className="border border-white" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-12.jpg" className="border border-white" alt="img" />
          											</span>
          											<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          												+2
          											</a>
          										</div>
          										<span className="text-pink">85%</span>
          									</div>
          								</div>
          								<div className="pt-3 mt-3 flex items-center justify-between border-t">
          									<div>
          										<p className="mb-1 text-xs">Company</p>
          										<h6 className="font-normal truncate">EcoVision Enterprises</h6>
          									</div>
          									<div className="flex items-center icons-social">
          										<a href="#" className="me-2 bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-message"></i></a>
          										<a href="#" className="bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-phone"></i></a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/client-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
          											<img src="/assets/img/users/user-43.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_client">
          													<i className="me-1 ti ti-edit"></i>Edit
          												</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/client-details">Thomas Bordelon</a></h6>
          									<span className="text-xs font-medium badge bg-pink-transparent">Manager</span>
          								</div>
          								<div>
          									<p className="mb-2 truncate">Project : Travel Planning Website</p>
          									<div className="mb-2 progress progress-xs">
          										<div className="bg-red-600 progress-bar" role="progressbar" style="width: 20%"></div>
          									</div>
          									<div className="flex items-center justify-between">
          										<div className="avatar-list-stacked avatar-group-sm">
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-10.jpg" className="border border-white" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-11.jpg" className="border border-white" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-12.jpg" className="border border-white" alt="img" />
          											</span>
          											<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          												+2
          											</a>
          										</div>
          										<span className="text-red-600">20%</span>
          									</div>
          								</div>
          								<div className="pt-3 mt-3 flex items-center justify-between border-t">
          									<div>
          										<p className="mb-1 text-xs">Company</p>
          										<h6 className="font-normal truncate">Aurora Technologies</h6>
          									</div>
          									<div className="flex items-center icons-social">
          										<a href="#" className="me-2 bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-message"></i></a>
          										<a href="#" className="bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-phone"></i></a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/client-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
          											<img src="/assets/img/users/user-45.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_client">
          													<i className="me-1 ti ti-edit"></i>Edit
          												</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/client-details">Kathleen Gutierrez</a></h6>
          									<span className="text-xs font-medium badge bg-pink-transparent">Director</span>
          								</div>
          								<div>
          									<p className="mb-2 truncate">Project : Service Booking Software</p>
          									<div className="mb-2 progress progress-xs">
          										<div className="bg-green-600 progress-bar" role="progressbar" style="width: 95%"></div>
          									</div>
          									<div className="flex items-center justify-between">
          										<div className="avatar-list-stacked avatar-group-sm">
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-13.jpg" className="border border-white" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-14.jpg" className="border border-white" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-15.jpg" className="border border-white" alt="img" />
          											</span>
          											<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          												+3
          											</a>
          										</div>
          										<span className="text-green-600">95%</span>
          									</div>
          								</div>
          								<div className="pt-3 mt-3 flex items-center justify-between border-t">
          									<div>
          										<p className="mb-1 text-xs">Company</p>
          										<h6 className="font-normal truncate">BlueSky Ventures</h6>
          									</div>
          									<div className="flex items-center icons-social">
          										<a href="#" className="me-2 bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-message"></i></a>
          										<a href="#" className="bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-phone"></i></a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/client-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
          											<img src="/assets/img/users/user-46.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_client">
          													<i className="me-1 ti ti-edit"></i>Edit
          												</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/client-details">Bruce Wright</a></h6>
          									<span className="text-xs font-medium badge bg-pink-transparent">CEO</span>
          								</div>
          								<div>
          									<p className="mb-2 truncate">Project : Hotel Booking App</p>
          									<div className="mb-2 progress progress-xs">
          										<div className="progress-bar bg-pink" role="progressbar" style="width: 78%"></div>
          									</div>
          									<div className="flex items-center justify-between">
          										<div className="avatar-list-stacked avatar-group-sm">
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-16.jpg" className="border border-white" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-17.jpg" className="border border-white" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-18.jpg" className="border border-white" alt="img" />
          											</span>
          											<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          												+3
          											</a>
          										</div>
          										<span className="text-pink">78%</span>
          									</div>
          								</div>
          								<div className="pt-3 mt-3 flex items-center justify-between border-t">
          									<div>
          										<p className="mb-1 text-xs">Company</p>
          										<h6 className="font-normal truncate">TerraFusion Energy</h6>
          									</div>
          									<div className="flex items-center icons-social">
          										<a href="#" className="me-2 bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-message"></i></a>
          										<a href="#" className="bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-phone"></i></a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/client-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
          											<img src="/assets/img/users/user-47.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_client">
          													<i className="me-1 ti ti-edit"></i>Edit
          												</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/client-details">Estelle Morgan</a></h6>
          									<span className="text-xs font-medium badge bg-pink-transparent">Manager</span>
          								</div>
          								<div>
          									<p className="mb-2 truncate">Project :Car & Bike Rental Software</p>
          									<div className="mb-2 progress progress-xs">
          										<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 45%"></div>
          									</div>
          									<div className="flex items-center justify-between">
          										<div className="avatar-list-stacked avatar-group-sm">
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-19.jpg" className="border border-white" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-20.jpg" className="border border-white" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-21.jpg" className="border border-white" alt="img" />
          											</span>
          											<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          												+2
          											</a>
          										</div>
          										<span className="text-yellow-600">45%</span>
          									</div>
          								</div>
          								<div className="pt-3 mt-3 flex items-center justify-between border-t">
          									<div>
          										<p className="mb-1 text-xs">Company</p>
          										<h6 className="font-normal truncate">UrbanPulse Design</h6>
          									</div>
          									<div className="flex items-center icons-social">
          										<a href="#" className="me-2 bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-message"></i></a>
          										<a href="#" className="bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-phone"></i></a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/client-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
          											<img src="/assets/img/users/user-48.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_client">
          													<i className="me-1 ti ti-edit"></i>Edit
          												</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/client-details">Stephen Dias</a></h6>
          									<span className="text-xs font-medium badge bg-pink-transparent">CEO</span>
          								</div>
          								<div>
          									<p className="mb-2 truncate">Project : Food Order App</p>
          									<div className="mb-2 progress progress-xs">
          										<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 35%"></div>
          									</div>
          									<div className="flex items-center justify-between">
          										<div className="avatar-list-stacked avatar-group-sm">
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-22.jpg" className="border border-white" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-23.jpg" className="border border-white" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-24.jpg" className="border border-white" alt="img" />
          											</span>
          											<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          												+2
          											</a>
          										</div>
          										<span className="text-yellow-600">35%</span>
          									</div>
          								</div>
          								<div className="pt-3 mt-3 flex items-center justify-between border-t">
          									<div>
          										<p className="mb-1 text-xs">Company</p>
          										<h6 className="font-normal truncate">Nimbus Networks</h6>
          									</div>
          									<div className="flex items-center icons-social">
          										<a href="#" className="me-2 bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-message"></i></a>
          										<a href="#" className="bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-phone"></i></a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/client-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
          											<img src="/assets/img/users/user-43.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_client">
          													<i className="me-1 ti ti-edit"></i>Edit
          												</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/client-details">Angela Thomas</a></h6>
          									<span className="text-xs font-medium badge bg-pink-transparent">Consultant</span>
          								</div>
          								<div>
          									<p className="mb-2 truncate">Project : POS Admin Software</p>
          									<div className="mb-2 progress progress-xs">
          										<div className="progress-bar bg-purple" role="progressbar" style="width: 55%"></div>
          									</div>
          									<div className="flex items-center justify-between">
          										<div className="avatar-list-stacked avatar-group-sm">
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-25.jpg" className="border border-white" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-26.jpg" className="border border-white" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-27.jpg" className="border border-white" alt="img" />
          											</span>
          											<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          												+1
          											</a>
          										</div>
          										<span className="text-purple">55%</span>
          									</div>
          								</div>
          								<div className="pt-3 mt-3 flex items-center justify-between border-t">
          									<div>
          										<p className="mb-1 text-xs">Company</p>
          										<h6 className="font-normal truncate">Epicurean Delights</h6>
          									</div>
          									<div className="flex items-center icons-social">
          										<a href="#" className="me-2 bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-message"></i></a>
          										<a href="#" className="bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-phone"></i></a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/client-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
          											<img src="/assets/img/users/user-49.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_client">
          													<i className="me-1 ti ti-edit"></i>Edit
          												</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/client-details">Charles  Ramos</a></h6>
          									<span className="text-xs font-medium badge bg-pink-transparent">CEO</span>
          								</div>
          								<div>
          									<p className="mb-2 truncate">Project : Chat & Call  Mobile App</p>
          									<div className="mb-2 progress progress-xs">
          										<div className="bg-red-600 progress-bar" role="progressbar" style="width: 25%"></div>
          									</div>
          									<div className="flex items-center justify-between">
          										<div className="avatar-list-stacked avatar-group-sm">
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-28.jpg" className="border border-white" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-29.jpg" className="border border-white" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-30.jpg" className="border border-white" alt="img" />
          											</span>
          											<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          												+1
          											</a>
          										</div>
          										<span className="text-red-600">25%</span>
          									</div>
          								</div>
          								<div className="pt-3 mt-3 flex items-center justify-between border-t">
          									<div>
          										<p className="mb-1 text-xs">Company</p>
          										<h6 className="font-normal truncate">AlphaTech Solutions</h6>
          									</div>
          									<div className="flex items-center icons-social">
          										<a href="#" className="me-2 bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-message"></i></a>
          										<a href="#" className="bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-phone"></i></a>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/client-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
          											<img src="/assets/img/users/user-50.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_client">
          													<i className="me-1 ti ti-edit"></i>Edit
          												</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/client-details">Shirley Begaye</a></h6>
          									<span className="text-xs font-medium badge bg-pink-transparent">Manager</span>
          								</div>
          								<div>
          									<p className="mb-2 truncate">Project : Invoicing & Billing Software</p>
          									<div className="mb-2 progress progress-xs">
          										<div className="bg-green-600 progress-bar" role="progressbar" style="width: 98%"></div>
          									</div>
          									<div className="flex items-center justify-between">
          										<div className="avatar-list-stacked avatar-group-sm">
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-31.jpg" className="border border-white" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-32.jpg" className="border border-white" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img src="/assets/img/users/user-33.jpg" className="border border-white" alt="img" />
          											</span>
          											<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          												+1
          											</a>
          										</div>
          										<span className="text-green-600">98%</span>
          									</div>
          								</div>
          								<div className="pt-3 mt-3 flex items-center justify-between border-t">
          									<div>
          										<p className="mb-1 text-xs">Company</p>
          										<h6 className="font-normal truncate">Phoenix Solutions</h6>
          									</div>
          									<div className="flex items-center icons-social">
          										<a href="#" className="me-2 bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-message"></i></a>
          										<a href="#" className="bg-gray-100 avatar avatar-rounded avatar-sm"><i className="ti ti-phone"></i></a>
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
