import { MainWrapper } from "@/components/layout/main-wrapper";

export default function SeoSettingsPage() {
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
          									<a href="/seo-settings" className="rounded py-2 px-3 inline-flex items-center active"><i className="me-2 ti ti-arrow-badge-right"></i>SEO Settings</a>
          									<a href="/localization-settings" className="rounded py-2 px-3 inline-flex items-center">Localization</a>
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
          									<h4>SEO Settings</h4>
          								</div>
          								<form action="seo-settings.html">
          									<div className="mb-3 border-b">
          										<div className="row">
          											<div className="col-md-12">
          												<div className="mb-3 items-center row">
          													<div className="col-xxl-2 col-md-3">
          														<label className="form-label mb-md-0">Meta Title</label>
          													</div>
          													<div className="col-xxl-10 col-md-9">
          														<input type="text" className="form-control" />
          													</div>
          												</div>
          											</div>
          											<div className="col-md-12">
          												<div className="mb-3 items-center row">
          													<div className="col-xxl-2 col-md-3">
          														<label className="form-label mb-md-0">Meta Keywords</label>
          													</div>
          													<div className="col-xxl-10 col-md-9">
          														<input type="text" className="form-control" />
          													</div>
          												</div>
          											</div>
          											<div className="col-md-12">
          												<div className="mb-3 items-start row">
          													<div className="col-xxl-2 col-md-3">
          														<label className="form-label mb-md-0">Meta Description</label>
          													</div>
          													<div className="col-xxl-10 col-md-9">
          														<textarea className="form-control" rows="3"></textarea>
          													</div>
          												</div>
          											</div>
          											<div className="col-md-12">
          												<div className="mb-3 items-center row">
          													<div className="col-xxl-2 col-md-3">
          														<label className="form-label mb-md-0">Canonical Url</label>
          													</div>
          													<div className="col-xxl-10 col-md-9">
          														<input type="text" className="form-control" />
          													</div>
          												</div>
          											</div>
          											<div className="col-md-12">
          												<div className="mb-3 items-center row">
          													<div className="col-xxl-2 col-md-3">
          														<label className="form-label mb-md-0">Og Title</label>
          													</div>
          													<div className="col-xxl-10 col-md-9">
          														<input type="text" className="form-control" />
          													</div>
          												</div>
          											</div>
          											<div className="col-md-12">
          												<div className="mb-3 items-start row">
          													<div className="col-xxl-2 col-md-3">
          														<label className="form-label mb-md-0">Og Description</label>
          													</div>
          													<div className="col-xxl-10 col-md-9">
          														<textarea className="form-control" rows="3"></textarea>
          													</div>
          												</div>
          											</div>
                                                      <div className="flex items-start col-md-12">
                                                          <div className="col-xxl-2 col-md-3">
                                                              <label className="form-label mb-md-0">Og Image</label>
                                                          </div>
          												<div className="col-xxl-10 col-md-9">
                                                              <div className="flex-wrap rounded p-3 mb-4 flex items-center bg-gray-100 w-full row-gap-3">                                                
                                                                  <div className="bg-white rounded border me-2 flex-shrink-0 flex items-center justify-center text-gray-900 og-upload border-dashed frames">
                                                                      <i className="text-base ti ti-photo text-gray-3"></i>
                                                                  </div>                                              
                                                                  <div className="profile-upload">
                                                                      <div className="mb-2">
                                                                          <h6 className="mb-1">OG Image</h6>
                                                                          <p className="text-xs">Recommended image size is 40px x 40px</p>
                                                                      </div>
                                                                      <div className="flex items-center profile-uploader">
                                                                          <div className="me-2 drag-upload-btn btn btn-sm btn-primary">
                                                                              Upload
                                                                              <input type="file" className="form-control image-sign" multiple="" />
                                                                          </div>
                                                                          <a href="javascript:void(0);" className="btn btn-light btn-sm">Cancel</a>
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
