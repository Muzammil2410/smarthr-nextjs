import { MainWrapper } from "@/components/layout/main-wrapper";

export default function CandidatesGridPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Candidates</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Administration
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Candidates Grid</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="me-2 mb-2">
          							<div className="border bg-white rounded p-1 me-2 flex items-center icon-list">
                                          <a href="/candidates-kanban" className="me-1 btn btn-icon btn-sm"><i className="ti ti-layout-kanban"></i></a>
          								<a href="/candidates" className="me-1 btn btn-icon btn-sm"><i className="ti ti-list-tree"></i></a>                                
          								<a href="/candidates-grid" className="text-white bg-primary btn btn-icon btn-sm active"><i className="ti ti-layout-grid"></i></a>
          							</div>
          						</div>
          						<div className="me-2 mb-2">
          							<div className="dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									<i className="me-1 ti ti-file-export"></i>Export
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-1 ti ti-file-type-pdf"></i>Export as PDF</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-1 ti ti-file-type-xls"></i>Export as Excel </a>
          									</li>
          								</ul>
          							</div>
          						</div>
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				
          
          				<div className="card">
          					<div className="p-3 card-body">
          						<div className="flex-wrap flex items-center justify-between row-gap-3">
          							<h5>Candidates Grid</h5>
          							<div className="flex-wrap flex items-center row-gap-3">
                                          <div className="me-3">
                                              <div className="relative input-icon-end">
                                                  <input type="text" className="form-control date-range bookingrange" placeholder="dd/mm/yyyy - dd/mm/yyyy" />
                                                  <span className="input-icon-addon">
                                                      <i className="ti ti-chevron-down"></i>
                                                  </span>
                                              </div>
                                          </div>
                                          <div className="me-3 dropdown">
          									<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          										Role
          									</a>
          									<ul className="p-3 dropdown-menu dropdown-menu-end">
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Accountant</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">App Developer</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Technician</a>
          										</li>
          									</ul>
          								</div>
          								<div className="me-3 dropdown">
          									<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          										Select Status
          									</a>
          									<ul className="p-3 dropdown-menu dropdown-menu-end">
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Select Status</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Active</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Inactive</a>
          										</li>
          									</ul>
          								</div>
          								<div className="dropdown">
          									<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          										Sort By : Last 7 Days
          									</a>
          									<ul className="p-3 dropdown-menu dropdown-menu-end">
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Recently Added</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Ascending</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Desending</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Last Month</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Last 7 Days</a>
          										</li>
          									</ul>
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          
          				
          				<div className="row">
          					<div className="col-xxl-3 col-xl-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 flex justify-between items-start">
          									<div className="flex-shrink-0 flex items-center">
          										<a href="#" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
          											<img src="/assets/img/users/user-39.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
                                                  <div className="flex flex-col">
                                                      <div className="flex-wrap mb-1 flex">
                                                          <h6 className="me-1 text-base font-semibold"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">Harold Gaynor</a></h6>
                                                          <span className="badge bg-primary-transparent">Cand-001</span>                                            
                                                      </div>                                        
                                                      <p className="text-sm font-normal text-gray">harold@example.com</p>
                                                  </div>
          									</div>                                    
          								</div>
                                          <div className="p-2 bg-gray-100 rounder">
                                              <div className="mb-2 flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Applied Role</h6>
                                                  <span className="text-sm font-medium text-gray-900">Accountant</span>
                                              </div>
                                              <div className="mb-2 flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Applied Date</h6>
                                                  <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                              </div>
                                              <div className="flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Status</h6>
                                                  <span className="text-xs font-medium badge bg-purple"> <i className="ti ti-point-filled"></i> New</span>
                                              </div>
                                          </div>                                
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-xl-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 flex justify-between items-start">
          									<div className="flex-shrink-0 flex items-center">
          										<a href="#" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
          											<img src="/assets/img/users/user-40.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
                                                  <div className="flex flex-col">
                                                      <div className="flex-wrap mb-1 flex">
                                                          <h6 className="me-1 text-base font-semibold"> <a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">Sandra Ornellas</a></h6>
                                                          <span className="badge bg-primary-transparent">Cand-002</span>                                            
                                                      </div>                                        
                                                      <p className="text-sm font-normal text-gray">sandra@example.com</p>
                                                  </div>
          									</div>                                    
          								</div>
                                          <div className="p-2 bg-gray-100 rounder">
                                              <div className="mb-2 flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Applied Role</h6>
                                                  <span className="text-sm font-medium text-gray-900">Accountant</span>
                                              </div>
                                              <div className="mb-2 flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Applied Date</h6>
                                                  <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                              </div>
                                              <div className="flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Status</h6>
                                                  <span className="text-xs font-medium badge bg-pink"> <i className="ti ti-point-filled"></i> Scheduled</span>
                                              </div>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-xl-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 flex justify-between items-start">
          									<div className="flex-shrink-0 flex items-center">
          										<a href="#" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
          											<img src="/assets/img/users/user-41.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
                                                  <div className="flex flex-col">
                                                      <div className="flex-wrap mb-1 flex">
                                                          <h6 className="me-1 text-base font-semibold"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">John Harris</a></h6>
                                                          <span className="badge bg-primary-transparent">Cand-003</span>                                            
                                                      </div>                                        
                                                      <p className="text-sm font-normal text-gray">john@example.com</p>
                                                  </div>
          									</div>                                    
          								</div>
                                          <div className="p-2 bg-gray-100 rounder">
                                              <div className="mb-2 flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Applied Role</h6>
                                                  <span className="text-sm font-medium text-gray-900">Technician</span>
                                              </div>
                                              <div className="mb-2 flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Applied Date</h6>
                                                  <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                              </div>
                                              <div className="flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Status</h6>
                                                  <span className="text-xs font-medium bg-blue-600 badge"> <i className="ti ti-point-filled"></i> Interviewed</span>
                                              </div>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-xl-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 flex justify-between items-start">
          									<div className="flex-shrink-0 flex items-center">
          										<a href="#" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
          											<img src="/assets/img/users/user-42.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
                                                  <div className="flex flex-col">
                                                      <div className="flex-wrap mb-1 flex">
                                                          <h6 className="me-1 text-base font-semibold"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">Carole Langan</a></h6>
                                                          <span className="badge bg-primary-transparent">Cand-004</span>                                            
                                                      </div>                                        
                                                      <p className="text-sm font-normal text-gray">carole@example.com</p>
                                                  </div>
          									</div>                                    
          								</div>
                                          <div className="p-2 bg-gray-100 rounder">
                                              <div className="mb-2 flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Applied Role</h6>
                                                  <span className="text-sm font-medium text-gray-900">Web Developer</span>
                                              </div>
                                              <div className="mb-2 flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Applied Date</h6>
                                                  <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                              </div>
                                              <div className="flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Status</h6>
                                                  <span className="text-xs font-medium bg-yellow-600 badge"> <i className="ti ti-point-filled"></i> Offered</span>
                                              </div>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-xl-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 flex justify-between items-start">
          									<div className="flex-shrink-0 flex items-center">
          										<a href="#" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
          											<img src="/assets/img/users/user-44.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
                                                  <div className="flex flex-col">
                                                      <div className="flex-wrap mb-1 flex">
                                                          <h6 className="me-1 text-base font-semibold"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">Charles Marks</a></h6>
                                                          <span className="badge bg-primary-transparent">Cand-005</span>                                            
                                                      </div>                                        
                                                      <p className="text-sm font-normal text-gray">charles@example.com</p>
                                                  </div>
          									</div>                                    
          								</div>
                                          <div className="p-2 bg-gray-100 rounder">
                                              <div className="mb-2 flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Applied Role</h6>
                                                  <span className="text-sm font-medium text-gray-900">SEO</span>
                                              </div>
                                              <div className="mb-2 flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Applied Date</h6>
                                                  <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                              </div>
                                              <div className="flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Status</h6>
                                                  <span className="text-xs font-medium bg-green-600 badge"> <i className="ti ti-point-filled"></i> Hired</span>
                                              </div>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-xl-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 flex justify-between items-start">
          									<div className="flex-shrink-0 flex items-center">
          										<a href="#" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
          											<img src="/assets/img/users/user-43.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
                                                  <div className="flex flex-col">
                                                      <div className="flex-wrap mb-1 flex">
                                                          <h6 className="me-1 text-base font-semibold"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">Kerry Drake</a></h6>
                                                          <span className="badge bg-primary-transparent">Cand-006</span>                                            
                                                      </div>                                        
                                                      <p className="text-sm font-normal text-gray">kerry@example.com</p>
                                                  </div>
          									</div>                                    
          								</div>
                                          <div className="p-2 bg-gray-100 rounder">
                                              <div className="mb-2 flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Applied Role</h6>
                                                  <span className="text-sm font-medium text-gray-900">Designer</span>
                                              </div>
                                              <div className="mb-2 flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Applied Date</h6>
                                                  <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                              </div>
                                              <div className="flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Status</h6>
                                                  <span className="text-xs font-medium bg-red-600 badge"> <i className="ti ti-point-filled"></i> Rejected</span>
                                              </div>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-xl-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 flex justify-between items-start">
          									<div className="flex-shrink-0 flex items-center">
          										<a href="#" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
          											<img src="/assets/img/users/user-46.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
                                                  <div className="flex flex-col">
                                                      <div className="flex-wrap mb-1 flex">
                                                          <h6 className="me-1 text-base font-semibold"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">David Carmona</a></h6>
                                                          <span className="badge bg-primary-transparent">Cand-007</span>                                            
                                                      </div>                                        
                                                      <p className="text-sm font-normal text-gray">david@example.com</p>
                                                  </div>
          									</div>                                    
          								</div>
                                          <div className="p-2 bg-gray-100 rounder">
                                              <div className="mb-2 flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Applied Role</h6>
                                                  <span className="text-sm font-medium text-gray-900">Account Manager</span>
                                              </div>
                                              <div className="mb-2 flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Applied Date</h6>
                                                  <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                              </div>
                                              <div className="flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Status</h6>
                                                  <span className="text-xs font-medium bg-green-600 badge"> <i className="ti ti-point-filled"></i> Hired</span>
                                              </div>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-xl-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 flex justify-between items-start">
          									<div className="flex-shrink-0 flex items-center">
          										<a href="#" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
          											<img src="/assets/img/users/user-45.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
                                                  <div className="flex flex-col">
                                                      <div className="flex-wrap mb-1 flex">
                                                          <h6 className="me-1 text-base font-semibold"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">Margaret Soto</a></h6>
                                                          <span className="badge bg-primary-transparent">Cand-008</span>                                            
                                                      </div>                                        
                                                      <p className="text-sm font-normal text-gray">margaret@example.com</p>
                                                  </div>
          									</div>                                    
          								</div>
                                          <div className="p-2 bg-gray-100 rounder">
                                              <div className="mb-2 flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Applied Role</h6>
                                                  <span className="text-sm font-medium text-gray-900">SEO Analyst</span>
                                              </div>
                                              <div className="mb-2 flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Applied Date</h6>
                                                  <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                              </div>
                                              <div className="flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Status</h6>
                                                  <span className="text-xs font-medium badge bg-pink"> <i className="ti ti-point-filled"></i> Scheduled</span>
                                              </div>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-xl-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 flex justify-between items-start">
          									<div className="flex-shrink-0 flex items-center">
          										<a href="#" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
          											<img src="/assets/img/users/user-48.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
                                                  <div className="flex flex-col">
                                                      <div className="flex-wrap mb-1 flex">
                                                          <h6 className="me-1 text-base font-semibold"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">Jeffrey Thaler</a></h6>
                                                          <span className="badge bg-primary-transparent">Cand-009</span>                                            
                                                      </div>                                        
                                                      <p className="text-sm font-normal text-gray">jeffrey@example.com</p>
                                                  </div>
          									</div>                                    
          								</div>
                                          <div className="p-2 bg-gray-100 rounder">
                                              <div className="mb-2 flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Applied Role</h6>
                                                  <span className="text-sm font-medium text-gray-900">Admin</span>
                                              </div>
                                              <div className="mb-2 flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Applied Date</h6>
                                                  <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                              </div>
                                              <div className="flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Status</h6>
                                                  <span className="text-xs font-medium badge bg-purple"> <i className="ti ti-point-filled"></i> New</span>
                                              </div>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-xl-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 flex justify-between items-start">
          									<div className="flex-shrink-0 flex items-center">
          										<a href="#" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
          											<img src="/assets/img/users/user-47.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
                                                  <div className="flex flex-col">
                                                      <div className="flex-wrap mb-1 flex">
                                                          <h6 className="me-1 text-base font-semibold"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">Joyce Golston</a></h6>
                                                          <span className="badge bg-primary-transparent">Cand-010</span>                                            
                                                      </div>                                        
                                                      <p className="text-sm font-normal text-gray">joyce@example.com</p>
                                                  </div>
          									</div>                                    
          								</div>
                                          <div className="p-2 bg-gray-100 rounder">
                                              <div className="mb-2 flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Applied Role</h6>
                                                  <span className="text-sm font-medium text-gray-900">Business Analyst</span>
                                              </div>
                                              <div className="mb-2 flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Applied Date</h6>
                                                  <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                              </div>
                                              <div className="flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Status</h6>
                                                  <span className="text-xs font-medium bg-green-600 badge"> <i className="ti ti-point-filled"></i> Hired</span>
                                              </div>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-xl-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 flex justify-between items-start">
          									<div className="flex-shrink-0 flex items-center">
          										<a href="#" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
          											<img src="/assets/img/users/user-49.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
                                                  <div className="flex flex-col">
                                                      <div className="flex-wrap mb-1 flex">
                                                          <h6 className="me-1 text-base font-semibold"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">Cedric Rosalez</a></h6>
                                                          <span className="badge bg-primary-transparent">Cand-011</span>                                            
                                                      </div>                                        
                                                      <p className="text-sm font-normal text-gray">cedric@example.com</p>
                                                  </div>
          									</div>                                    
          								</div>
                                          <div className="p-2 bg-gray-100 rounder">
                                              <div className="mb-2 flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Applied Role</h6>
                                                  <span className="text-sm font-medium text-gray-900">Financial Analyst</span>
                                              </div>
                                              <div className="mb-2 flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Applied Date</h6>
                                                  <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                              </div>
                                              <div className="flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Status</h6>
                                                  <span className="text-xs font-medium badge bg-purple"> <i className="ti ti-point-filled"></i> New</span>
                                              </div>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xxl-3 col-xl-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 flex justify-between items-start">
          									<div className="flex-shrink-0 flex items-center">
          										<a href="#" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
          											<img src="/assets/img/users/user-50.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
                                                  <div className="flex flex-col">
                                                      <div className="flex-wrap mb-1 flex">
                                                          <h6 className="me-1 text-base font-semibold"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">Lillie Diaz</a></h6>
                                                          <span className="badge bg-primary-transparent">Cand-012</span>                                            
                                                      </div>                                        
                                                      <p className="text-sm font-normal text-gray">lillie@example.com</p>
                                                  </div>
          									</div>                                    
          								</div>
                                          <div className="p-2 bg-gray-100 rounder">
                                              <div className="mb-2 flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Applied Role</h6>
                                                  <span className="text-sm font-medium text-gray-900">Receptionist</span>
                                              </div>
                                              <div className="mb-2 flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Applied Date</h6>
                                                  <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                              </div>
                                              <div className="flex items-center justify-between">
                                                  <h6 className="text-sm font-normal text-gray">Status</h6>
                                                  <span className="text-xs font-medium bg-red-600 badge"> <i className="ti ti-point-filled"></i> Rejected</span>
                                              </div>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<div className="col-md-12">
          						<div className="text-center mb-4">
          							<a href="#" className="btn btn-primary"><i className="me-1 ti ti-loader-3"></i>Load More</a>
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
