import { MainWrapper } from "@/components/layout/main-wrapper";

export default function ApprovalSettingsPage() {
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
          									<a href="/approval-settings" className="rounded py-2 px-3 inline-flex items-center active"><i className="me-2 ti ti-arrow-badge-right"></i>Approval Settings</a>
          									<a href="/invoice-settings" className="rounded py-2 px-3 inline-flex items-center">Invoice Settings</a>
          									<a href="/leave-type" className="rounded py-2 px-3 inline-flex items-center">Leave Type</a>
                                              <a href="/custom-fields" className="rounded py-2 px-3 inline-flex items-center">Custom Fields</a>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-9">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 pb-3 border-b">
          									<h4>Approval Settings</h4>
          								</div>
          								<form action="approval-settings.html">
          									<div className="mb-3 border-b">
          										<div className="row">
          											<div className="flex col-md-12">
          												<div className="flex-1">
          													<h6 className="mb-3">Expense Approval</h6>
          													<div className="flex-wrap pb-2 mb-2 flex items-start justify row-gap-3">
          														<h5>Default Expense Approval</h5>
          													   
          															<div className="ms-3 form-check">
          																<input className="form-check-input" type="radio" name="exampleRadios" id="exampleRadios1" value="option1" checked />
          																<label className="form-check-label" htmlFor="exampleRadios1">
          																	Sequence Approval (Chain)
          																</label>
          															  </div>
          															  <div className="ms-3 form-check">
          																<input className="form-check-input" type="radio" name="exampleRadios" id="exampleRadios2" value="option1" />
          																<label className="form-check-label" htmlFor="exampleRadios2">
          																	Simultaneous Approval
          																</label>
          															  </div>
          													</div>
          													<div className="col-md-6">
          														<div className="flex-wrap mb-3 flex items-center roe-gap-3">
          															<div className="me-3">
          																<label className="mb-0 form-label">Expense Approvers</label>
          															</div>
          															<div className="flex-1">
          																<select className="select">
          																	<option>Select</option>
          																	<option>CEO</option>
          																	<option>Manager</option>
          																	<option>Team Lead</option>
          																</select>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          										
          									</div>
          									<div className="mb-3 border-b">
          										<div className="row">
          											<div className="flex col-md-12">
          												<div className="flex-1">
          													<h6 className="mb-3">Leave Approval</h6>
          													<div className="flex-wrap pb-2 mb-2 flex items-start justify row-gap-3">
          														<h5>Default Expense Approval</h5>													   
          														<div className="ms-3 form-check">
          															<input className="form-check-input" type="radio" name="exampleRadioss" id="sequence" value="option1" checked />
          															<label className="form-check-label" htmlFor="sequence">
          																Sequence Approval (Chain)
          															</label>
          														  </div>
          														  <div className="ms-3 form-check">
          															<input className="form-check-input" type="radio" name="exampleRadioss" id="sequence1" value="option1" />
          															<label className="form-check-label" htmlFor="sequence1">
          																Simultaneous Approval
          															</label>	
          														</div>
          													</div>
          													<div className="col-md-6">
          														<div className="flex-wrap mb-3 flex items-center roe-gap-3">
          															<div className="me-3">
          																<label className="mb-0 form-label">Leave Approvers</label>
          															</div>
          															<div className="flex-1">
          																<select className="select">
          																	<option>Select</option>
          																	<option>CEO</option>
          																	<option>Manager</option>
          																	<option>Team Lead</option>
          																</select>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>										
          									</div>
          									<div className="mb-3 border-b">
          										<div className="row">
          											<div className="flex col-md-12">
          												<div className="flex-1">
          													<h6 className="mb-3">Offer Approval</h6>
          													<div className="flex-wrap pb-2 mb-2 flex items-start justify row-gap-3">
          														<h5>Default Expense Approval</h5>
          														<div className="ms-3 form-check">
          															<input className="form-check-input" type="radio" name="exampleRadioss" id="sequence3" value="option1" checked />
          															<label className="form-check-label" htmlFor="sequence3">
          																Sequence Approval (Chain)
          															</label>
          														  </div>
          														  <div className="ms-3 form-check">
          															<input className="form-check-input" type="radio" name="exampleRadioss" id="sequence4" value="option1" />
          															<label className="form-check-label" htmlFor="sequence4">
          																Simultaneous Approval
          															</label>
          														</div>
          													</div>													
          												</div>
          											</div>
          										</div>										
          									</div>
          									<div className="flex items-center justify-end">
          										<button type="button" className="border me-3 btn btn-outline-light">Cancel</button>
          										<button type="submit" className="btn btn-primary">Save</button>
          									</div>
          								</form>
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
