import { MainWrapper } from "@/components/layout/main-wrapper";

export default function DomainPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Domain</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Superadmin
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Domain List</li>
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
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				
          
          
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5>Domain List</h5>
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
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Monthly</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Yearly</a>
          									</li>
          								</ul>
          							</div>
          							<div className="me-3 dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									Select Status
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Approved</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Pending</a>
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
          										<th className="no-sort">
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" id="select-all" />
          											</div>
          										</th>
          										<th>Name</th>
          										<th>Domain URL</th>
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
          										<td>bwi.example.com</td>
          										<td>Advanced (Monthly)</td>
          										<td>12 Sep 2024</td>
          										<td>
          											<a href="#" className="inline-flex items-center badge badge-soft-success badge-xs">
          												<i className="me-1 ti ti-checks"></i>Approved
          											</a>
          										</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#domain_approved"><i className="ti ti-eye"></i></a>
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
          										<td>sd.example.com</td>
          										<td>Basic (Yearly)</td>
          										<td>24 Oct 2024</td>
          										<td>
          											<a href="#" className="inline-flex items-center badge badge-soft-skyblue badge-xs">
          												<i className="me-1 ti ti-clock"></i>Pending
          											</a>
          										</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#domain_pending"><i className="ti ti-eye"></i></a>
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
          										<td>qn.example.com</td>
          										<td>Advanced (Monthly)</td>
          										<td>18 Feb 2024</td>
          										<td>
          											<a href="#" className="inline-flex items-center badge badge-soft-danger badge-xs">
          												<i className="me-1 ti ti-x"></i>Rejected
          											</a>
          										</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#domain_rejected"><i className="ti ti-eye"></i></a>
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
          										<td>eve.example.com</td>
          										<td>Advanced (Monthly)</td>
          										<td>17 Oct 2024</td>
          										<td>
          											<a href="#" className="inline-flex items-center badge badge-soft-success badge-xs">
          												<i className="me-1 ti ti-checks"></i>Approved
          											</a>
          										</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#domain_approved"><i className="ti ti-eye"></i></a>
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
          										<td>at.example.com</td>
          										<td>Enterprise (Monthly)</td>
          										<td>20 Jul 2024</td>
          										<td>
          											<a href="#" className="inline-flex items-center badge badge-soft-success badge-xs">
          												<i className="me-1 ti ti-checks"></i>Approved
          											</a>
          										</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#domain_approved"><i className="ti ti-eye"></i></a>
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
          										<td>bsv.example.com</td>
          										<td>Advanced (Monthly)</td>
          										<td>10 Apr 2024</td>
          										<td>
          											<a href="#" className="inline-flex items-center badge badge-soft-skyblue badge-xs">
          												<i className="me-1 ti ti-clock"></i>Pending
          											</a>
          										</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#domain_pending"><i className="ti ti-eye"></i></a>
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
          										<td>tfe.example.com</td>
          										<td>Enterprise (Yearly)</td>
          										<td>29 Aug 2024</td>
          										<td>
          											<a href="#" className="inline-flex items-center badge badge-soft-success badge-xs">
          												<i className="me-1 ti ti-checks"></i>Approved
          											</a>
          										</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#domain_approved"><i className="ti ti-eye"></i></a>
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
          										<td>upd.example.com</td>
          										<td>Basic (Monthly)</td>
          										<td>22 Feb 2024</td>
          										<td>
          											<a href="#" className="inline-flex items-center badge badge-soft-danger badge-xs">
          												<i className="me-1 ti ti-x"></i>Rejected
          											</a>
          										</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#domain_rejected"><i className="ti ti-eye"></i></a>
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
          										<td>nn.example.com</td>
          										<td>Basic (Yearly)</td>
          										<td>03 Nov 2024</td>
          										<td>
          											<a href="#" className="inline-flex items-center badge badge-soft-success badge-xs">
          												<i className="me-1 ti ti-checks"></i>Approved
          											</a>
          										</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#domain_approved"><i className="ti ti-eye"></i></a>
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
          										<td>ed.example.com</td>
          										<td>Advanced (Monthly)</td>
          										<td>17 Dec 2024</td>
          										<td>
          											<a href="#" className="inline-flex items-center badge badge-soft-success badge-xs">
          												<i className="me-1 ti ti-checks"></i>Approved
          											</a>
          										</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#domain_approved"><i className="ti ti-eye"></i></a>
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
