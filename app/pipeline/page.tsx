import { MainWrapper } from "@/components/layout/main-wrapper";

export default function PipelinePage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Pipeline</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									CRM
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Pipeline List</li>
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
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_pipeline" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Pipeline</a>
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
          						<h5>Pipeline List</h5>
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
          									Stage
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Won</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">In Pipeline</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Conversation</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Follow Up</a>
          									</li>
          								</ul>
          							</div>
          							<div className="me-3 dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									$0.00 - $0.00
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">$10 - $20</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">$20 - $30</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">$40 - $50</a>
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
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">InActive</a>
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
          										<th>Pipeline Name</th>
          										<th>Total Deal Value</th>
          										<th>No of Deals</th>
          										<th>Stages</th>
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
          										<td><h6 className="text-sm font-medium">Sales</h6></td>
          										<td>
          											$4,50,000
          										</td>
          										<td>315</td>
          										<td>
          											<div className="flex items-center">
          												<div className="me-2 progress" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" style="height: 5px; min-width: 80px;">
          													<div className="bg-green-600 progress-bar" style="width: 100%"></div>
          												  </div>
          												  <span className="text-sm font-normal">Won</span>
          											</div>
          										</td>
          										<td>14 Jan 2024</td>
          										<td><span className="inline-flex items-center badge badge-success badge-xs"> <i className="me-1 ti ti-point-filled"></i>Active </span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_pipeline"><i className="ti ti-edit"></i></a>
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
          										<td><h6 className="text-sm font-medium">Marketing</h6></td>
          										<td>
          											$3,15,000
          										</td>
          										<td>447</td>
          										<td>
          											<div className="flex items-center">
          												<div className="me-2 progress" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" style="height: 5px; min-width: 80px;">
          													<div className="progress-bar bg-purple" style="width: 100%"></div>
          												  </div>
          												  <span className="text-sm font-normal">In Pipeline</span>
          											</div>
          										</td>
          										<td>21 Jan 2024</td>
          										<td><span className="inline-flex items-center badge badge-success badge-xs"> <i className="me-1 ti ti-point-filled"></i>Active </span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_pipeline"><i className="ti ti-edit"></i></a>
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
          										<td><h6 className="text-sm font-medium">Calls</h6></td>
          										<td>
          											$8,40,000
          										</td>
          										<td>654</td>
          										<td>
          											<div className="flex items-center">
          												<div className="me-2 progress" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" style="height: 5px; min-width: 80px;">
          													<div className="bg-green-600 progress-bar" style="width: 100%"></div>
          												  </div>
          												  <span className="text-sm font-normal">Won</span>
          											</div>
          										</td>
          										<td>20 Feb 2024</td>
          										<td><span className="inline-flex items-center badge badge-success badge-xs"> <i className="me-1 ti ti-point-filled"></i>Active </span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_pipeline"><i className="ti ti-edit"></i></a>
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
          										<td><h6 className="text-sm font-medium">Email</h6></td>
          										<td>
          											$6,10,000
          										</td>
          										<td>545</td>
          										<td>
          											<div className="flex items-center">
          												<div className="me-2 progress" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" style="height: 5px; min-width: 80px;">
          													<div className="progress-bar bg-skyblue" style="width: 100%"></div>
          												  </div>
          												  <span className="text-sm font-normal">Conversation</span>
          											</div>
          										</td>
          										<td>15 Mar 2024</td>
          										<td><span className="inline-flex items-center badge badge-success badge-xs"> <i className="me-1 ti ti-point-filled"></i>Active </span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_pipeline"><i className="ti ti-edit"></i></a>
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
          										<td><h6 className="text-sm font-medium">Chats</h6></td>
          										<td>
          											$4,70,000
          										</td>
          										<td>787</td>
          										<td>
          											<div className="flex items-center">
          												<div className="me-2 progress" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" style="height: 5px; min-width: 80px;">
          													<div className="progress-bar bg-skyblue" style="width: 100%"></div>
          												  </div>
          												  <span className="text-sm font-normal">Won</span>
          											</div>
          										</td>
          										<td>12 Apr 2024</td>
          										<td><span className="inline-flex items-center badge badge-success badge-xs"> <i className="me-1 ti ti-point-filled"></i>Active </span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_pipeline"><i className="ti ti-edit"></i></a>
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
          										<td><h6 className="text-sm font-medium">Operational</h6></td>
          										<td>
          											$5,50,000
          										</td>
          										<td>787</td>
          										<td>
          											<div className="flex items-center">
          												<div className="me-2 progress" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" style="height: 5px; min-width: 80px;">
          													<div className="bg-yellow-600 progress-bar" style="width: 100%"></div>
          												  </div>
          												  <span className="text-sm font-normal">Follow Up</span>
          											</div>
          										</td>
          										<td>20 Apr 2024</td>
          										<td><span className="inline-flex items-center badge badge-success badge-xs"> <i className="me-1 ti ti-point-filled"></i>Active </span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_pipeline"><i className="ti ti-edit"></i></a>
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
          										<td><h6 className="text-sm font-medium">Collabrative</h6></td>
          										<td>
          											$5,00,000
          										</td>
          										<td>315</td>
          										<td>
          											<div className="flex items-center">
          												<div className="me-2 progress" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" style="height: 5px; min-width: 80px;">
          													<div className="bg-green-600 progress-bar" style="width: 100%"></div>
          												  </div>
          												  <span className="text-sm font-normal">Won</span>
          											</div>
          										</td>
          										<td>06 Jul 2024</td>
          										<td><span className="inline-flex items-center badge badge-danger badge-xs"> <i className="me-1 ti ti-point-filled"></i>Inactive </span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_pipeline"><i className="ti ti-edit"></i></a>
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
          										<td><h6 className="text-sm font-medium">Differentiate</h6></td>
          										<td>
          											$4,50,000
          										</td>
          										<td>478</td>
          										<td>
          											<div className="flex items-center">
          												<div className="me-2 progress" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" style="height: 5px; min-width: 80px;">
          													<div className="progress-bar bg-pink" style="width: 100%"></div>
          												  </div>
          												  <span className="text-sm font-normal">Schedule servise</span>
          											</div>
          										</td>
          										<td>02 Sep 2024</td>
          										<td><span className="inline-flex items-center badge badge-success badge-xs"> <i className="me-1 ti ti-point-filled"></i>Active </span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_pipeline"><i className="ti ti-edit"></i></a>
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
          										<td><h6 className="text-sm font-medium">Interact</h6></td>
          										<td>
          											$6,20,000
          										</td>
          										<td>664</td>
          										<td>
          											<div className="flex items-center">
          												<div className="me-2 progress" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" style="height: 5px; min-width: 80px;">
          													<div className="bg-green-600 progress-bar" style="width: 100%"></div>
          												  </div>
          												  <span className="text-sm font-normal">Won</span>
          											</div>
          										</td>
          										<td>15 Nov 2024</td>
          										<td><span className="inline-flex items-center badge badge-success badge-xs"> <i className="me-1 ti ti-point-filled"></i>Active </span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_pipeline"><i className="ti ti-edit"></i></a>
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
          										<td><h6 className="text-sm font-medium">Identify</h6></td>
          										<td>
          											$7,40,000
          										</td>
          										<td>128</td>
          										<td>
          											<div className="flex items-center">
          												<div className="me-2 progress" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" style="height: 5px; min-width: 80px;">
          													<div className="bg-red-600 progress-bar" style="width: 100%"></div>
          												  </div>
          												  <span className="text-sm font-normal">Lost</span>
          											</div>
          										</td>
          										<td>10 Dec 2024</td>
          										<td><span className="inline-flex items-center badge badge-success badge-xs"> <i className="me-1 ti ti-point-filled"></i>Active </span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_pipeline"><i className="ti ti-edit"></i></a>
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
