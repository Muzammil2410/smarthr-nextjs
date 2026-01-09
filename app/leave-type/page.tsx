import { MainWrapper } from "@/components/layout/main-wrapper";

export default function LeaveTypePage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Settings</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Administration
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Settings</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="ms-2 head-icons">
          						<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          							<i className="ti ti-chevrons-up"></i>
          						</a>
          					</div>
          				</div>
          				
          
          				<ul className="mb-3 border-b nav nav-tabs nav-tabs-solid bg-transparent">
          					<li className="nav-item">
          						<a className="nav-link" href="/profile-settings"><i className="me-2 ti ti-settings"></i>General Settings</a>
          					</li>
          					<li className="nav-item">
          						<a className="nav-link" href="/bussiness-settings"><i className="me-2 ti ti-world-cog"></i>Website Settings</a>
          					</li>
          					<li className="nav-item">
          						<a className="nav-link active" href="/salary-settings"><i className="me-2 ti ti-device-ipad-horizontal-cog"></i>App Settings</a>
          					</li>
          					<li className="nav-item">
          						<a className="nav-link" href="/email-settings"><i className="me-2 ti ti-server-cog"></i>System Settings</a>
          					</li>
          					<li className="nav-item">
          						<a className="nav-link" href="/payment-gateways"><i className="me-2 ti ti-settings-dollar"></i>Financial Settings</a>
          					</li>
          					<li className="nav-item">
          						<a className="nav-link" href="/custom-css"><i className="me-2 ti ti-settings-2"></i>Other Settings</a>
          					</li>
          				</ul>
          				<div className="row">
          					<div className="col-xl-3 theiaStickySidebar">
          						<div className="card">
          							<div className="card-body">
          								<div className="flex flex-col list-group settings-list">
          									<a href="/salary-settings" className="rounded py-2 px-3 inline-flex items-center">Salary Settings</a>
          									<a href="/approval-settings" className="rounded py-2 px-3 inline-flex items-center">Approval Settings</a>
          									<a href="/invoice-settings" className="rounded py-2 px-3 inline-flex items-center">Invoice Settings</a>
          									<a href="/leave-type" className="rounded py-2 px-3 inline-flex items-center active"><i className="me-2 ti ti-arrow-badge-right"></i>Leave Type</a>
                                              <a href="/custom-fields" className="rounded py-2 px-3 inline-flex items-center">Custom Fields</a>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-9">
          						<div className="card">
          							<div className="card-body">
          								<div className="pb-3 mb-3 border-b flex items-center justify-between">
          									<h4>Leave Type</h4>
          									<div>
          										<a href="#" data-bs-toggle="modal" data-bs-target="#add_leaves" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Leave Type</a>
          									</div>
          								</div>
                                          <div className="p-0 card-body">
          									<div className="mb-0 card">
          										<div className="flex items-center justify-between card-header">
          											<h6>Leave Type List</h6>
          										</div>
          										<div className="table-responsive">
          											<table className="table">
          												<thead className="thead-light">
          													<tr>
          														<th className="no-sort">
          															<div className="form-check form-check-md">
          																<input className="form-check-input" type="checkbox" id="select-all" />
          															</div>
          														</th>
          														<th>Leave Type</th>
          														<th>Leave Days</th>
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
          														<td className="text-gray-900">Annual Leave</td>
          														<td>12</td>
          													  
          														<td><span className="badge badge-success"><i className="ti ti-point-filled"></i>Active</span></td>
          														<td>
          															<div className="inline-flex action-icon">
          															<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leaves" ><i className="ti ti-edit"></i></a>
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
          														<td className="text-gray-900">Medical Leave</td>
          														<td>12</td>
          													  
          														<td><span className="badge badge-success"><i className="ti ti-point-filled"></i>Active</span></td>
          														<td>
          															<div className="inline-flex action-icon">
          															<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leaves" ><i className="ti ti-edit"></i></a>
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
          														<td className="text-gray-900">Casual Leave</td>
          														<td>12</td>
          													  
          														<td><span className="badge badge-success"><i className="ti ti-point-filled"></i>Active</span></td>
          														<td>
          															<div className="inline-flex action-icon">
          															<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leaves" ><i className="ti ti-edit"></i></a>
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
          														<td className="text-gray-900">Other Leave</td>
          														<td>12</td>
          													  
          														<td><span className="badge badge-success"><i className="ti ti-point-filled"></i>Active</span></td>
          														<td>
          															<div className="inline-flex action-icon">
          															<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_leaves" ><i className="ti ti-edit"></i></a>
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
