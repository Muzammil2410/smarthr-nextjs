import { MainWrapper } from "@/components/layout/main-wrapper";

export default function PaymentGatewaysPage() {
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
          						<a className="nav-link active" href="/payment-gateways"><i className="me-2 ti ti-settings-dollar"></i>Financial Settings</a>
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
          									<a href="/payment-gateways" className="rounded py-2 px-3 inline-flex items-center active"><i className="me-2 ti ti-arrow-badge-right"></i>Payment Gateways</a>
          									<a href="/tax-rates" className="rounded py-2 px-3 inline-flex items-center">Tax Rates</a>
          									<a href="/currencies" className="rounded py-2 px-3 inline-flex items-center">Currencies</a>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-9">
          						<div className="card">
                                      <div className="pb-1 card-body">
                                          <div className="mb-3 pb-3 border-b">
                                              <h4>Payment Gateways</h4>
                                          </div>
                                          <form action="payment-gateways.html">
                                              <div className="row">
                                                  <div className="flex col-xxl-6 col-xl-6">
                                                      <div className="mb-3 flex-1 card">
                                                          <div
                                                              className="border-0 mb-3 pb-0 flex items-center justify-between card-header">
                                                              <span
                                                                  className="border rounded p-2 inline-flex items-center justify-center"><img
                                                                      src="/assets/img/payment-gateway/payment-gateway-01.svg"
                                                                      alt="Img" /></span>
                                                              <div className="flex items-center">
                                                                  <div className="status-toggle modal-status">
                                                                      <input type="checkbox" id="user1" className="check" checked />
                                                                      <label htmlFor="user1" className="checktoggle"> </label>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                          <div className="pt-0 card-body">
                                                              <p>PayPal is the faster, safer way to send and receive money or make an
                                                                  online payment.</p>
                                                          </div>
                                                          <div className="flex items-center justify-between card-footer">
                                                              <a href="javascript:void(0);" className="rounded btn btn-sm btn-outline-dark">
          														<i className="me-2 ti ti-checks"></i>Connected</a>
          													<a href="javascript:void(0);"  data-bs-toggle="modal" data-bs-target="#connect_payment"><i className="font-normal ti ti-settings fs-24"></i></a>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="flex col-xxl-6 col-xl-6">
                                                      <div className="mb-3 flex-1 card">
                                                          <div
                                                              className="border-0 mb-3 pb-0 flex items-center justify-between card-header">
                                                              <span
                                                                  className="border rounded p-2 inline-flex items-center justify-center"><img
                                                                      src="/assets/img/payment-gateway/payment-gateway-02.svg"
                                                                      alt="Img" /></span>
                                                              <div className="flex items-center">
                                                                  <div className="status-toggle modal-status">
                                                                      <input type="checkbox" id="user2" className="check" />
                                                                      <label htmlFor="user2" className="checktoggle"> </label>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                          <div className="pt-0 card-body">
                                                              <p>APIs to accept credit cards, manage subscriptions, send money.</p>
                                                          </div>
                                                          <div className="flex items-center justify-between card-footer">
                                                              <a href="javascript:void(0);" className="rounded btn btn-sm btn-outline-dark">
          														<i className="me-2 ti ti-checks"></i>Connected</a>
          													<a href="javascript:void(0);"  data-bs-toggle="modal" data-bs-target="#connect_payment"><i className="font-normal ti ti-settings fs-24"></i></a>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="flex col-xxl-6 col-xl-6">
                                                      <div className="mb-3 flex-1 card">
                                                          <div
                                                              className="border-0 mb-3 pb-0 flex items-center justify-between card-header">
                                                              <span
                                                                  className="border rounded p-2 inline-flex items-center justify-center"><img
                                                                      src="/assets/img/payment-gateway/payment-gateway-03.svg"
                                                                      alt="Img" /></span>
                                                              <div className="flex items-center">
                                                                  <div className="status-toggle modal-status">
                                                                      <input type="checkbox" id="user6" className="check" />
                                                                      <label htmlFor="user6" className="checktoggle"> </label>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                          <div className="pt-0 card-body">
                                                              <p>Allows send international money transfers and payments quickly with
                                                                  low fees.</p>
                                                          </div>
                                                          <div className="flex items-center justify-between card-footer">
                                                              <a href="javascript:void(0);" className="rounded btn btn-sm btn-outline-dark">
          														<i className="me-2 ti ti-checks"></i>Connected</a>
          													<a href="javascript:void(0);"  data-bs-toggle="modal" data-bs-target="#connect_payment"><i className="font-normal ti ti-settings fs-24"></i></a>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="flex col-xxl-6 col-xl-6">
                                                      <div className="mb-3 flex-1 card">
                                                          <div
                                                              className="border-0 mb-3 pb-0 flex items-center justify-between card-header">
                                                              <span
                                                                  className="border rounded p-2 inline-flex items-center justify-center"><img
                                                                      src="/assets/img/payment-gateway/payment-gateway-04.svg"
                                                                      alt="Img" /></span>
                                                              <div className="flex items-center">
                                                                  <div className="status-toggle modal-status">
                                                                      <input type="checkbox" id="user10" className="check" />
                                                                      <label htmlFor="user10" className="checktoggle"> </label>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                          <div className="pt-0 card-body">
                                                              <p>Paytm stands for Pay through mobile and it is India's largest mobile
                                                                  payments.</p>
                                                          </div>
                                                          <div className="flex items-center justify-between card-footer">
                                                              <a href="javascript:void(0);" className="rounded btn btn-sm btn-outline-dark">
          														<i className="me-2 ti ti-checks"></i>Connected</a>
          													<a href="javascript:void(0);"  data-bs-toggle="modal" data-bs-target="#connect_payment"><i className="font-normal ti ti-settings fs-24"></i></a>
                                                          </div>
                                                      </div>
                                                  </div>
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
