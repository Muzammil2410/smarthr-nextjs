import { MainWrapper } from "@/components/layout/main-wrapper";

export default function LeaveSettingsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Leave Settings</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Employee
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Leave Settings</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="mb-2">
          							<a href="#" data-bs-toggle="modal" data-bs-target="#new_custom_policy" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Custom Policy</a>
          						</div>
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				
          
          				
          				 <div className="row">
          					<div className="col-xl-4 col-md-6">
          						<div className="card">
          							<div className="flex items-center justify-between card-body">
          								<div className="flex items-center">									
                                              <div className="me-1 form-check form-check-md form-switch">
                                                  <label className="form-check-label">
                                                      <input className="form-check-input" type="checkbox" role="switch" checked />                                           
                                                  </label>
                                              </div>
                                              <h6 className="flex items-center">Annual Leave</h6>
          								</div>  
                                          <div className="flex items-center">
                                              <a href="javascript:void(0);" className="me-2 text-decoration-underline"  data-bs-toggle="modal" data-bs-target="#add_custom_policy">Custom Policy</a>
                                              <a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#annual_leave_settings"> <i className="ti ti-settings"></i> </a>
                                          </div>                              
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-4 col-md-6">
          						<div className="card">
          							<div className="flex items-center justify-between card-body">
          								<div className="flex items-center">									
                                              <div className="me-1 form-check form-check-md form-switch">
                                                  <label className="form-check-label">
                                                      <input className="form-check-input" type="checkbox" role="switch" />                                           
                                                  </label>
                                              </div>
                                              <h6 className="flex items-center">Sick Leave</h6>
          								</div>  
                                          <div className="flex items-center">
                                              <a href="javascript:void(0);" className="me-2 text-decoration-underline"  data-bs-toggle="modal" data-bs-target="#add_custom_policy">Custom Policy</a>
                                              <a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#sick_leave_settings"> <i className="ti ti-settings"></i> </a>
                                          </div>                              
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-4 col-md-6">
          						<div className="card">
          							<div className="flex items-center justify-between card-body">
          								<div className="flex items-center">									
                                              <div className="me-1 form-check form-check-md form-switch">
                                                  <label className="form-check-label">
                                                      <input className="form-check-input" type="checkbox" role="switch" checked />                                           
                                                  </label>
                                              </div>
                                              <h6 className="flex items-center">Hospitalisation</h6>
          								</div>  
                                          <div className="flex items-center">
                                              <a href="javascript:void(0);" className="me-2 text-decoration-underline"  data-bs-toggle="modal" data-bs-target="#add_custom_policy">Custom Policy</a>
                                              <a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#hospitalisation_settings"><i className="ti ti-settings"></i> </a>
                                          </div>                              
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-4 col-md-6">
          						<div className="card">
          							<div className="flex items-center justify-between card-body">
          								<div className="flex items-center">									
                                              <div className="me-1 form-check form-check-md form-switch">
                                                  <label className="form-check-label">
                                                      <input className="form-check-input" type="checkbox" role="switch" checked />                                           
                                                  </label>
                                              </div>
                                              <h6 className="flex items-center">Maternity</h6>
          								</div>  
                                          <div className="flex items-center">
                                              <a href="javascript:void(0);" className="me-2 text-decoration-underline"  data-bs-toggle="modal" data-bs-target="#add_custom_policy">Custom Policy</a>
                                              <a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#maternity_settings"> <i className="ti ti-settings"></i> </a>
                                          </div>                              
          							</div>
          						</div>
          					</div>
                              <div className="col-xl-4 col-md-6">
          						<div className="card">
          							<div className="flex items-center justify-between card-body">
          								<div className="flex items-center">									
                                              <div className="me-1 form-check form-check-md form-switch">
                                                  <label className="form-check-label">
                                                      <input className="form-check-input" type="checkbox" role="switch" />                                           
                                                  </label>
                                              </div>
                                              <h6 className="flex items-center">Paternity</h6>
          								</div>  
                                          <div className="flex items-center">
                                              <a href="javascript:void(0);" className="me-2 text-decoration-underline"  data-bs-toggle="modal" data-bs-target="#add_custom_policy">Custom Policy</a>
                                              <a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#paternity_settings"> <i className="ti ti-settings"></i> </a>
                                          </div>                              
          							</div>
          						</div>
          					</div>				
          					<div className="col-xl-4 col-md-6">
          						<div className="card">
          							<div className="flex items-center justify-between card-body">
          								<div className="flex items-center">									
                                              <div className="me-1 form-check form-check-md form-switch">
                                                  <label className="form-check-label">
                                                      <input className="form-check-input" type="checkbox" role="switch" />                                           
                                                  </label>
                                              </div>
                                              <h6 className="flex items-center">LOP</h6>
          								</div>  
                                          <div className="flex items-center">
                                              <a href="javascript:void(0);" className="me-2 text-decoration-underline" data-bs-toggle="modal" data-bs-target="#add_custom_policy">Custom Policy</a>
                                              <a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#lop_settings"> <i className="ti ti-settings"></i> </a>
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
