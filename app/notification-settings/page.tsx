import { MainWrapper } from "@/components/layout/main-wrapper";

export default function NotificationSettingsPage() {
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
          									<a href="/notification-settings" className="rounded py-2 px-3 inline-flex items-center active"><i className="me-2 ti ti-arrow-badge-right"></i>Notifications</a>
          									<a href="/connected-apps" className="rounded py-2 px-3 inline-flex items-center">Connected Apps</a>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-9">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 pb-3 border-b">
          									<h4>Notifications</h4>
          								</div>
          								<div className="table-responsive">
          									<table className="table">
          										<thead>
          											<tr>
          												<th className="border-0 w-3/4 ps-2">Modules</th>
          												<th className="border-0">Push</th>
          												<th className="border-0">SMS</th>
          												<th className="border-0 pe-0">Email</th>
          											</tr>
          										</thead>
          										<tbody>
          											<tr>
          												<td className="ps-0">
          													<h5 className="mb-1 font-medium">New Hire and Onboarding Notifications</h5>
          													<p>Alerts when a new hire is added to the system.</p>
          												</td>
          												<td>
          													<div className="me-2 form-check form-check-md form-switch">
          														<input className="me-2 form-check-input" type="checkbox" role="switch" checked />
          													</div>
          												</td>
          												<td>
          													<div className="me-2 form-check form-check-md form-switch">
          														<input className="me-2 form-check-input" type="checkbox" role="switch" checked />
          													</div>
          												</td>
          												<td className="pe-0">
          													<div className="form-check form-check-md form-switch">
          														<input className="me-2 form-check-input" type="checkbox" role="switch" checked />
          													</div>
          												</td>
          											</tr>
          											<tr>
          												<td className="ps-0">
          													<h5 className="mb-1 font-medium">Time Off and Leave Requests</h5>
          													<p>Notifications when leave requests are approved or rejected.</p>
          												</td>
          												<td>
          													<div className="me-2 form-check form-check-md form-switch">
          														<input className="me-2 form-check-input" type="checkbox" role="switch" checked />
          													</div>
          												</td>
          												<td>
          													<div className="me-2 form-check form-check-md form-switch">
          														<input className="me-2 form-check-input" type="checkbox" role="switch" checked />
          													</div>
          												</td>
          												<td className="pe-0">
          													<div className="form-check form-check-md form-switch">
          														<input className="me-2 form-check-input" type="checkbox" role="switch" checked />
          													</div>
          												</td>
          											</tr>
          											<tr>
          												<td className="ps-0">
          													<h5 className="mb-1 font-medium">Employee Performance and Review Updates</h5>
          													<p>Notifications when leave requests are approved or rejected.</p>
          												</td>
          												<td>
          													<div className="me-2 form-check form-check-md form-switch">
          														<input className="me-2 form-check-input" type="checkbox" role="switch" checked />
          													</div>
          												</td>
          												<td>
          													<div className="me-2 form-check form-check-md form-switch">
          														<input className="me-2 form-check-input" type="checkbox" role="switch" checked />
          													</div>
          												</td>
          												<td className="pe-0">
          													<div className="form-check form-check-md form-switch">
          														<input className="me-2 form-check-input" type="checkbox" role="switch" checked />
          													</div>
          												</td>
          											</tr>
          											<tr>
          												<td className="ps-0">
          													<h5 className="mb-1 font-medium">Payroll and Compensation</h5>
          													<p>Alerts when payroll is processed or pending approval.</p>
          												</td>
          												<td>
          													<div className="me-2 form-check form-check-md form-switch">
          														<input className="me-2 form-check-input" type="checkbox" role="switch" checked />
          													</div>
          												</td>
          												<td>
          													<div className="me-2 form-check form-check-md form-switch">
          														<input className="me-2 form-check-input" type="checkbox" role="switch" checked />
          													</div>
          												</td>
          												<td className="pe-0">
          													<div className="form-check form-check-md form-switch">
          														<input className="me-2 form-check-input" type="checkbox" role="switch" checked />
          													</div>
          												</td>
          											</tr>
          											<tr>
          												<td className="ps-0">
          													<h5 className="mb-1 font-medium">Job Applications and Recruitment</h5>
          													<p>Alerts for new applications or stage updates.</p>
          												</td>
          												<td>
          													<div className="me-2 form-check form-check-md form-switch">
          														<input className="me-2 form-check-input" type="checkbox" role="switch" checked />
          													</div>
          												</td>
          												<td>
          													<div className="me-2 form-check form-check-md form-switch">
          														<input className="me-2 form-check-input" type="checkbox" role="switch" checked />
          													</div>
          												</td>
          												<td className="pe-0">
          													<div className="form-check form-check-md form-switch">
          														<input className="me-2 form-check-input" type="checkbox" role="switch" checked />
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
          			<div className="bg-white p-3 hidden sm:flex items-center justify-between border-t footer">
          				<p className="mb-0">2014 - 2025 &copy; SmartHR.</p>
          				<p>Designed &amp; Developed By <a href="javascript:void(0);" className="text-primary">Dreams</a></p>
          			</div>
        </div>
      </div>
    </MainWrapper>
  );
}
