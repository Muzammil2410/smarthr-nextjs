import { MainWrapper } from "@/components/layout/main-wrapper";

export default function OtpSettingsPage() {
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
          						<a className="nav-link active" href="/email-settings"><i className="me-2 ti ti-server-cog"></i>System Settings</a>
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
          									<a href="/email-settings" className="rounded py-2 px-3 inline-flex items-center">Email Settings</a>
          									<a href="/email-template" className="rounded py-2 px-3 inline-flex items-center">Email Templates</a>
          									<a href="/sms-settings" className="rounded py-2 px-3 inline-flex items-center">SMS Settings</a>
          									<a href="/sms-template" className="rounded py-2 px-3 inline-flex items-center">SMS Templates</a>
          									<a href="/otp-settings" className="rounded py-2 px-3 inline-flex items-center active"><i className="me-2 ti ti-arrow-badge-right"></i>OTP</a>
          									<a href="/gdpr" className="rounded py-2 px-3 inline-flex items-center">GDPR Cookies</a>
          									<a href="/maintenance-mode" className="rounded py-2 px-3 inline-flex items-center">Maintenance Mode</a>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-9">
          						<div className="card">
                                      <div className="card-body">
                                          <div className="mb-3 pb-3 border-b">
                                              <h4>OTP</h4>
                                          </div>
                                          <form action="otp-settings.html">
                                              <div className="mb-3 border-b">
                                                  <div className="row">
          											<div className="col-md-8">
          												<div className="items-center row">
          													<div className="col-lg-6">
          														<div className="mb-3">
          															<h6 className="mb-2 font-medium">OTP Type </h6>
          														</div>
          													</div>
          													<div className="col-lg-5">
          														<div className="mb-3">
          															<select className="select">
          																<option>Select</option>
          																<option>SMS</option>
          																<option>Email</option>
          															</select>
          														</div>
          													</div>
          												</div>
          												<div className="items-center row">
          													<div className="col-lg-6">
          														<div className="mb-3">
          															<h6 className="mb-2 font-medium">OTP Digit Limit</h6>
          														</div>
          													</div>
          													<div className="col-lg-5">
          														<div className="mb-3">
          															<select className="select">
          																<option>Select</option>
          																<option>4</option>
          																<option>6</option>
          															</select>
          														</div>
          													</div>
          												</div>
          												<div className="items-center row">
          													<div className="col-lg-6">
          														<div className="mb-3">
          															<h6 className="mb-2 font-medium">OTP Expire Time</h6>
          														</div>
          													</div>
          													<div className="col-lg-5">
          														<div className="mb-3">
          															<select className="select">
          																<option>Select</option>
          																<option>5 Mins</option>
          																<option>10 Mins</option>
          															</select>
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
