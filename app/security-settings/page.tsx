import { MainWrapper } from "@/components/layout/main-wrapper";

export default function SecuritySettingsPage() {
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
          									<a href="/security-settings" className="rounded py-2 px-3 inline-flex items-center active"><i className="me-2 ti ti-arrow-badge-right"></i>Security Settings</a>
          									<a href="/notification-settings" className="rounded py-2 px-3 inline-flex items-center">Notifications</a>
          									<a href="/connected-apps" className="rounded py-2 px-3 inline-flex items-center">Connected Apps</a>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-9">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 pb-3 border-b">
          									<h4>Security Settings</h4>
          								</div>
          								<div>
          									<div className="flex-wrap mb-3 flex justify-between items-center border-b">
          										<div className="mb-3">
          											<h5 className="mb-1 font-medium">Password</h5>
          											<div className="flex items-center">
          												<p className="mb-0 me-2 pe-2 border-r">Set a unique password to protect the account</p>
          												<p>Last Changed 03 Jan 2024, 09:00 AM</p>
          											</div>
          										</div>
          										<div className="mb-3">
          											<a href="#" className="btn btn-dark btn-sm" data-bs-toggle="modal" data-bs-target="#change-password">Change Pasword</a>
          										</div>
          									</div>
          									<div className="flex-wrap mb-3 flex justify-between items-center border-b">
          										<div className="mb-3">
          											<h5 className="mb-1 font-medium">Two Factor Authentication</h5>
          											<p>Receive codes via SMS or email every time you login</p>
          										</div>
          										<div className="mb-3">
          											<a href="#" className="btn btn-dark btn-sm">Enable</a>
          										</div>
          									</div>
          									<div className="flex-wrap mb-3 flex justify-between items-center border-b">
          										<div className="mb-3">
          											<h5 className="mb-1 font-medium flex items-center">
          												Google Authentication 
          												<span className="ms-2 flex items-center badge badge-xs bg-outline-success rounded-pill">
          													<i className="ti ti-point-filled"></i>Connected
          												</span>
          											</h5>
          											<p>Connect to Google</p>
          										</div>
          										<div className="mb-3">
          											<div className="me-2 form-check form-check-md form-switch">
          												<input className="me-2 form-check-input" type="checkbox" role="switch" />
          											</div>
          										</div>
          									</div>
          									<div className="flex-wrap mb-3 flex justify-between items-center border-b">
          										<div className="mb-3">
          											<h5 className="mb-1 font-medium flex items-center">Phone Number Verification <span><i className="ms-2 text-green-600 ti ti-discount-check-filled"></i></span></h5>
          											<div className="flex items-center">
          												<p className="mb-0 me-2 pe-2 border-r">The Phone Number associated with the account</p>
          												<p>Verified Mobile Number : +99264710583</p>
          											</div>
          										</div>
          										<div className="mb-3">
          											<a href="#" className="border me-2 btn btn-outline-light btn-sm">Remove</a>
          											<a href="#" className="btn btn-dark btn-sm" data-bs-toggle="modal" data-bs-target="#change-phone">Change </a>
          										</div>
          									</div>
          									<div className="flex-wrap mb-3 flex justify-between items-center border-b">
          										<div className="mb-3">
          											<h5 className="mb-1 font-medium flex items-center">Email Verification <span><i className="ms-2 text-green-600 ti ti-discount-check-filled"></i></span></h5>
          											<div className="flex items-center">
          												<p className="mb-0 me-2 pe-2 border-r">The email address associated with the account</p>
          												<p>Verified Email : info@example.com</p>
          											</div>
          										</div>
          										<div className="mb-3">
          											<a href="#" className="border me-2 btn btn-outline-light btn-sm">Remove</a>
          											<a href="#" className="btn btn-dark btn-sm" data-bs-toggle="modal" data-bs-target="#change-email">Change </a>
          										</div>
          									</div>
          									<div className="flex-wrap mb-3 flex justify-between items-center border-b">
          										<div className="mb-3">
          											<h5 className="mb-1 font-medium">Device Management</h5>
          											<p>The devices associated with the account</p>
          										</div>
          										<div className="mb-3">
          											<a href="#" className="btn btn-dark btn-sm" data-bs-toggle="modal" data-bs-target="#device_management">Manage</a>
          										</div>
          									</div>
          									<div className="flex-wrap mb-3 flex justify-between items-center border-b">
          										<div className="mb-3">
          											<h5 className="mb-1 font-medium">Account Activity</h5>
          											<p>The activities of the account</p>
          										</div>
          										<div className="mb-3">
          											<a href="#" className="btn btn-dark btn-sm" data-bs-toggle="modal" data-bs-target="#account_activity">View</a>
          										</div>
          									</div>
          									<div className="flex-wrap mb-3 flex justify-between items-center border-b">
          										<div className="mb-3">
          											<h5 className="mb-1 font-medium">Deactivate Account</h5>
          											<p>This will shutdown your account. Your account will be reactive when you sign in again</p>
          										</div>
          										<div className="mb-3">
          											<a href="#" className="btn btn-dark btn-sm">Deactivate</a>
          										</div>
          									</div>
          									<div className="flex-wrap flex justify-between items-center row-gap-3">
          										<div>
          											<h5 className="mb-1 font-medium">Delete Account</h5>
          											<p>Your account will be permanently deleted</p>
          										</div>
          										<div>
          											<a href="#" className="btn btn-dark btn-sm" data-bs-toggle="modal" data-bs-target="#del-account">Delete</a>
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
