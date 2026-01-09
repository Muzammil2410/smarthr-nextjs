import { MainWrapper } from "@/components/layout/main-wrapper";

export default function DealsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Deals</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									CRM
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Deals List</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="me-2 mb-2">
          							<div className="border bg-white rounded p-1 me-2 flex items-center icon-list">
          								<a href="/deals" className="text-white me-1 bg-primary btn btn-icon btn-sm active"><i className="ti ti-list-tree"></i></a>
          								<a href="/deals-grid" className="btn btn-icon btn-sm"><i className="ti ti-layout-grid"></i></a>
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
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_deals" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Deal</a>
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
          						<h5>Deal List</h5>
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
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Quality To Buy</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Proposal Made</a>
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
          										<th>Deal Name</th>
          										<th>Stage</th>
          										<th>Deal Value</th>
          										<th>Tags</th>
          										<th>Expected Closed Date</th>
          										<th>Owner</th>
          										<th>Probability</th>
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
          											<h6 className="text-sm font-medium"><a href="/deals-details">Collins</a></h6>
          										</td>
          										<td>Quality To Buy</td>
          										<td>$4,50,000</td>
          										<td>
          											<span className="badge badge-info-transparent">Promotion</span>
          										</td>
          										<td>14 Jan 2024</td>
          										<td>Hendry</td>
          										<td>
          											70%
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-info badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Open
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_deals"><i className="ti ti-edit"></i></a>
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
          											<h6 className="text-sm font-medium"><a href="/deals-details">Konopelski</a></h6>
          										</td>
          										<td>Proposal Made</td>
          										<td>$3,15,000</td>
          										<td>
          											<span className="badge badge-warning-transparent">Rated</span>
          										</td>
          										<td>21 Jan 2024</td>
          										<td>Guilory</td>
          										<td>
          											85%
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Won
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_deals"><i className="ti ti-edit"></i></a>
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
          											<h6 className="text-sm font-medium"><a href="/deals-details">Adams</a></h6>
          										</td>
          										<td>Contact Made</td>
          										<td>$8,40,000</td>
          										<td>
          											<span className="badge badge-info-transparent">Promotion</span>
          										</td>
          										<td>20 Feb 2024</td>
          										<td>Jami</td>
          										<td>
          											60%
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-info badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Open
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_deals"><i className="ti ti-edit"></i></a>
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
          											<h6 className="text-sm font-medium"><a href="/deals-details">Schumm</a></h6>
          										</td>
          										<td>Quality To Buy</td>
          										<td>$6,10,000</td>
          										<td>
          											<span className="badge badge-pink-transparent">Collab</span>
          										</td>
          										<td>15 Mar 2024</td>
          										<td>Theresa</td>
          										<td>
          											75%
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Won
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_deals"><i className="ti ti-edit"></i></a>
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
          											<h6 className="text-sm font-medium"><a href="/deals-details">Wisozk</a></h6>
          										</td>
          										<td>Presentation</td>
          										<td>$4,70,000</td>
          										<td>
          											<span className="badge badge-danger-transparent">Rejected</span>
          										</td>
          										<td>12 Apr 2024</td>
          										<td>Smith</td>
          										<td>
          											80%
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Won
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_deals"><i className="ti ti-edit"></i></a>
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
          											<h6 className="text-sm font-medium"><a href="/deals-details">Heller</a></h6>
          										</td>
          										<td>Appointment</td>
          										<td>$5,50,000</td>
          										<td>
          											<span className="badge badge-warning-transparent">Rated</span>
          										</td>
          										<td>20 Apr 2024</td>
          										<td>Martin</td>
          										<td>
          											65%
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-danger badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Lost
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_deals"><i className="ti ti-edit"></i></a>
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
          											<h6 className="text-sm font-medium"><a href="/deals-details">Gutkowski</a></h6>
          										</td>
          										<td>Qualify to Buy</td>
          										<td>$5,00,000</td>
          										<td>
          											<span className="badge badge-purple-transparent">Calls</span>
          										</td>
          										<td>06 Jul 2024</td>
          										<td>Newell</td>
          										<td>
          											90%
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-danger badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Lost
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_deals"><i className="ti ti-edit"></i></a>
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
          											<h6 className="text-sm font-medium"><a href="/deals-details">Walter</a></h6>
          										</td>
          										<td>Proposal Made</td>
          										<td>$4,50,000</td>
          										<td>
          											<span className="badge badge-danger-transparent">Rejected</span>
          										</td>
          										<td>02 Sep 2024</td>
          										<td>Janet</td>
          										<td>
          											55%
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Won
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_deals"><i className="ti ti-edit"></i></a>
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
          											<h6 className="text-sm font-medium"><a href="/deals-details">Hansen</a></h6>
          										</td>
          										<td>Presentation</td>
          										<td>$6,20,000</td>
          										<td>
          											<span className="badge badge-pink-transparent">Collab</span>
          										</td>
          										<td>15 Nov 2024</td>
          										<td>Craig</td>
          										<td>
          											95%
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-danger badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Lost
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_deals"><i className="ti ti-edit"></i></a>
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
          											<h6 className="text-sm font-medium"><a href="/deals-details">Leuschke</a></h6>
          										</td>
          										<td>Appointment</td>
          										<td>$7,40,000</td>
          										<td>
          											<span className="badge badge-purple-transparent">Calls</span>
          										</td>
          										<td>10 Dec 2024</td>
          										<td>Daniel</td>
          										<td>
          											50%
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Won
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_deals"><i className="ti ti-edit"></i></a>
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
