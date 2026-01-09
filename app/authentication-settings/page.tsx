import { MainWrapper } from "@/components/layout/main-wrapper";

export default function AuthenticationSettingsPage() {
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
          									<a href="/preferences" className="rounded py-2 px-3 inline-flex items-center">Preferences</a>
          									<a href="/appearance" className="rounded py-2 px-3 inline-flex items-center">Appearance</a>
          									<a href="/language" className="rounded py-2 px-3 inline-flex items-center">Language</a>
          									<a href="/authentication-settings" className="rounded py-2 px-3 inline-flex items-center active"><i className="me-2 ti ti-arrow-badge-right"></i>Authentication Settings</a>
          									<a href="/ai-settings" className="rounded py-2 px-3 inline-flex items-center">AI Settings</a>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-9">
          						<div className="card">
                                      <div className="card-body">
                                          <div className="mb-3 pb-3 border-b">
                                              <h4>Authentication Settings</h4>
                                          </div>
                                          <form action="authentication-settings.html">
                                              <div className="mb-3 border-b">
                                                  <div className="row">
                                                      <div className="col-md-8">
                                                          <div className="mb-3 row row-gap-2">
                                                              <div className="col-md-6">
                                                                  <h6 className="font-medium">Allow Registration</h6>
                                                              </div>
                                                              <div className="flex items-center col-md-6">
                                                                  <div className="me-2 form-check form-switch">
                                                                      <input className="form-check-input" type="checkbox" role="switch" />
                                                                  </div>  
                                                                  <div className="form-check form-check-md">
                                                                      <input className="form-check-input" type="checkbox" id="checkebox-md" />
                                                                      <label className="form-check-label" htmlFor="checkebox-md">
                                                                          Invite Only
                                                                      </label>
                                                                  </div>                                              
                                                              </div>
                                                          </div>
                                                          <div className="mb-3 row row-gap-2">
                                                              <div className="col-md-6">
                                                                  <h6 className="font-medium">Verification Required</h6>
                                                              </div>
                                                              <div className="col-md-6">
                                                                  <div className="form-check form-switch">
                                                                      <input className="form-check-input" type="checkbox" role="switch" />
                                                                  </div>
                                                              </div>
                                                          </div>
                                                          <div className="mb-3 row row-gap-2">
                                                              <div className="flex col-md-6">
                                                                  <div className="flex items-center">
                                                                      <h6 className="font-medium">Verification Expired</h6>
                                                                  </div>
                                                              </div>
                                                              <div className="col-md-6">
                                                                  <input type="text" className="form-control" />
                                                              </div>
                                                          </div>
                                                          <div className="mb-3 row row-gap-2">
                                                              <div className="col-md-6">
                                                                  <h6 className="font-medium">Referral System</h6>
                                                              </div>
                                                              <div className="col-md-6">
                                                                  <div className="form-check form-switch">
                                                                      <input className="form-check-input" type="checkbox" role="switch" />
                                                                  </div>
                                                              </div>
                                                          </div>
                                                          <div className="mb-3 row row-gap-2">
                                                              <div className="flex col-md-6">
                                                                  <div className="flex items-center">
                                                                      <h6 className="font-medium">Login Type</h6>
                                                                  </div>
                                                              </div>
                                                              <div className="flex items-center col-md-6">
                                                                  <div className="me-2 form-check">
                                                                      <input className="form-check-input" type="radio" name="Radio" id="Radio-sm" />
                                                                      <label className="form-check-label" htmlFor="Radio-sm">
                                                                          Mobile
                                                                      </label>
                                                                  </div>
                                                                  <div className="me-2 form-check">
                                                                      <input className="form-check-input" type="radio" name="Radio" id="Radio-smone" />
                                                                      <label className="form-check-label" htmlFor="Radio-smone">
                                                                          Email
                                                                      </label>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                          <div className="mb-3 row row-gap-2">
                                                              <div className="col-md-6">
                                                                  <h6 className="font-medium">Password</h6>
                                                              </div>
                                                              <div className="col-md-6">
                                                                  <div className="form-check form-switch">
                                                                      <input className="form-check-input" type="checkbox" role="switch" />
                                                                  </div>
                                                              </div>
                                                          </div>
                                                          <div className="mb-3 row row-gap-2">
                                                              <div className="col-md-6">
                                                                  <h6 className="font-medium">OTP System</h6>
                                                              </div>
                                                              <div className="col-md-6">
                                                                  <div className="form-check form-switch">
                                                                      <input className="form-check-input" type="checkbox" role="switch" />
                                                                  </div>
                                                              </div>
                                                          </div>
                                                          <div className="mb-3 row row-gap-2">
                                                              <div className="flex col-md-6">
                                                                  <div className="flex items-center">
                                                                      <h6 className="font-medium">OTP Type</h6>
                                                                  </div>
                                                              </div>
                                                              <div className="flex items-center col-md-6">
                                                                  <div className="me-2 form-check">
                                                                      <input className="form-check-input" type="radio" name="Radio1" id="Radio-smtwo" />
                                                                      <label className="form-check-label" htmlFor="Radio-smtwo">
                                                                          SMS OTP
                                                                      </label>
                                                                  </div>
                                                                  <div className="me-2 form-check">
                                                                      <input className="form-check-input" type="radio" name="Radio1" id="Radio-smthree" />
                                                                      <label className="form-check-label" htmlFor="Radio-smthree">
                                                                          Email OTP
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
