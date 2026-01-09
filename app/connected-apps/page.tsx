import { MainWrapper } from "@/components/layout/main-wrapper";

export default function ConnectedAppsPage() {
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
          						<a className="nav-link active" href="/profile-settings"><i className="me-2 ti ti-settings"></i>General Settings</a>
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
          						<a className="nav-link" href="/custom-css"><i className="me-2 ti ti-settings-2"></i>Other Settings</a>
          					</li>
          				</ul>
          				<div className="row">
          					<div className="col-xl-3 theiaStickySidebar">
          						<div className="card">
          							<div className="card-body">
          								<div className="flex flex-col list-group settings-list">
          									<a href="/profile-settings" className="rounded py-2 px-3 inline-flex items-center">Profile Settings</a>
          									<a href="/security-settings" className="rounded py-2 px-3 inline-flex items-center">Security Settings</a>
          									<a href="/notification-settings" className="rounded py-2 px-3 inline-flex items-center">Notifications</a>
          									<a href="/connected-apps" className="rounded py-2 px-3 inline-flex items-center active"><i className="me-2 ti ti-arrow-badge-right"></i>Connected Apps</a>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-9">
          						<div className="card">
          							<div className="pb-0 card-body">
          								<div className="mb-3 pb-3 border-b">
          									<h4>Connectd Apps</h4>
          								</div>
          								<div className="row">
          									<div className="col-md-6">
          										<div className="card">
          											<div className="card-body">
          												<div className="mb-2 flex items-center justify-between">
          													<div className="flex items-center">
          														<span className="me-2 flex-shrink-0 avatar avatar-lg bg-gray-100">
          															<img src="/assets/img/settings/connected-app-01.svg" className="w-auto h-auto" alt="Img" />
          														</span>
          														<h5>Slack</h5>
          													</div>
          													<div className="form-check form-check-md form-switch">
          														<input className="me-2 form-check-input" type="checkbox" role="switch" />
          													</div>
          												</div>
          												<div>
          													<p className="truncate line-clamb-2">Team communication platform with channels for group discussions and direct messaging.</p>
          												</div>
          											</div>
          										</div>
          									</div>
          									<div className="col-md-6">
          										<div className="card">
          											<div className="card-body">
          												<div className="mb-2 flex items-center justify-between">
          													<div className="flex items-center">
          														<span className="me-2 flex-shrink-0 avatar avatar-lg bg-gray-100">
          															<img src="/assets/img/settings/connected-app-02.svg" className="w-auto h-auto" alt="Img" />
          														</span>
          														<h5>Google Calendar</h5>
          													</div>
          													<div className="form-check form-check-md form-switch">
          														<input className="me-2 form-check-input" type="checkbox" role="switch" />
          													</div>
          												</div>
          												<div>
          													<p className="truncate line-clamb-2">Google Calendar is a web-based scheduling tool that allows users to create, manage, and share events.</p>
          												</div>
          											</div>
          										</div>
          									</div>
          									<div className="col-md-6">
          										<div className="card">
          											<div className="card-body">
          												<div className="mb-2 flex items-center justify-between">
          													<div className="flex items-center">
          														<span className="me-2 flex-shrink-0 avatar avatar-lg bg-gray-100">
          															<img src="/assets/img/settings/connected-app-03.svg" className="w-auto h-auto" alt="Img" />
          														</span>
          														<h5>Gmail</h5>
          													</div>
          													<div className="form-check form-check-md form-switch">
          														<input className="me-2 form-check-input" type="checkbox" role="switch" />
          													</div>
          												</div>
          												<div>
          													<p className="truncate line-clamb-2">Gmail is a free email service by Google that offers robust spam protection & 15GB of storage.</p>
          												</div>
          											</div>
          										</div>
          									</div>
          									<div className="col-md-6">
          										<div className="card">
          											<div className="card-body">
          												<div className="mb-2 flex items-center justify-between">
          													<div className="flex items-center">
          														<span className="me-2 flex-shrink-0 avatar avatar-lg bg-gray-100">
          															<img src="/assets/img/settings/connected-app-04.svg" className="w-auto h-auto" alt="Img" />
          														</span>
          														<h5>Github</h5>
          													</div>
          													<div className="form-check form-check-md form-switch">
          														<input className="me-2 form-check-input" type="checkbox" role="switch" />
          													</div>
          												</div>
          												<div>
          													<p className="truncate line-clamb-2">Github is a web-based platform for version control and collaboration, allowing developers to host & review code</p>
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
