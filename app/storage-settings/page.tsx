import { MainWrapper } from "@/components/layout/main-wrapper";

export default function StorageSettingsPage() {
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
          						<a className="nav-link" href="/salary-settings"><i className="me-2 ti ti-device-ipad-horizontal-cog"></i>App Settings</a>
          					</li>
          					<li className="nav-item">
          						<a className="nav-link" href="/email-settings"><i className="me-2 ti ti-server-cog"></i>System Settings</a>
          					</li>
          					<li className="nav-item">
          						<a className="nav-link" href="/payment-gateways"><i className="me-2 ti ti-settings-dollar"></i>Financial Settings</a>
          					</li>
          					<li className="nav-item">
          						<a className="nav-link active" href="/custom-css"><i className="me-2 ti ti-settings-2"></i>Other Settings</a>
          					</li>
          				</ul>
          				<div className="row">
          					<div className="col-xl-3 theiaStickySidebar">
          						<div className="card">
          							<div className="card-body">
          								<div className="flex flex-col list-group settings-list">
          									<a href="/custom-css" className="rounded py-2 px-3 inline-flex items-center">Custom CSS</a>
          									<a href="/custom-js" className="rounded py-2 px-3 inline-flex items-center">Custom JS</a>
          									<a href="/cronjob" className="rounded py-2 px-3 inline-flex items-center">Cronjob</a>
          									<a href="/storage-settings" className="rounded py-2 px-3 inline-flex items-center active"><i className="me-2 ti ti-arrow-badge-right"></i>Storage</a>
          									<a href="/ban-ip-address" className="rounded py-2 px-3 inline-flex items-center">Ban IP Address</a>
          									<a href="/backup" className="rounded py-2 px-3 inline-flex items-center">Backup</a>
          									<a href="/clear-cache" className="rounded py-2 px-3 inline-flex items-center">Clear Cache</a>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-9">
          						<div className="card">
          							<div className="pb-0 card-body">
          								<div className="mb-3 pb-3 border-b">
          									<h4>Storage</h4>
          								</div>
          								<div className="row">
          									<div className="col-md-6">
          										<div className="card">
          											<div className="card-body">
          												<div className="flex items-center justify-between">
          													<div className="flex items-center">
          														<span className="me-2 flex-shrink-0 avatar avatar-lg bg-gray-100">
          															<img src="/assets/img/icons/storage-icon-03.svg" className="w-auto h-auto" alt="Img" />
          														</span>
          														<h5>Local Storage</h5>
          													</div>
          													<div className="flex items-center">
                                                                  <a href="#" className="me-2 btn btn-icon btn-sm"><i className="text-xl ti ti-settings"></i></a>
                                                                  <div className="form-check form-check-md form-switch">
                                                                      <input className="me-2 form-check-input" type="checkbox" role="switch" />
                                                                  </div>
                                                              </div>
          												</div>
          											</div>
          										</div>
          									</div>
          									<div className="col-md-6">
          										<div className="card">
          											<div className="card-body">
          												<div className="flex items-center justify-between">
          													<div className="flex items-center">
          														<span className="me-2 flex-shrink-0 avatar avatar-lg bg-gray-100">
          															<img src="/assets/img/icons/aws.svg" className="w-auto h-auto" alt="Img" />
          														</span>
          														<h5>AWS</h5>
          													</div>
                                                              <div className="flex items-center">
                                                                  <a href="#" className="me-2 btn btn-icon btn-sm" data-bs-toggle="modal" data-bs-target="#aws_settings"><i className="text-xl ti ti-settings"></i></a>
                                                                  <div className="form-check form-check-md form-switch">
                                                                      <input className="me-2 form-check-input" type="checkbox" role="switch" />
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
          			<div className="bg-white p-3 hidden sm:flex items-center justify-between border-t footer">
          				<p className="mb-0">2014 - 2025 &copy; SmartHR.</p>
          				<p>Designed &amp; Developed By <a href="javascript:void(0);" className="text-primary">Dreams</a></p>
          			</div>
        </div>
      </div>
    </MainWrapper>
  );
}
