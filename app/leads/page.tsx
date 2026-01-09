import { MainWrapper } from "@/components/layout/main-wrapper";

export default function LeadsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Leads</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									CRM
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Contacts List</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="me-2 mb-2">
          							<div className="border bg-white rounded p-1 me-2 flex items-center icon-list">
          								<a href="/leads" className="text-white me-1 bg-primary btn btn-icon btn-sm active"><i className="ti ti-list-tree"></i></a>
          								<a href="/leads-grid" className="btn btn-icon btn-sm"><i className="ti ti-layout-grid"></i></a>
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
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_leads" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Lead</a>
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
          						<h5>Leads List</h5>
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
          									Tags
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Closed</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Contacted</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Lost</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Not Contacted</a>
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
          										<th>Lead Name</th>
          										<th>Company Name</th>
          										<th>Phone</th>
          										<th>Email</th>
          										<th>Tags</th>
          										<th>Created Date</th>
          										<th>Lead Owner</th>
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
          										<td><h6 className="text-sm font-medium"><a href="/leads-details">Collins</a></h6></td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="/company-details" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/company/company-01.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="text-sm font-normal text-gray-5"><a href="/company-details">BrightWave Innovations</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>(123) 4567 890</td>
          										<td>anthony@example.com</td>
          										<td>
          											<span className="badge badge-success-transparent">Closed</span>
          										</td>
          										<td>14 Jan 2024</td>
          										<td>Hendry Milner</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leads"><i className="ti ti-edit"></i></a>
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
          										<td><h6 className="text-sm font-medium"><a href="/leads-details">Konopelski</a></h6></td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="/company-details" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/company/company-02.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="text-sm font-normal text-gray-5"><a href="/company-details">Stellar Dynamics</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>(179) 7382 829</td>
          										<td>brian@example.com</td>
          										<td>
          											<span className="badge badge-purple-transparent">Contacted</span>
          										</td>
          										<td>21 Jan 2024</td>
          										<td>Guilory Berggren</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leads"><i className="ti ti-edit"></i></a>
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
          										<td><h6 className="text-sm font-medium"><a href="/leads-details">Adams</a></h6></td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="/company-details" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/company/company-03.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="text-sm font-normal text-gray-5"><a href="/company-details">Quantum Nexus</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>(184) 2719 738</td>
          										<td>harvey@example.com</td>
          										<td>
          											<span className="badge badge-danger-transparent">Lost</span>
          										</td>
          										<td>20 Feb 2024</td>
          										<td>Jami Carlile</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leads"><i className="ti ti-edit"></i></a>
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
          										<td><h6 className="text-sm font-medium"><a href="/leads-details">Schumm</a></h6></td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="/company-details" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/company/company-04.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="text-sm font-normal text-gray-5"><a href="/company-details">EcoVision Enterprises</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>(193) 7839 748</td>
          										<td>peral@example.com</td>
          										<td>
          											<span className="badge badge-warning-transparent">Not Contacted</span>
          										</td>
          										<td>15 Mar 2024</td>
          										<td>Theresa Nelson</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leads"><i className="ti ti-edit"></i></a>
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
          										<td><h6 className="text-sm font-medium"><a href="/leads-details">Wisozk</a></h6></td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="/company-details" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/company/company-05.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="text-sm font-normal text-gray-5"><a href="/company-details">Aurora Technologies</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>(183) 9302 890</td>
          										<td>martniwr@example.com</td>
          										<td>
          											<span className="badge badge-success-transparent"> Closed</span>
          										</td>
          										<td>12 Apr 2024</td>
          										<td>Smith Cooper</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leads"><i className="ti ti-edit"></i></a>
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
          										<td><h6 className="text-sm font-medium"><a href="/leads-details">Heller</a></h6></td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="/company-details" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/company/company-06.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="text-sm font-normal text-gray-5"><a href="/company-details">BlueSky Ventures</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>(120) 3728 039</td>
          										<td>ray456@example.com</td>
          										<td>
          											<span className="badge badge-purple-transparent"> Contacted</span>
          										</td>
          										<td>20 Apr 2024</td>
          										<td>Martin Lewis</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leads"><i className="ti ti-edit"></i></a>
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
          										<td><h6 className="text-sm font-medium"><a href="/leads-details">Gutkowski</a></h6></td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="/company-details" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/company/company-07.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="text-sm font-normal text-gray-5"><a href="/company-details">TerraFusion Energy</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>(102) 8480 832</td>
          										<td>murray@example.com</td>
          										<td>
          											<span className="badge badge-warning-transparent"> Not Contacted</span>
          										</td>
          										<td>06 Jul 2024</td>
          										<td>Newell Egan</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leads"><i className="ti ti-edit"></i></a>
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
          										<td><h6 className="text-sm font-medium"><a href="/leads-details">Walter</a></h6></td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="/company-details" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/company/company-08.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="text-sm font-normal text-gray-5"><a href="/company-details">UrbanPulse Design</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>(162) 8920 713</td>
          										<td>smtih@example.com</td>
          										<td>
          											<span className="badge badge-success-transparent"> Closed</span>
          										</td>
          										<td>02 Sep 2024</td>
          										<td>Janet Carlson</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leads"><i className="ti ti-edit"></i></a>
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
          										<td><h6 className="text-sm font-medium"><a href="/leads-details">Hansen</a></h6></td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="/company-details" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/company/company-09.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="text-sm font-normal text-gray-5"><a href="/company-details">Nimbus Networks</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>(189) 0920 723</td>
          										<td>connie@example.com</td>
          										<td>
          											<span className="badge badge-success-transparent"> Closed</span>
          										</td>
          										<td>15 Nov 2024</td>
          										<td>Craig Brown</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leads"><i className="ti ti-edit"></i></a>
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
          										<td><h6 className="text-sm font-medium"><a href="/leads-details">Leuschke</a></h6></td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="/company-details" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/company/company-10.svg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="text-sm font-normal text-gray-5"><a href="/company-details">Epicurean Delights</a></h6>
          												</div>
          											</div>
          										</td>
          										<td>(168) 8392 823</td>
          										<td>broaddus@example.com</td>
          										<td>
          											<span className="badge badge-danger-transparent"> Lost</span>
          										</td>
          										<td>10 Dec 2024</td>
          										<td>Daniel Byrne</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leads"><i className="ti ti-edit"></i></a>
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
