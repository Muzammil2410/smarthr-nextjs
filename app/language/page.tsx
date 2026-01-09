import { MainWrapper } from "@/components/layout/main-wrapper";

export default function LanguagePage() {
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
          									<a href="/language" className="rounded py-2 px-3 inline-flex items-center active"><i className="me-2 ti ti-arrow-badge-right"></i>Language</a>
          									<a href="/authentication-settings" className="rounded py-2 px-3 inline-flex items-center">Authentication Settings</a>
          									<a href="/ai-settings" className="rounded py-2 px-3 inline-flex items-center">AI Settings</a>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-9">
          						<div className="card">
                                      <div className="px-0 mx-3 card-header">
                                          <div className="items-center row g-3">
                                              <div className="col-md-6 col-sm-4">
                                                  <h4>Language</h4>
                                              </div>
                                              <div className="col-md-6 col-sm-8">
                                                  <div className="flex-wrap flex items-center justify-content-sm-end row-gap-2">
                                                      <div className="me-3">
                                                          <select className="select">
                                                              <option>Select Language</option>
                                                              <option>English</option>
                                                              <option>Spanish</option>
                                                          </select>
                                                      </div>
                                                      <a href="#" className="btn btn-primary">Add Language</a>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="pb-0 card-body">
                                          <div className="mb-3 card">
                                              <div className="card-header">
                                                  <div className="items-center row g-3">
                                                      <div className="col-sm-8">
                                                          <h6>Language List</h6>
                                                      </div>
                                                      <div className="col-sm-4">
                                                          <div className="relative search-input">
                                                              <input type="text" className="form-control" placeholder="Search" />
                                                              <div className="search-addon">
                                                                  <span><i className="ti ti-search"></i></span>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="p-0 card-body">
                                                  <div className="table-responsive">
                                                      <table className="table">
                                                          <thead className="thead-light">
                                                              <tr>
                                                                  <th className="no-sort">
                                                                      <div className="form-check form-check-md">
                                                                          <input className="form-check-input" type="checkbox" id="select-all" />
                                                                      </div>
                                                                  </th>
                                                                  <th>Language</th>
                                                                  <th>Code</th>
                                                                  <th>RTL</th>
                                                                  <th>Default </th>
                                                                  <th>Total</th>
                                                                  <th>Done</th>
                                                                  <th>Progress</th>
                                                                  <th>Status</th>
                                                                  <th>Action</th>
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
                                                                      <h6 className="font-medium flex items-center">
                                                                          <img src="/assets/img/flags/us.png" className="me-2 avatar avatar-sm avatar-rounded" alt="Img" />
                                                                          English
                                                                      </h6>
                                                                  </td>
                                                                  <td>en</td>
                                                                  <td>
                                                                      <div className="form-check form-switch">
                                                                          <input className="form-check-input" type="checkbox" role="switch" />
                                                                      </div>
                                                                  </td>
                                                                  <td>
                                                                      <div className="form-check form-switch">
                                                                          <input className="form-check-input" type="checkbox" role="switch" checked />
                                                                      </div>
                                                                  </td>
                                                                  <td>1620</td>
                                                                  <td>1296</td>
                                                                  <td>
                                                                      <div className="flex items-center">
                                                                          <div className="circle-progress" data-value="80">
                                                                              <span className="progress-left">
                                                                                  <span className="progress-bar border-warning"></span>
                                                                              </span>
                                                                              <span className="progress-right">
                                                                                  <span className="progress-bar border-warning"></span>
                                                                              </span>
                                                                              
                                                                          </div>
                                                                          <div className="ms-2 progress-value">80%</div>
                                                                      </div>
                                                                  </td>
                                                                  <td>
                                                                      <div className="form-check form-switch">
                                                                          <input className="form-check-input" type="checkbox" role="switch" />
                                                                      </div>
                                                                  </td>
                                                                  <td>
                                                                      <div className="flex items-center">
                                                                          <a href="#" className="border me-2 btn btn-sm btn-icon btn-light">
                                                                              <i className="ti ti-download"></i>
                                                                          </a>
                                                                          <a href="/language-web" className="border me-2 btn btn-sm">Web</a>
                                                                          <a href="/language-web" className="border me-2 btn btn-sm">App</a>
                                                                          <a href="/language-web" className="border me-2 btn btn-sm">Admin</a>
                                                                          <a href="#" className="border btn btn-sm btn-icon btn-light">
                                                                              <i className="ti ti-trash"></i>
                                                                          </a>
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
                                                                      <h6 className="font-medium flex items-center">
                                                                          <img src="/assets/img/flags/ae.png" className="me-2 avatar avatar-sm avatar-rounded" alt="Img" />
                                                                          Arabic
                                                                      </h6>
                                                                  </td>
                                                                  <td>ar</td>
                                                                  <td>
                                                                      <div className="form-check form-switch">
                                                                          <input className="form-check-input" type="checkbox" role="switch" />
                                                                      </div>
                                                                  </td>
                                                                  <td>
                                                                      <div className="form-check form-switch">
                                                                          <input className="form-check-input" type="checkbox" role="switch" />
                                                                      </div>
                                                                  </td>
                                                                  <td>1620</td>
                                                                  <td>810</td>
                                                                  <td>
                                                                      <div className="flex items-center">
                                                                          <div className="circle-progress" data-value="50">
                                                                              <span className="progress-left">
                                                                                  <span className="progress-bar border-purple"></span>
                                                                              </span>
                                                                              <span className="progress-right">
                                                                                  <span className="progress-bar border-purple"></span>
                                                                              </span>
                                                                              
                                                                          </div>
                                                                          <div className="ms-2 progress-value">50%</div>
                                                                      </div>
                                                                  </td>
                                                                  <td>
                                                                      <div className="form-check form-switch">
                                                                          <input className="form-check-input" type="checkbox" role="switch" />
                                                                      </div>
                                                                  </td>
                                                                  <td>
                                                                      <div className="flex items-center">
                                                                          <a href="#" className="border me-2 btn btn-sm btn-icon btn-light">
                                                                              <i className="ti ti-download"></i>
                                                                          </a>
                                                                          <a href="/language-web" className="border me-2 btn btn-sm">Web</a>
                                                                          <a href="/language-web" className="border me-2 btn btn-sm">App</a>
                                                                          <a href="/language-web" className="border me-2 btn btn-sm">Admin</a>
                                                                          <a href="#" className="border btn btn-sm btn-icon btn-light">
                                                                              <i className="ti ti-trash"></i>
                                                                          </a>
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
                                                                      <h6 className="font-medium flex items-center">
                                                                          <img src="/assets/img/flags/de.png" className="me-2 avatar avatar-sm avatar-rounded" alt="Img" />
                                                                          German
                                                                      </h6>
                                                                  </td>
                                                                  <td>de</td>
                                                                  <td>
                                                                      <div className="form-check form-switch">
                                                                          <input className="form-check-input" type="checkbox" role="switch" />
                                                                      </div>
                                                                  </td>
                                                                  <td>
                                                                      <div className="form-check form-switch">
                                                                          <input className="form-check-input" type="checkbox" role="switch" />
                                                                      </div>
                                                                  </td>
                                                                  <td>1620</td>
                                                                  <td>972</td>
                                                                  <td>
                                                                      <div className="flex items-center">
                                                                          <div className="circle-progress" data-value="70">
                                                                              <span className="progress-left">
                                                                                  <span className="progress-bar border-skyblue"></span>
                                                                              </span>
                                                                              <span className="progress-right">
                                                                                  <span className="progress-bar border-skyblue"></span>
                                                                              </span>
                                                                              
                                                                          </div>
                                                                          <div className="ms-2 progress-value">70%</div>
                                                                      </div>
                                                                  </td>
                                                                  <td>
                                                                      <div className="form-check form-switch">
                                                                          <input className="form-check-input" type="checkbox" role="switch" />
                                                                      </div>
                                                                  </td>
                                                                  <td>
                                                                      <div className="flex items-center">
                                                                          <a href="#" className="border me-2 btn btn-sm btn-icon btn-light">
                                                                              <i className="ti ti-download"></i>
                                                                          </a>
                                                                          <a href="/language-web" className="border me-2 btn btn-sm">Web</a>
                                                                          <a href="/language-web" className="border me-2 btn btn-sm">App</a>
                                                                          <a href="/language-web" className="border me-2 btn btn-sm">Admin</a>
                                                                          <a href="#" className="border btn btn-sm btn-icon btn-light">
                                                                              <i className="ti ti-trash"></i>
                                                                          </a>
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
                                                                      <h6 className="font-medium flex items-center">
                                                                          <img src="/assets/img/flags/fr.png" className="me-2 avatar avatar-sm avatar-rounded" alt="Img" />
                                                                          French
                                                                      </h6>
                                                                  </td>
                                                                  <td>fr</td>
                                                                  <td>
                                                                      <div className="form-check form-switch">
                                                                          <input className="form-check-input" type="checkbox" role="switch" />
                                                                      </div>
                                                                  </td>
                                                                  <td>
                                                                      <div className="form-check form-switch">
                                                                          <input className="form-check-input" type="checkbox" role="switch" />
                                                                      </div>
                                                                  </td>
                                                                  <td>1620</td>
                                                                  <td>324</td>
                                                                  <td>
                                                                      <div className="flex items-center">
                                                                          <div className="circle-progress" data-value="20">
                                                                              <span className="progress-left">
                                                                                  <span className="progress-bar border-danger"></span>
                                                                              </span>
                                                                              <span className="progress-right">
                                                                                  <span className="progress-bar border-danger"></span>
                                                                              </span>
                                                                              
                                                                          </div>
                                                                          <div className="ms-2 progress-value">20%</div>
                                                                      </div>
                                                                  </td>
                                                                  <td>
                                                                      <div className="form-check form-switch">
                                                                          <input className="form-check-input" type="checkbox" role="switch" />
                                                                      </div>
                                                                  </td>
                                                                  <td>
                                                                      <div className="flex items-center">
                                                                          <a href="#" className="border me-2 btn btn-sm btn-icon btn-light">
                                                                              <i className="ti ti-download"></i>
                                                                          </a>
                                                                          <a href="/language-web" className="border me-2 btn btn-sm">Web</a>
                                                                          <a href="/language-web" className="border me-2 btn btn-sm">App</a>
                                                                          <a href="/language-web" className="border me-2 btn btn-sm">Admin</a>
                                                                          <a href="#" className="border btn btn-sm btn-icon btn-light">
                                                                              <i className="ti ti-trash"></i>
                                                                          </a>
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
