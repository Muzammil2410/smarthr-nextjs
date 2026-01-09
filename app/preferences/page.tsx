import { MainWrapper } from "@/components/layout/main-wrapper";

export default function PreferencesPage() {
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
          						<a className="nav-link active" href="/bussiness-settings"><i className="me-2 ti ti-world-cog"></i>Website Settings</a>
          					</li>
          					<li className="nav-item">
          						<a className="nav-link" href="/salary-settings"><i className="me-2 ti ti-device-ipad-horizontal-cog"></i>App Settings</a>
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
          									<a href="/business-settings" className="rounded py-2 px-3 inline-flex items-center">Business Settings</a>
          									<a href="/seo-settings" className="rounded py-2 px-3 inline-flex items-center">SEO Settings</a>
          									<a href="/localization-settings" className="rounded py-2 px-3 inline-flex items-center">Localization</a>
          									<a href="/prefixes" className="rounded py-2 px-3 inline-flex items-center">Prefixes</a>
          									<a href="/preferences" className="rounded py-2 px-3 inline-flex items-center active"><i className="me-2 ti ti-arrow-badge-right"></i>Preferences</a>
          									<a href="/appearance" className="rounded py-2 px-3 inline-flex items-center">Appearance</a>
          									<a href="/language" className="rounded py-2 px-3 inline-flex items-center">Language</a>
          									<a href="/authentication-settings" className="rounded py-2 px-3 inline-flex items-center">Authentication Settings</a>
          									<a href="/ai-settings" className="rounded py-2 px-3 inline-flex items-center">AI Settings</a>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-9">
          						<div className="card">
          							<div className="pb-1 card-body">
          								<div className="mb-3 pb-3 border-b">
          									<h4>Preferences</h4>
          								</div>
          								<div className="row">
                                              <div className="col-xxl-4 col-xl-4 col-sm-6">
                                                  <div className="border rounded bg-white p-3 mb-3 hidden md:flex justify-between items-center">
                                                      <h5 className="text-sm font-medium">Employees</h5>
                                                       <div className="status-toggle modal-status">
                                                          <input type="checkbox" id="user1" className="check" checked />
                                                          <label htmlFor="user1" className="checktoggle"> </label>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="col-xxl-4 col-xl-4 col-sm-6">
                                                  <div className="border rounded bg-white p-3 mb-3 hidden md:flex justify-between items-center">
                                                      <h5 className="text-sm font-medium">Clients</h5>
                                                       <div className="status-toggle modal-status">
                                                          <input type="checkbox" id="user2" className="check" checked />
                                                          <label htmlFor="user2" className="checktoggle"> </label>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="col-xxl-4 col-xl-4 col-sm-6">
                                                  <div className="border rounded bg-white p-3 mb-3 hidden md:flex justify-between items-center">
                                                      <h5 className="text-sm font-medium">Projects</h5>
                                                       <div className="status-toggle modal-status">
                                                          <input type="checkbox" id="user3" className="check" checked />
                                                          <label htmlFor="user3" className="checktoggle"> </label>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="col-xxl-4 col-xl-4 col-sm-6">
                                                  <div className="border rounded bg-white p-3 mb-3 hidden md:flex justify-between items-center">
                                                      <h5 className="text-sm font-medium">Contacts</h5>
                                                       <div className="status-toggle modal-status">
                                                          <input type="checkbox" id="user4" className="check" checked />
                                                          <label htmlFor="user4" className="checktoggle"> </label>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="col-xxl-4 col-xl-4 col-sm-6">
                                                  <div className="border rounded bg-white p-3 mb-3 hidden md:flex justify-between items-center">
                                                      <h5 className="text-sm font-medium">Companies</h5>
                                                       <div className="status-toggle modal-status">
                                                          <input type="checkbox" id="user5" className="check" checked />
                                                          <label htmlFor="user5" className="checktoggle"> </label>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="col-xxl-4 col-xl-4 col-sm-6">
                                                  <div className="border rounded bg-white p-3 mb-3 hidden md:flex justify-between items-center">
                                                      <h5 className="text-sm font-medium">Deals</h5>
                                                       <div className="status-toggle modal-status">
                                                          <input type="checkbox" id="user6" className="check" checked />
                                                          <label htmlFor="user6" className="checktoggle"> </label>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="col-xxl-4 col-xl-4 col-sm-6">
                                                  <div className="border rounded bg-white p-3 mb-3 hidden md:flex justify-between items-center">
                                                      <h5 className="text-sm font-medium">Leads</h5>
                                                       <div className="status-toggle modal-status">
                                                          <input type="checkbox" id="user12" className="check" checked />
                                                          <label htmlFor="user12" className="checktoggle"> </label>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="col-xxl-4 col-xl-4 col-sm-6">
                                                  <div className="border rounded bg-white p-3 mb-3 hidden md:flex justify-between items-center">
                                                      <h5 className="text-sm font-medium">Pipeline</h5>
                                                       <div className="status-toggle modal-status">
                                                          <input type="checkbox" id="user7" className="check" checked />
                                                          <label htmlFor="user7" className="checktoggle"> </label>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="col-xxl-4 col-xl-4 col-sm-6">
                                                  <div className="border rounded bg-white p-3 mb-3 hidden md:flex justify-between items-center">
                                                      <h5 className="text-sm font-medium">Activities</h5>
                                                       <div className="status-toggle modal-status">
                                                          <input type="checkbox" id="user8" className="check" checked />
                                                          <label htmlFor="user8" className="checktoggle"> </label>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="col-xxl-4 col-xl-4 col-sm-6">
                                                  <div className="border rounded bg-white p-3 mb-3 hidden md:flex justify-between items-center">
                                                      <h5 className="text-sm font-medium">Sales</h5>
                                                       <div className="status-toggle modal-status">
                                                          <input type="checkbox" id="user9" className="check" checked />
                                                          <label htmlFor="user9" className="checktoggle"> </label>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="col-xxl-4 col-xl-4 col-sm-6">
                                                  <div className="border rounded bg-white p-3 mb-3 hidden md:flex justify-between items-center">
                                                      <h5 className="text-sm font-medium">Accounting</h5>
                                                       <div className="status-toggle modal-status">
                                                          <input type="checkbox" id="user10" className="check" checked />
                                                          <label htmlFor="user10" className="checktoggle"> </label>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="col-xxl-4 col-xl-4 col-sm-6">
                                                  <div className="border rounded bg-white p-3 mb-3 hidden md:flex justify-between items-center">
                                                      <h5 className="text-sm font-medium">Reports</h5>
                                                       <div className="status-toggle modal-status">
                                                          <input type="checkbox" id="user11" className="check" checked />
                                                          <label htmlFor="user11" className="checktoggle"> </label>
                                                      </div>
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
