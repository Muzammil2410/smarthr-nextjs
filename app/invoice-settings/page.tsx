import { MainWrapper } from "@/components/layout/main-wrapper";

export default function InvoiceSettingsPage() {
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
          						<a className="nav-link active" href="/salary-settings"><i className="me-2 ti ti-device-ipad-horizontal-cog"></i>App Settings</a>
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
          									<a href="/salary-settings" className="rounded py-2 px-3 inline-flex items-center">Profile Settings</a>
          									<a href="/approval-settings" className="rounded py-2 px-3 inline-flex items-center">Approval Settings</a>
          									<a href="/invoice-settings" className="rounded py-2 px-3 inline-flex items-center active"><i className="me-2 ti ti-arrow-badge-right"></i>Invoice Settings</a>
          									<a href="/leave-type" className="rounded py-2 px-3 inline-flex items-center">Leave Type</a>
                                              <a href="/custom-fields" className="rounded py-2 px-3 inline-flex items-center">Custom Fields</a>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-9">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 pb-3 border-b">
          									<h4>Invoice Settings</h4>
          								</div>
          								<form action="profile-settings.html">
          									<div className="mb-3 border-b">
          										<div className="row">
          											<div className="col-md-12">
          												<div>					
          													
                                                              <div className="row">
                                                                  <div className="col-md-3">
                                                                      <div className="mb-3">
                                                                          <h6>Invoice Logo</h6>
                                                                      </div>
                                                                  </div>
                                                                  <div className="col-md-9">
                                                                      <div className="flex-wrap rounded p-3 mb-4 flex items-center bg-gray-100 w-full row-gap-3">                                                
                                                                          <div className="bg-white rounded border me-2 flex-shrink-0 flex items-center justify-center text-gray-900 og-upload border-dashed frames">
                                                                              <i className="text-base ti ti-photo text-gray-3"></i>
                                                                          </div>                                              
                                                                          <div className="profile-upload">
                                                                              <div className="mb-2">
                                                                                  <h6 className="mb-1">Logo</h6>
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
          													<div className="items-center row">
                                                                  <div className="col-md-3">
                                                                      <div className="mb-3">
                                                                          <h6>Invoice Prefix</h6>
                                                                      </div>
                                                                  </div>
                                                                  <div className="col-md-5">
                                                                     <div className="mb-3">
                                                                      <input type="text" className="form-control" />
                                                                     </div>
                                                                  </div>
                                                              </div>
          													<div className="items-center row">
                                                                  <div className="col-md-3">
                                                                      <div className="mb-3">
                                                                          <h6>Invoice Due</h6>
                                                                      </div>
                                                                  </div>
                                                                  <div className="col-md-5">
                                                                     <div className="mb-3">
                                                                      <select className="select">
          																<option>Select</option>
          																<option>5</option>
          																<option>7</option>
          															</select>
                                                                     </div>
                                                                  </div>
                                                                  <div className="col-md-5">
                                                                      <h6 className="mb-3">Days</h6>
                                                                  </div>
                                                              </div>
          													<div className="items-center row">
                                                                  <div className="col-md-3">
                                                                      <div className="mb-3 flex">
                                                                          <h6>Invoice Round Off</h6>
                                                                      </div>
                                                                  </div>
                                                                  <div className="col-md-5">
                                                                     <div className="mb-3">
                                                                      <select className="select">
          																<option>Select</option>
          																<option>RoundOff Up</option>
          																<option>RoundOff Down</option>
          															</select>
                                                                     </div>
                                                                  </div>
                                                                  <div className="col-md-4">
                                                                      <div className="form-check form-switch">
                                                                          <input className="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckDefault" />
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                              <div className="row">
                                                                  <div className="col-md-3">
                                                                      <div className="mb-3 flex">
                                                                          <h6>Show Company Details</h6>
                                                                      </div>
                                                                  </div>
                                                                  <div className="col-md-5">
                                                                     <div className="mb-3">
                                                                      <div className="form-check form-switch">
                                                                          <input className="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckDefault2" />
                                                                      </div>
                                                                     </div>
                                                                  </div>
                                                              </div>
                                                              <div className="items-center row">
                                                                  <div className="col-md-3">
                                                                      <div className="mb-3">
                                                                          <h6>Invoice Terms</h6>
                                                                      </div>
                                                                  </div>
                                                                  <div className="col-md-9">
                                                                      <div className="mb-3">                                                
                                                                         <div className="summernote"></div> 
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
