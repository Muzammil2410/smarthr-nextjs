import { MainWrapper } from "@/components/layout/main-wrapper";

export default function LocalizationSettingsPage() {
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
          									<a href="/bussiness-settings" className="rounded py-2 px-3 inline-flex items-center">Business Settings</a>
          									<a href="/seo-settings" className="rounded py-2 px-3 inline-flex items-center">SEO Settings</a>
          									<a href="/localization-settings" className="rounded py-2 px-3 inline-flex items-center active"><i className="me-2 ti ti-arrow-badge-right"></i>Localization</a>
          									<a href="/prefixes" className="rounded py-2 px-3 inline-flex items-center">Prefixes</a>
          									<a href="/preferences" className="rounded py-2 px-3 inline-flex items-center">Preferences</a>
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
          							<div className="card-body">
          								<div className="mb-3 pb-3 border-b">
          									<h4>Localization</h4>
          								</div>
          								<form action="localization-settings.html">
          									<div className="mb-3 border-b">
          										<div className="row">
          											<div className="col-md-6">
          												<div className="mb-3 items-center row">
          													<div className="col-md-5">
          														<label className="form-label mb-md-0">Language</label>
          													</div>
          													<div className="col-md-7">
          														<select className="select">
                                                                      <option>Select</option>
                                                                      <option>English</option>
                                                                      <option>French</option>
                                                                      <option>Spanish</option>
                                                                  </select>
                                                                  <p className="mt-2 me-2 text-sm font-normal form-check form-check-md form-switch">
                                                                      <input className="me-2 form-check-input" type="checkbox" role="switch" />Language Switcher</p>
          													</div>													
          												</div>
          											</div>
          											<div className="col-md-6">
          												<div className="mb-3 items-center row">
          													<div className="col-md-5">
          														<label className="form-label mb-md-0">Timezone</label>
          													</div>
          													<div className="col-md-7">
          														<select className="select">
                                                                      <option>Select</option>
                                                                      <option>(UTC +5:30)</option>
                                                                      <option>(UTC+11:00) INR</option>
                                                                  </select>
          													</div>													
          												</div>
          											</div>
          											<div className="col-md-6">
          												<div className="mb-3 items-center row">
          													<div className="col-md-5">
          														<label className="form-label mb-md-0">Date Format</label>
          													</div>
          													<div className="col-md-7">
          														<select className="select">
                                                                      <option>Select</option>
                                                                      <option>YYYY-MM-DD</option>
                                                                      <option>MM/DD/YYYY</option>
          															<option>DD/MM/YYYY</option>
          															<option>YYYY/MM/DD</option>
                                                                  </select>
          													</div>													
          												</div>
          											</div>
          											<div className="col-md-6">
          												<div className="mb-3 items-center row">
          													<div className="col-md-5">
          														<label className="form-label mb-md-0">Time Format</label>
          													</div>
          													<div className="col-md-7">
          														<select className="select">
                                                                      <option>Select</option>
                                                                      <option>12 Hours</option>
                                                                      <option>24 Hours</option>
                                                                  </select>
          													</div>													
          												</div>
          											</div>
          											<div className="col-md-6">
          												<div className="mb-3 items-center row">
          													<div className="col-md-5">
          														<label className="form-label mb-md-0">Financial Year</label>
          													</div>
          													<div className="col-md-7">
          														<select className="select">
                                                                      <option>Select</option>
                                                                      <option>2024</option>
                                                                      <option>2023</option>
                                                                  </select>
          													</div>													
          												</div>
          											</div>
          											<div className="col-md-6">
          												<div className="mb-3 items-center row">
          													<div className="col-md-5">
          														<label className="form-label mb-md-0">Starting Month</label>
          													</div>
          													<div className="col-md-7">
          														<select className="select">
                                                                      <option>Select</option>
                                                                      <option>January</option>
                                                                      <option>February</option>
                                                                      <option>March</option>
          															<option>April</option>
          															<option>June</option>
          															<option>July</option>
          															<option>August</option>
          															<option>September</option>
          															<option>October</option>
          															<option>November</option>
          															<option>December</option>
                                                                  </select>
          													</div>													
          												</div>
          											</div>
          										</div>
          									</div>
                                              <div className="mb-3 border-b">
          										<h6 className="mb-3">Currency Information</h6>
          										<div className="row">
          											<div className="col-md-6">
          												<div className="mb-3 items-center row">
          													<div className="col-md-5">
          														<label className="form-label mb-md-0">Currency</label>
          													</div>
          													<div className="col-md-7">
          														<select className="select">
                                                                      <option>Select</option>
                                                                      <option>USD</option>
                                                                      <option>EURO</option>
                                                                  </select>
          													</div>													
          												</div>
          											</div>
          											<div className="col-md-6">
          												<div className="mb-3 items-center row">
          													<div className="col-md-5">
          														<label className="form-label mb-md-0">Currency Symbol</label>
          													</div>
          													<div className="col-md-7">
          														<select className="select">
                                                                      <option>Select</option>
                                                                      <option>$</option>
                                                                      <option>€</option>
                                                                  </select>
          													</div>													
          												</div>
          											</div>
          											<div className="col-md-6">
          												<div className="mb-3 items-center row">
          													<div className="col-md-5">
          														<label className="form-label mb-md-0">Currency Position</label>
          													</div>
          													<div className="col-md-7">
          														<select className="select">
                                                                      <option>Select</option>
                                                                      <option>100$</option>
                                                                      <option>$100</option>
                                                                  </select>
          													</div>													
          												</div>
          											</div>
          											<div className="col-md-6">
          												<div className="mb-3 items-center row">
          													<div className="col-md-5">
          														<label className="form-label mb-md-0">Decimal Seperator</label>
          													</div>
          													<div className="col-md-7">
          														<select className="select">
                                                                      <option>Select</option>
                                                                      <option>.</option>
                                                                      <option>,</option>
                                                                  </select>
          													</div>													
          												</div>
          											</div>
          											<div className="col-md-6">
          												<div className="mb-3 items-center row">
          													<div className="col-md-5">
          														<label className="form-label mb-md-0">Thousand Seperator</label>
          													</div>
          													<div className="col-md-7">
          														<select className="select">
                                                                      <option>Select</option>
                                                                      <option>.</option>
                                                                      <option>,</option>
                                                                  </select>
          													</div>													
          												</div>
          											</div>
          										</div>
          									</div>
                                              <div className="mb-3 border-b">
          										<h6 className="mb-3">Country Settings</h6>
          										<div className="row">
          											<div className="col-md-6">
          												<div className="mb-3 items-center row">
          													<div className="col-md-5">
          														<label className="form-label mb-md-0">Countries Restriction</label>
          													</div>
          													<div className="col-md-7">
          														<select className="select">
                                                                      <option>Select</option>
                                                                      <option>Allow All Countries</option>
                                                                      <option>Deny All Countries</option>
                                                                  </select>
          													</div>													
          												</div>
          											</div>
          										</div>
          									</div>
                                              <div className="mb-3 border-b">
          										<h6 className="mb-3">File Settings</h6>
          										<div className="row">
          											<div className="col-md-6">
          												<div className="mb-3 items-center row">
          													<div className="col-md-5">
          														<label className="form-label mb-md-0">Allowed Files</label>
          													</div>
          													<div className="col-md-7">
          														<select className="select">
                                                                      <option>Select</option>
                                                                      <option>jpg</option>
                                                                      <option>gif</option>
                                                                      <option>png</option>
                                                                  </select>
          													</div>													
          												</div>
          											</div>
          											<div className="col-md-6">
          												<div className="mb-3 items-center row">
          													<div className="col-md-5">
          														<label className="form-label mb-md-0">Max File Size</label>
          													</div>
          													<div className="col-md-7">
          														<input type="text" className="form-control" placeholder="5000 MB" />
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
