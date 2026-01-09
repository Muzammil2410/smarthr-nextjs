import { MainWrapper } from "@/components/layout/main-wrapper";

export default function PackagesPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Packages</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Superadmin
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Packages List</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="me-2 mb-2">
          							<div className="border bg-white rounded p-1 me-2 flex items-center icon-list">
          								<a href="/packages" className="text-white me-1 bg-primary btn btn-icon btn-sm active"><i className="ti ti-list-tree"></i></a>
          								<a href="/packages-grid" className="btn btn-icon btn-sm"><i className="ti ti-layout-grid"></i></a>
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
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_plans" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add New Plan</a>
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
          									<div>
          										<p className="mb-1 text-xs font-medium truncate">Total Plans</p>
          										<h4>08</h4>
          									</div>
          								</div>
          								<div>                                    
          									<span className="flex-shrink-0 bg-primary avatar avatar-lg">
          										<i className="text-base ti ti-box"></i>
          									</span>
                                          </div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="flex col-lg-3 col-md-6">
          						<div className="flex-1 card">
          							<div className="flex items-center justify-between card-body">
          								<div className="overflow-hidden flex items-center">									
          									<div>
          										<p className="mb-1 text-xs font-medium truncate">Active Plans</p>
          										<h4>08</h4>
          									</div>
          								</div>
          								<div>
                                              <span className="flex-shrink-0 bg-green-600 avatar avatar-lg">
          										<i className="text-base ti ti-activity-heartbeat"></i>
          									</span>
                                          </div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="flex col-lg-3 col-md-6">
          						<div className="flex-1 card">
          							<div className="flex items-center justify-between card-body">
          								<div className="overflow-hidden flex items-center">
          									<div>
          										<p className="mb-1 text-xs font-medium truncate">Inactive Plans</p>
          										<h4>0</h4>
          									</div>
          								</div>
          								<div>                                    
          									<span className="flex-shrink-0 bg-red-600 avatar avatar-lg">
          										<i className="text-base ti ti-player-pause"></i>
          									</span>
                                          </div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="flex col-lg-3 col-md-6">
          						<div className="flex-1 card">
          							<div className="flex items-center justify-between card-body">
          								<div className="overflow-hidden flex items-center">									
          									<div>
          										<p className="mb-1 text-xs font-medium truncate">No of Plan Types</p>
          										<h4>02</h4>
          									</div>
          								</div>
          								<div>
                                              <span className="flex-shrink-0 avatar avatar-lg bg-skyblue">
          										<i className="text-base ti ti-mask"></i>
          									</span>
                                          </div>
          							</div>
          						</div>
          					</div>
          					
          
          				</div>
          
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5>Plan List</h5>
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
          										<th>Plan Name</th>
          										<th>Plan Type</th>
          										<th>Total Subscribers</th>
          										<th>Price</th>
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
          											<h6 className="font-medium"><a href="#">Basic</a></h6>
          										</td>
          										<td>Monthly</td>
          										<td>56</td>
          										<td>$50</td>
          										<td>14 Jan 2024</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-sm">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_plans"><i className="ti ti-edit"></i></a>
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
          											<h6 className="font-medium"><a href="#">Advanced</a></h6>
          										</td>
          										<td>Monthly</td>
          										<td>99</td>
          										<td>$200</td>
          										<td>21 Jan 2024</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-sm">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_plans"><i className="ti ti-edit"></i></a>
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
          											<h6 className="font-medium"><a href="#">Premium</a></h6>
          										</td>
          										<td>Monthly</td>
          										<td>58</td>
          										<td>$300</td>
          										<td>10 Feb 2024</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-sm">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_plans"><i className="ti ti-edit"></i></a>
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
          											<h6 className="font-medium"><a href="#">Enterprise</a></h6>
          										</td>
          										<td>Monthly</td>
          										<td>67</td>
          										<td>$400</td>
          										<td>18 Feb 2024</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-sm">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_plans"><i className="ti ti-edit"></i></a>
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
          											<h6 className="font-medium"><a href="#">Basic</a></h6>
          										</td>
          										<td>Yearly</td>
          										<td>78</td>
          										<td>$600</td>
          										<td>15 Mar 2024</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-sm">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_plans"><i className="ti ti-edit"></i></a>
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
          											<h6 className="font-medium"><a href="#">Advanced</a></h6>
          										</td>
          										<td>Yearly</td>
          										<td>99</td>
          										<td>$2400</td>
          										<td>26 Mar 2024</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-sm">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_plans"><i className="ti ti-edit"></i></a>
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
          											<h6 className="font-medium"><a href="#">Premium</a></h6>
          										</td>
          										<td>Yearly</td>
          										<td>48</td>
          										<td>$3600</td>
          										<td>05 Apr 2024</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-sm">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_plans"><i className="ti ti-edit"></i></a>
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
          											<h6 className="font-medium"><a href="#">Enterprise</a></h6>
          										</td>
          										<td>Yearly</td>
          										<td>17</td>
          										<td>$4800</td>
          										<td>16 Apr 2024</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-sm">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_plans"><i className="ti ti-edit"></i></a>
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
