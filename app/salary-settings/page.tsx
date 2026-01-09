import { MainWrapper } from "@/components/layout/main-wrapper";

export default function SalarySettingsPage() {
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
          									<a href="/salary-settings" className="rounded py-2 px-3 inline-flex items-center active"><i className="me-2 ti ti-arrow-badge-right"></i>Salary Settings</a>
          									<a href="/approval-settings" className="rounded py-2 px-3 inline-flex items-center">Approval Settings</a>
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
          									<h4>Salary Settings</h4>
          								</div>
          								<form action="profile-settings.html">
          									<div className="mb-3 border-b">
          										<div className="row">
          											
          										</div>
          										<div className="row">
          											<div className="flex col-md-4">
          												<div className="flex-1 card">
                                                              <div className="pb-1 card-body">
                                                                  <div className="pb-2 mb-2 flex justify-between items-center border-b content-head">
                                                                      <h5>DA & HRA</h5>
                                                                      <div className="form-check form-switch">
                                                                          <input className="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckDefault" />
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-3">
                                                                      <label className="form-label">DA (%)</label>
                                                                      <input type="text" className="form-control" />
                                                                  </div>
                                                                  <div className="mb-3">
                                                                      <label className="form-label">HRA (%)</label>
                                                                      <input type="text" className="form-control" />
                                                                  </div>
                                                              </div>
                                                          </div>
          											</div>
                                                      <div className="flex col-md-4">
          												<div className="flex-1 card">
                                                              <div className="pb-1 card-body">
                                                                  <div className="pb-2 mb-2 flex justify-between items-center border-b content-head">
                                                                      <h5 >Provident Fund</h5>
                                                                      <div className="form-check form-switch">
                                                                          <input className="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckDefault2" />
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-3">
                                                                      <label className="form-label">Employee Share (%)</label>
                                                                      <input type="text" className="form-control" />
                                                                  </div>
                                                                  <div className="mb-3">
                                                                      <label className="form-label">Organization Share (%)</label>
                                                                      <input type="text" className="form-control" />
                                                                  </div>
                                                              </div>
                                                          </div>
          											</div>
                                                      <div className="flex col-md-4">
          												<div className="flex-1 card">
                                                              <div className="pb-1 card-body">
                                                                  <div className="pb-2 mb-2 flex justify-between items-center border-b content-head">
                                                                      <h5>ESI</h5>
                                                                      <div className="form-check form-switch">
                                                                          <input className="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckDefault3" />
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-3">
                                                                      <label className="form-label">Employee Share (%)</label>
                                                                      <input type="text" className="form-control" />
                                                                  </div>
                                                                  <div className="mb-3">
                                                                      <label className="form-label">Organization Share (%)</label>
                                                                      <input type="text" className="form-control" />
                                                                  </div>
                                                              </div>
                                                          </div>
          											</div>
          										</div>
          									</div>
          									<div className="mb-3 border-b">
          										
          										<div className="row">
                                                      <div className="col-md-12">
          												<div className="card">
                                                              <div className="pb-1 card-body">                                                        
                                                                  <div className="pb-2 mb-2 flex justify-between items-center border-b">
                                                                      <h5>TDS <span> Annual Salary</span></h5>
                                                                      <div className="form-check form-switch">
                                                                          <input className="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckDefault4" />
                                                                      </div>
                                                                  </div>
                                                                  <div className="row">
                                                                     <div className="col-md-12">
          															<div className="add-salary-info">
                                                                          <div className="row">
                                                                              <div className="col-md-4">
                                                                                  <div className="mb-3">
                                                                                      <label className="form-label">Salary From</label>
                                                                                      <input type="text" className="form-control" />
                                                                                  </div>
                                                                              </div>
                                                                                 <div className="col-md-4">
                                                                                  <div className="mb-3">
                                                                                      <label className="form-label">Salary To</label>
                                                                                      <input type="text" className="form-control" />
                                                                                  </div>
                                                                                  </div>
                                                                                  <div className="col-md-4">
                                                                                      <div className="flex items-center">
                                                                                          <div className="mb-3 flex-1">
                                                                                              <label className="form-label">Percentage</label>
                                                                                              <input type="text" className="form-control" />
                                                                                           </div>
                                                                                           <div className="pt-3 ms-3 flex items-center">
                                                                                              <a href="#" className="rounded text-primary avatar avatar-md bg-gray add-salary-btn"><i className="ti ti-plus"></i></a>
                                                                                           </div>
                                                                                      </div>
                                                                                  </div>
                                                                          	</div>
                                                                     		</div>   
          															</div>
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
