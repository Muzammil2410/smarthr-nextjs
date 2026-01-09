import { MainWrapper } from "@/components/layout/main-wrapper";

export default function CompaniesPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Companies</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Application
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Companies List</li>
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
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_company" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Company</a>
          						</div>
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				
          
          				<div className="row">
          
          					
          					<div className="flex col-lg-3 col-md-6">
          						<div className="flex-1 card">
          							<div className="flex items-center justify-between card-body">
          								<div className="overflow-hidden flex items-center">
          									<span className="flex-shrink-0 bg-primary avatar avatar-lg">
          										<i className="text-base ti ti-building"></i>
          									</span>
          									<div className="ms-2 overflow-hidden">
          										<p className="mb-1 text-xs font-medium truncate">Total Companies</p>
          										<h4>950</h4>
          									</div>
          								</div>
          								<div id="total-chart"></div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="flex col-lg-3 col-md-6">
          						<div className="flex-1 card">
          							<div className="flex items-center justify-between card-body">
          								<div className="overflow-hidden flex items-center">
          									<span className="flex-shrink-0 bg-green-600 avatar avatar-lg">
          										<i className="text-base ti ti-building"></i>
          									</span>
          									<div className="ms-2 overflow-hidden">
          										<p className="mb-1 text-xs font-medium truncate">Active Companies</p>
          										<h4>920</h4>
          									</div>
          								</div>
          								<div id="active-chart"></div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="flex col-lg-3 col-md-6">
          						<div className="flex-1 card">
          							<div className="flex items-center justify-between card-body">
          								<div className="overflow-hidden flex items-center">
          									<span className="flex-shrink-0 bg-red-600 avatar avatar-lg">
          										<i className="text-base ti ti-building"></i>
          									</span>
          									<div className="ms-2 overflow-hidden">
          										<p className="mb-1 text-xs font-medium truncate">Inactive Companies</p>
          										<h4>30</h4>
          									</div>
          								</div>
          								<div id="inactive-chart"></div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="flex col-lg-3 col-md-6">
          						<div className="flex-1 card">
          							<div className="flex items-center justify-between card-body">
          								<div className="overflow-hidden flex items-center">
          									<span className="flex-shrink-0 avatar avatar-lg bg-skyblue">
          										<i className="text-base ti ti-map-pin-check"></i>
          									</span>
          									<div className="ms-2 overflow-hidden">
          										<p className="mb-1 text-xs font-medium truncate">Company Location</p>
          										<h4>180</h4>
          									</div>
          								</div>
          								<div id="location-chart"></div>
          							</div>
          						</div>
          					</div>
          					
          
          				</div>
          
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5>Companies List</h5>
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
          									Select Plan
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Advanced</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Basic</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Enterprise</a>
          									</li>
          								</ul>
          							</div>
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
          										<th>Company Name</th>
          										<th>Email</th>
          										<th>Account URL</th>
          										<th>Plan</th>
          										<th>Created Date</th>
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
          												<a href="#" className="border rounded-full avatar avatar-md">
          													<img src="/assets/img/company/company-01.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">BrightWave Innovations</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>michael@example.com</td>
          										<td>bwi.example.com</td>
          										<td>
          											<div className="flex items-center justify-between">
          												<p className="mb-0 me-2">Advanced (Monthly)</p>
          												<a href="#" data-bs-toggle="modal" className="badge badge-purple badge-xs" data-bs-target="#upgrade_info">Upgrade</a>
          											</div>
          										</td>
          										<td>12 Sep 2024</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2"  data-bs-toggle="modal" data-bs-target="#company_detail"><i className="ti ti-eye"></i></a>
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border rounded-full avatar avatar-md">
          													<img src="/assets/img/company/company-02.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Stellar Dynamics</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>sophie@example.com</td>
          										<td>sd.example.com</td>
          										<td>											
          											<div className="flex items-center justify-between">
          												<p className="mb-0 me-2">Basic (Yearly)</p>
          												<a href="#" data-bs-toggle="modal" className="badge badge-purple badge-xs" data-bs-target="#upgrade_info">Upgrade</a>
          											</div>
          										</td>
          										<td>24 Oct 2024</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#company_detail"><i className="ti ti-eye"></i></a>
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border rounded-full avatar avatar-md">
          													<img src="/assets/img/company/company-03.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Quantum Nexus</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>cameron@example.com</td>
          										<td>qn.example.com</td>
          										<td>
          											<div className="flex items-center justify-between">
          												<p className="mb-0 me-2">Advanced (Monthly)</p>
          												<a href="#" data-bs-toggle="modal" className="badge badge-purple badge-xs" data-bs-target="#upgrade_info">Upgrade</a>
          											</div>
          										</td>
          										<td>18 Feb 2024</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#company_detail"><i className="ti ti-eye"></i></a>
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border rounded-full avatar avatar-md">
          													<img src="/assets/img/company/company-04.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">EcoVision Enterprises</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>doris@example.com</td>
          										<td>eve.example.com</td>
          										<td>
          											<div className="flex items-center justify-between">
          												<p className="mb-0 me-2">Advanced (Monthly)</p> 
          												<a href="#" data-bs-toggle="modal" className="badge badge-purple badge-xs" data-bs-target="#upgrade_info">Upgrade</a>
          											</div>
          										</td>
          										<td>17 Oct 2024</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2"  data-bs-toggle="modal" data-bs-target="#company_detail"><i className="ti ti-eye"></i></a>
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border rounded-full avatar avatar-md">
          													<img src="/assets/img/company/company-05.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Aurora Technologies</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>thomas@example.com</td>
          										<td>at.example.com</td>
          										<td>
          											<div className="flex items-center justify-between">
          												<p className="mb-0 me-2">Enterprise (Monthly)</p>
          												<a href="#" data-bs-toggle="modal" className="badge badge-purple badge-xs" data-bs-target="#upgrade_info">Upgrade</a>
          											</div>
          										</td>
          										<td>20 Jul 2024</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#company_detail"><i className="ti ti-eye"></i></a>
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border rounded-full avatar avatar-md">
          													<img src="/assets/img/company/company-06.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">BlueSky Ventures</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>kathleen@example.com</td>
          										<td>bsv.example.com</td>
          										<td>
          											<div className="flex items-center justify-between">
          												<p className="mb-0 me-2">Advanced (Monthly)</p> 
          												<a href="#" data-bs-toggle="modal" className="badge badge-purple badge-xs" data-bs-target="#upgrade_info">Upgrade</a>
          											</div>
          										</td>
          										<td>10 Apr 2024</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#company_detail"><i className="ti ti-eye"></i></a>
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border rounded-full avatar avatar-md">
          													<img src="/assets/img/company/company-07.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">TerraFusion Energy</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>bruce@example.com</td>
          										<td>tfe.example.com</td>
          										<td>
          											<div className="flex items-center justify-between">
          												<p className="mb-0 me-2">Enterprise (Yearly)</p>
          												<a href="#" data-bs-toggle="modal" className="badge badge-purple badge-xs" data-bs-target="#upgrade_info">Upgrade</a>
          											</div>
          										</td>
          										<td>29 Aug 2024</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#company_detail"><i className="ti ti-eye"></i></a>
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border rounded-full avatar avatar-md">
          													<img src="/assets/img/company/company-08.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">UrbanPulse Design</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>estelle@example.com</td>
          										<td>upd.example.com</td>
          										<td>
          											<div className="flex items-center justify-between">
          												<p className="mb-0 me-2">Basic (Monthly)</p>
          												<a href="#" data-bs-toggle="modal" className="badge badge-purple badge-xs" data-bs-target="#upgrade_info">Upgrade</a>
          											</div>
          										</td>
          										<td>22 Feb 2024</td>
          										<td>
          											<span className="inline-flex items-center badge badge-danger badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Inactive
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2"  data-bs-toggle="modal" data-bs-target="#company_detail"><i className="ti ti-eye"></i></a>
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border rounded-full avatar avatar-md">
          													<img src="/assets/img/company/company-09.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Nimbus Networks</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>stephen@example.com</td>
          										<td>nn.example.com</td>
          										<td>
          											<div className="flex items-center justify-between">
          												<p className="mb-0 me-2">Basic (Yearly)</p>
          												<a href="#" data-bs-toggle="modal" className="badge badge-purple badge-xs" data-bs-target="#upgrade_info">Upgrade</a>
          											</div>
          										</td>
          										<td>03 Nov 2024</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#company_detail"><i className="ti ti-eye"></i></a>
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="ti ti-edit"></i></a>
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
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="border rounded-full avatar avatar-md">
          													<img src="/assets/img/company/company-10.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Epicurean Delights</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>angela@example.com</td>
          										<td>ed.example.com</td>
          										<td>
          											<div className="flex items-center justify-between">
          												`<p className="mb-0 me-2">Advanced (Monthly)</p>
          												<a href="#" data-bs-toggle="modal" className="badge badge-purple badge-xs" data-bs-target="#upgrade_info">Upgrade</a>
          											</div>
          										</td>
          										<td>17 Dec 2024</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#company_detail"><i className="ti ti-eye"></i></a>
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="ti ti-edit"></i></a>
          												<a href="javascript:void(0);" data-bs-target="#delete_modal" data-bs-toggle="modal"><i className="ti ti-trash"></i></a>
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
