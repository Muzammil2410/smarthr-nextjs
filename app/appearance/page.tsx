import { MainWrapper } from "@/components/layout/main-wrapper";

export default function AppearancePage() {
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
          									<a href="/appearance" className="rounded py-2 px-3 inline-flex items-center active"><i className="me-2 ti ti-arrow-badge-right"></i>Appearance</a>
          									<a href="/language" className="rounded py-2 px-3 inline-flex items-center">Language</a>
          									<a href="/authentication-settings" className="rounded py-2 px-3 inline-flex items-center">Authentication Settings</a>
          									<a href="/ai-settings" className="rounded py-2 px-3 inline-flex items-center">AI Settings</a>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-9">
          						<div className="card">
                                      <div className="card-body">
                                          <div className="mb-3 pb-3 border-b">
                                              <h4>Appearance</h4>
                                          </div>
                                          <form action="appearance.html">
                                              <div className="mb-3 border-b">
                                                  <div className="items-center row">
                                                      <div className="col-xl-3 col-lg-12 col-md-3">
                                                          <div className="mb-4 setting-info">
                                                              <h6 className="text-sm font-medium">Select Theme</h6>
                                                          </div>
                                                      </div>
                                                      <div className="col-xl-9 col-lg-12 col-md-9">
                                                          <div className="flex items-center">
                                                              <div className="me-3">
                                                                  <div className="card shadow-none border-primary">
                                                                      <div className="card-body">
                                                                          <a href="#">
                                                                              <div className="border rounded mb-2 border-gray">
                                                                                  <img src="/assets/img/theme/light.svg" className="rounded img-fluid" alt="theme" />
                                                                              </div>
                                                                              <p className="text-center text-gray-900">Light</p>
                                                                          </a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                              <div className="me-3">
                                                                  <div className="card shadow-none">
                                                                      <div className="card-body">
                                                                          <a href="#">
                                                                              <div className="border rounded mb-2 border-gray">
                                                                                  <img src="/assets/img/theme/dark.svg" className="rounded img-fluid" alt="theme" />
                                                                              </div>
                                                                              <p className="text-center text-gray-900">Dark</p>
                                                                          </a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                              <div>
                                                                  <div className="card shadow-none">
                                                                      <div className="card-body">
                                                                          <a href="#">
                                                                              <div className="border rounded mb-2 border-gray">
                                                                                  <img src="/assets/img/theme/automatic.svg" className="rounded img-fluid" alt="theme" />
                                                                              </div>
                                                                              <p className="text-center text-gray-900">Automatic</p>
                                                                          </a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="items-center row">
                                                      <div className="col-xl-3 col-lg-12 col-md-3">
                                                          <div className="mb-4 setting-info">
                                                              <h6 className="text-sm font-medium">Accent Color</h6>
                                                          </div>
                                                      </div>
                                                      <div className="col-xl-4 col-lg-12 col-md-4">
                                                          <div className="mb-4 theme-colors">
                                                              <ul className="flex items-center">
                                                                  <li>
                                                                      <span className="themecolorset">
                                                                          <span className="bg-primary primecolor">
                                                                              <span className="text-white colorcheck"><i className="text-primary text-xs ti ti-check"></i></span>
                                                                          </span>
                                                                      </span>
                                                                  </li>
                                                                  <li>
                                                                      <span className="themecolorset">
                                                                          <span className="bg-secondary primecolor">
                                                                              <span className="text-white colorcheck"><i className="text-primary text-xs ti ti-check"></i></span>
                                                                          </span>
                                                                      </span>
                                                                  </li>
                                                                  <li>
                                                                      <span className="themecolorset">
                                                                          <span className="bg-blue-600 primecolor">
                                                                              <span className="text-white colorcheck"><i className="text-primary text-xs ti ti-check"></i></span>
                                                                          </span>
                                                                      </span>
                                                                  </li>
                                                                  <li>
                                                                      <span className="themecolorset">
                                                                          <span className="primecolor bg-purple">
                                                                              <span className="text-white colorcheck"><i className="text-primary text-xs ti ti-check"></i></span>
                                                                          </span>
                                                                      </span>
                                                                  </li>
                                                                  <li>
                                                                      <span className="themecolorset">
                                                                          <span className="primecolor bg-pink">
                                                                              <span className="text-white colorcheck"><i className="text-primary text-xs ti ti-check"></i></span>
                                                                          </span>
                                                                      </span>
                                                                  </li>
                                                                  <li>
                                                                      <span className="themecolorset">
                                                                          <span className="bg-yellow-600 primecolor">
                                                                              <span className="text-white colorcheck"><i className="text-primary text-xs ti ti-check"></i></span>
                                                                          </span>
                                                                      </span>
                                                                  </li>
                                                                  <li>
                                                                      <span className="themecolorset active">
                                                                          <span className="bg-red-600 primecolor">
                                                                              <span className="text-white colorcheck"><i className="text-primary text-xs ti ti-check"></i></span>
                                                                          </span>
                                                                      </span>
                                                                  </li>
                                                              </ul>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="mb-4 items-center row">
                                                      <div className="col-xl-3 col-lg-12 col-md-3">
                                                          <div className="">
                                                              <h6 className="text-sm font-medium">Sidebar Size</h6>
                                                          </div>
                                                      </div>
                                                      <div className="col-xl-3 col-lg-12 col-md-3">
                                                          <select className="select">
                                                              <option >Select</option>
                                                              <option>Small - 85px</option>
                                                              <option>Large - 250px</option>
                                                          </select>                                        
                                                      </div>
                                                  </div>
                                                  <div className="mb-3 items-center row">
                                                      <div className="col-xl-3 col-lg-12 col-md-3">
                                                          <div className="">
                                                              <h6 className="text-sm font-medium">Font Family</h6>
                                                          </div>
                                                      </div>
                                                      <div className="col-xl-3 col-lg-12 col-md-3">
                                                          <select className="select">
                                                              <option>Select</option>
                                                              <option>Nunito</option>
                                                              <option>Poppins</option>
                                                          </select>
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
