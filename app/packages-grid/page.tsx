import { MainWrapper } from "@/components/layout/main-wrapper";

export default function PackagesGridPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Packages</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Superadmin
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Packages List</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="me-2 mb-2">
          							<div className="border bg-white rounded p-1 me-2 flex items-center icon-list">
          								<a href="/packages" className="me-1 btn btn-icon btn-sm"><i className="ti ti-list-tree"></i></a>
          								<a href="/packages-grid" className="text-white bg-primary btn btn-icon btn-sm active"><i className="ti ti-layout-grid"></i></a>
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
          						<div className="mb-2">
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_plans" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Plan</a>
          						</div>
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				
          
          				<div className="row">
          
          					
          					<div className="flex col-lg-3 col-md-6">
          						<div className="flex-1 card">
          							<div className="flex items-center justify-between card-body">
          								<div className="overflow-hidden flex items-center">
          									<div>
          										<p className="mb-1 text-xs font-medium truncate">Total Plans</p>
          										<h4>08</h4>
          									</div>
          								</div>
          								<div>                                    
          									<span className="flex-shrink-0 bg-primary avatar avatar-lg">
          										<i className="text-base ti ti-box"></i>
          									</span>
                                          </div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="flex col-lg-3 col-md-6">
          						<div className="flex-1 card">
          							<div className="flex items-center justify-between card-body">
          								<div className="overflow-hidden flex items-center">									
          									<div>
          										<p className="mb-1 text-xs font-medium truncate">Active Plans</p>
          										<h4>08</h4>
          									</div>
          								</div>
          								<div>
                                              <span className="flex-shrink-0 bg-green-600 avatar avatar-lg">
          										<i className="text-base ti ti-activity-heartbeat"></i>
          									</span>
                                          </div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="flex col-lg-3 col-md-6">
          						<div className="flex-1 card">
          							<div className="flex items-center justify-between card-body">
          								<div className="overflow-hidden flex items-center">
          									<div>
          										<p className="mb-1 text-xs font-medium truncate">Inactive Plans</p>
          										<h4>0</h4>
          									</div>
          								</div>
          								<div>                                    
          									<span className="flex-shrink-0 bg-red-600 avatar avatar-lg">
          										<i className="text-base ti ti-player-pause"></i>
          									</span>
                                          </div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="flex col-lg-3 col-md-6">
          						<div className="flex-1 card">
          							<div className="flex items-center justify-between card-body">
          								<div className="overflow-hidden flex items-center">									
          									<div>
          										<p className="mb-1 text-xs font-medium truncate">No of Plan Types</p>
          										<h4>02</h4>
          									</div>
          								</div>
          								<div>
                                              <span className="flex-shrink-0 avatar avatar-lg bg-skyblue">
          										<i className="text-base ti ti-mask"></i>
          									</span>
                                          </div>
          							</div>
          						</div>
          					</div>
          					
          
          				</div>
          
                          <div className="card">
          					<div className="p-3 card-body">
          						<div className="flex items-center justify-between">
          							<h5>Plans List</h5>
                                      <div className="flex-wrap flex items-center my-xl-auto right-content row-gap-3">
                                          <div className="me-3 dropdown">
                                              <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                  Select Plan
                                              </a>
                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                  <li>
                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item">Basic</a>
                                                  </li>
                                                  <li>
                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item">Advanced</a>
                                                  </li>
                                                  <li>
                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item">Premium</a>
                                                  </li>
                                                  <li>
                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item">Enterprise</a>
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
          
          				<div className="card">					
          					<div className="card-body">
          						<div className="mb-4 flex justify-center items-center">
                                      <p className="mb-0 me-2">Monthly</p>
                                      <div className="form-check form-switch">
                                          <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />
                                      </div>
                                      <p>Yearly</p>
                                  </div>
                                  <div className="justify-center row">
                                      <div className="flex col-lg-3 col-md-6 col-sm-12">
                                          <div className="flex-1 card">
                                              <div className="card-body">
                                                  <div className="card">
                                                      <div className="card-body">
                                                          <h4>Basic</h4>
                                                          <h1>$50<span className="text-sm font-normal text-gray">/monthly</span></h1>
                                                      </div>
                                                  </div>
                                                  <div className="rounded mb-3 bg-gray-100 pricing-content">
                                                      <div className="price-hdr">
                                                          <h6 className="text-sm font-medium w-full text-gray">Features Includes</h6>
                                                      </div>
                                                      <div>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>10 Employees</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>50 Projects</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>50 Clients</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>50 GB Storage</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-red-600 ti ti-circle-x-filled"></i>Voice & Video Chat</span>
                                                          <span className="text-gray-900 flex items-center"><i className="me-2 text-red-600 ti ti-circle-x-filled"></i>CRM</span>
                                                      </div>
                                                  </div>
                                                  <a href="#" className="w-full btn btn-dark">Choose Plan</a>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="flex col-lg-3 col-md-6 col-sm-12">
                                          <div className="flex-1 card">
                                              <div className="card-body">
                                                  <div className="card">
                                                      <div className="card-body">
                                                          <h4>Advanced</h4>
                                                          <h1>$200<span className="text-sm font-normal text-gray">/monthly</span></h1>
                                                      </div>
                                                  </div>
                                                  <div className="rounded mb-3 bg-gray-100 pricing-content">
                                                      <div className="price-hdr">
                                                          <h6 className="text-sm font-medium w-full text-gray">Features Includes</h6>
                                                      </div>
                                                      <div>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>50 Employees</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>100 Projects</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>100 Clients</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>50 GB Storage</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>Voice & Video Chat</span>
                                                          <span className="text-gray-900 flex items-center"><i className="me-2 text-red-600 ti ti-circle-x-filled"></i>CRM</span>
                                                      </div>
                                                  </div>
                                                  <a href="#" className="w-full btn btn-dark">Choose Plan</a>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="flex col-lg-3 col-md-6 col-sm-12">
                                          <div className="flex-1 card">
                                              <div className="card-body">
                                                  <div className="card">
                                                      <div className="card-body">
                                                          <h4>Premium</h4>
                                                          <h1>$300<span className="text-sm font-normal text-gray">/monthly</span></h1>
                                                      </div>
                                                  </div>
                                                  <div className="rounded mb-3 bg-gray-100 pricing-content">
                                                      <div className="price-hdr">
                                                          <h6 className="text-sm font-medium w-full text-gray">Features Includes</h6>
                                                      </div>
                                                      <div>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>100 Employees</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>200 Projects</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>100 Clients</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>100 GB Storage</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>Voice & Video Chat</span>
                                                          <span className="text-gray-900 flex items-center"><i className="me-2 text-red-600 ti ti-circle-x-filled"></i>CRM</span>
                                                      </div>
                                                  </div>
                                                  <a href="#" className="w-full btn btn-dark">Choose Plan</a>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="flex col-lg-3 col-md-6 col-sm-12">
                                          <div className="flex-1 card">
                                              <div className="card-body">
                                                  <div className="card">
                                                      <div className="card-body">
                                                          <h4>Enterprise</h4>
                                                          <h1>$400<span className="text-sm font-normal text-gray">/monthly</span></h1>
                                                      </div>
                                                  </div>
                                                  <div className="rounded mb-3 bg-gray-100 pricing-content">
                                                      <div className="price-hdr">
                                                          <h6 className="text-sm font-medium w-full text-gray">Features Includes</h6>
                                                      </div>
                                                      <div>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>Unlimited Employees</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>Unlimited Clients</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>Unlimited Projects</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>Unlimited Storage</span>
                                                          <span className="mb-3 text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>Voice & Video Chat</span>
                                                          <span className="text-gray-900 flex items-center"><i className="me-2 text-green-600 ti ti-discount-check-filled"></i>CRM</span>
                                                      </div>
                                                  </div>
                                                  <a href="#" className="w-full btn btn-dark">Choose Plan</a>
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
