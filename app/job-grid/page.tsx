import { MainWrapper } from "@/components/layout/main-wrapper";

export default function JobGridPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Jobs</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Administration
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Jobs</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="me-2 mb-2">
          							<div className="border bg-white rounded p-1 me-2 flex items-center icon-list">
          								<a href="/job-list" className="me-1 btn btn-icon btn-sm"><i className="ti ti-list-tree"></i></a>
          								<a href="/job-grid" className="text-white bg-primary btn btn-icon btn-sm active"><i className="ti ti-layout-grid"></i></a>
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
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_post" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Post Job</a>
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
          						<div className="flex items-center justify-between">
          							<h5>Job Grid</h5>
                                      <div className="flex-wrap flex items-center my-xl-auto right-content row-gap-3">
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
                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item">Senior IOS Developer</a>
                                                  </li>
                                                  <li>
                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item">Junior PHP Developer</a>
                                                  </li>
                                                  <li>
                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item">Network Engineer</a>
                                                  </li>
                                              </ul>
                                          </div>
                                          <div className="me-3 dropdown">
                                              <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                  Status
                                              </a>
                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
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
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="bg-gray-100 card">
                                              <div className="p-3 card-body">
                                                  <div className="flex items-center">
                                                      <a href="#" className="me-2">
                                                          <span className="avatar avatar-lg bg-gray"><img src="/assets/img/icons/apple.svg" className="w-auto h-auto" alt="icon" /></span>
          											</a>
                                                      <div>
                                                          <h6 className="mb-1 font-medium truncate"><a href="#">Senior IOS Developer</a></h6>
                                                          <p className="text-xs font-normal text-gray">25 Applicants</p>
                                                      </div>
                                             	 	</div>
                                              </div>
          								</div>
          								<div className="mb-3 flex flex-col">
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-map-pin-check text-gray-5"></i>
          										New York, USA
          									</p>
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-currency-dollar text-gray-5"></i>
          										30, 000 - 35, 000 / month
          									</p>
          									<p className="text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-briefcase text-gray-5"></i>
          										2 years of experience
          									</p>
                                             
          								</div>
                                          <div className="mb-3">
                                              <span className="me-2 badge badge-pink-transparent">Full Time</span>
                                              <span className="badge bg-secondary-transparent">Expert</span>
                                          </div>
                                          <div className="mb-2 progress progress-xs">
          									<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 30%"></div>
          								</div>
                                          <div>
                                              <p className="text-xs font-normal text-gray">10 of 25 filled</p>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="bg-gray-100 card">
                                              <div className="p-3 card-body">
                                                  <div className="flex items-center">
                                                      <a href="#" className="me-2">
                                                          <span className="avatar avatar-lg bg-gray"><img src="/assets/img/icons/php.svg" className="w-auto h-auto" alt="icon" /></span></a>
                                                      <div>
                                                          <h6 className="mb-1 font-medium truncate"><a href="#">Junior PHP Developer</a></h6>
                                                          <p className="text-xs font-normal text-gray">25 Applicants</p>
                                                      </div>
                                              	</div>
                                              </div>
          								</div>
          								<div className="mb-3 flex flex-col">
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-map-pin-check text-gray-5"></i>
          										Los Angeles, USA
          									</p>
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-currency-dollar text-gray-5"></i>
          										20, 000 - 25, 000 / month
          									</p>
          									<p className="text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-briefcase text-gray-5"></i>
          										4 years of experience
          									</p>
                                             
          								</div>
                                          <div className="mb-3">
                                              <span className="me-2 badge badge-pink-transparent">Full Time</span>
                                              <span className="badge bg-secondary-transparent">Expert</span>
                                          </div>
                                          <div className="mb-2 progress progress-xs">
          									<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 30%"></div>
          								</div>
                                          <div>
                                              <p className="text-xs font-normal text-gray">10 of 25 filled</p>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="bg-gray-100 card">
                                              <div className="p-3 card-body">
                                                  <div className="flex items-center">
                                                      <a href="#" className="me-2">
                                                          <span className="avatar avatar-lg bg-gray"><img src="/assets/img/icons/black.svg" className="w-auto h-auto" alt="icon" /></span></a>
                                                      <div>
                                                          <h6 className="mb-1 font-medium truncate"><a href="#">Network Engineer</a></h6>
                                                          <p className="text-xs font-normal text-gray">25 Applicants</p>
                                                      </div>
                                              	</div>
                                              </div>
          								</div>
          								<div className="mb-3 flex flex-col">
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-map-pin-check text-gray-5"></i>
          										Bristol, UK
          									</p>
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-currency-dollar text-gray-5"></i>
          										30, 000 - 35, 000 / month
          									</p>
          									<p className="text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-briefcase text-gray-5"></i>
          										1 year of experience
          									</p>
                                             
          								</div>
                                          <div className="mb-3">
                                              <span className="me-2 badge badge-pink-transparent">Full Time</span>
                                              <span className="badge bg-secondary-transparent">Expert</span>
                                          </div>
                                          <div className="mb-2 progress progress-xs">
          									<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 30%"></div>
          								</div>
                                          <div>
                                              <p className="text-xs font-normal text-gray">10 of 25 filled</p>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="bg-gray-100 card">
                                              <div className="p-3 card-body">
                                                  <div className="flex items-center">
                                                      <a href="#" className="me-2">
                                                          <span className="avatar avatar-lg bg-gray"><img src="/assets/img/icons/react.svg" className="w-auto h-auto" alt="icon" /></span></a>
                                                      <div>
                                                          <h6 className="mb-1 font-medium truncate"><a href="#">React Developer </a></h6>
                                                          <p className="text-xs font-normal text-gray">25 Applicants</p>
                                                      </div>
                                              	</div>
                                              </div>
          								</div>
          								<div className="mb-3 flex flex-col">
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-map-pin-check text-gray-5"></i>
          										Birmingham, UK
          									</p>
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-currency-dollar text-gray-5"></i>
          										28, 000 - 32, 000 / month
          									</p>
          									<p className="text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-briefcase text-gray-5"></i>
          										3 years of experience
          									</p>
                                             
          								</div>
                                          <div className="mb-3">
                                              <span className="me-2 badge badge-pink-transparent">Full Time</span>
                                              <span className="badge bg-secondary-transparent">Expert</span>
                                          </div>
                                          <div className="mb-2 progress progress-xs">
          									<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 30%"></div>
          								</div>
                                          <div>
                                              <p className="text-xs font-normal text-gray">10 of 25 filled</p>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="bg-gray-100 card">
                                              <div className="p-3 card-body">
                                                  <div className="flex items-center">
                                                      <a href="#" className="me-2">
                                                          <span className="avatar avatar-lg bg-gray"><img src="/assets/img/icons/laravel.svg" className="w-auto h-auto" alt="icon" /></span></a>
                                                      <div>
                                                          <h6 className="mb-1 font-medium truncate"><a href="#">Laravel Developer</a></h6>
                                                          <p className="text-xs font-normal text-gray">25 Applicants</p>
                                                      </div>
                                              	</div>
                                              </div>
          								</div>
          								<div className="mb-3 flex flex-col">
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-map-pin-check text-gray-5"></i>
          										Washington, USA
          									</p>
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-currency-dollar text-gray-5"></i>
          										32, 000 - 36, 000 / month
          									</p>
          									<p className="text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-briefcase text-gray-5"></i>
          										1 years of experience
          									</p>
                                             
          								</div>
                                          <div className="mb-3">
                                              <span className="me-2 badge badge-pink-transparent">Full Time</span>
                                              <span className="badge bg-secondary-transparent">Expert</span>
                                          </div>
                                          <div className="mb-2 progress progress-xs">
          									<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 30%"></div>
          								</div>
                                          <div>
                                              <p className="text-xs font-normal text-gray">10 of 25 filled</p>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="bg-gray-100 card">
                                              <div className="p-3 card-body">
                                                  <div className="flex items-center">
                                                      <a href="#" className="me-2">
                                                          <span className="avatar avatar-lg bg-gray"><img src="/assets/img/icons/devops.svg" className="w-auto h-auto" alt="icon" /></span></a>
                                                      <div>
                                                          <h6 className="mb-1 font-medium truncate"><a href="#">DevOps Engineer</a></h6>
                                                          <p className="text-xs font-normal text-gray">25 Applicants</p>
                                                      </div>
                                              	</div>
                                              </div>
          								</div>
          								<div className="mb-3 flex flex-col">
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-map-pin-check text-gray-5"></i>
          										Coventry, UK
          									</p>
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-currency-dollar text-gray-5"></i>
          										25, 000 - 35, 000 / month
          									</p>
          									<p className="text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-briefcase text-gray-5"></i>
          										6 years of experience
          									</p>
                                             
          								</div>
                                          <div className="mb-3">
                                              <span className="me-2 badge badge-pink-transparent">Full Time</span>
                                              <span className="badge bg-secondary-transparent">Expert</span>
                                          </div>
                                          <div className="mb-2 progress progress-xs">
          									<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 30%"></div>
          								</div>
                                          <div>
                                              <p className="text-xs font-normal text-gray">10 of 25 filled</p>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="bg-gray-100 card">
                                              <div className="p-3 card-body">
                                                  <div className="flex items-center">
                                                      <a href="#" className="me-2">
                                                          <span className="avatar avatar-lg bg-gray"><img src="/assets/img/icons/android.svg" className="w-auto h-auto" alt="icon" /></span></a>
                                                      <div>
                                                          <h6 className="mb-1 font-medium truncate"><a href="#">Android Developer</a></h6>
                                                          <p className="text-xs font-normal text-gray">25 Applicants</p>
                                                      </div>
                                                  </div>
                                              </div>
          								</div>
          								<div className="mb-3 flex flex-col">
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-map-pin-check text-gray-5"></i>
          										Chicago, USA
          									</p>
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-currency-dollar text-gray-5"></i>
          										28, 000 - 32, 000 / month
          									</p>
          									<p className="text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-briefcase text-gray-5"></i>
          										5 years of experience
          									</p>
                                             
          								</div>
                                          <div className="mb-3">
                                              <span className="me-2 badge badge-pink-transparent">Full Time</span>
                                              <span className="badge bg-secondary-transparent">Expert</span>
                                          </div>
                                          <div className="mb-2 progress progress-xs">
          									<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 30%"></div>
          								</div>
                                          <div>
                                              <p className="text-xs font-normal text-gray">10 of 25 filled</p>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="bg-gray-100 card">
                                              <div className="p-3 card-body">
                                                  <div className="flex items-center">
                                                      <a href="#" className="me-2">
                                                          <span className="avatar avatar-lg bg-gray"><img src="/assets/img/icons/html.svg" className="w-auto h-auto" alt="icon" /></span></a>
                                                      <div>
                                                          <h6 className="mb-1 font-medium truncate"><a href="#">HTML Developer</a></h6>
                                                          <p className="text-xs font-normal text-gray">25 Applicants</p>
                                                      </div>
                                              	</div>
                                              </div>
          								</div>
          								<div className="mb-3 flex flex-col">
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-map-pin-check text-gray-5"></i>
          										Carlisle, UK
          									</p>
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-currency-dollar text-gray-5"></i>
          										25, 000 - 28, 000 / month
          									</p>
          									<p className="text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-briefcase text-gray-5"></i>
          										3 years of experience
          									</p>
                                             
          								</div>
                                          <div className="mb-3">
                                              <span className="me-2 badge badge-pink-transparent">Full Time</span>
                                              <span className="badge bg-secondary-transparent">Expert</span>
                                          </div>
                                          <div className="mb-2 progress progress-xs">
          									<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 30%"></div>
          								</div>
                                          <div>
                                              <p className="text-xs font-normal text-gray">10 of 25 filled</p>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="bg-gray-100 card">
                                              <div className="p-3 card-body">
                                                  <div className="flex items-center">
                                                      <a href="#" className="me-2">
                                                          <span className="avatar avatar-lg bg-gray"><img src="/assets/img/icons/ui.svg" className="w-auto h-auto" alt="icon" /></span></a>
                                                      <div>
                                                          <h6 className="mb-1 font-medium truncate"><a href="#">UI/UX Designer</a></h6>
                                                          <p className="text-xs font-normal text-gray">25 Applicants</p>
                                                      </div>
                                              	</div>
                                              </div>
          								</div>
          								<div className="mb-3 flex flex-col">
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-map-pin-check text-gray-5"></i>
          										UI/UX Designer
          									</p>
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-currency-dollar text-gray-5"></i>
          										20, 000 - 25, 000 / month
          									</p>
          									<p className="text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-briefcase text-gray-5"></i>
          										4 years of experience
          									</p>
                                             
          								</div>
                                          <div className="mb-3">
                                              <span className="me-2 badge badge-pink-transparent">Full Time</span>
                                              <span className="badge bg-secondary-transparent">Expert</span>
                                          </div>
                                          <div className="mb-2 progress progress-xs">
          									<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 30%"></div>
          								</div>
                                          <div>
                                              <p className="text-xs font-normal text-gray">10 of 25 filled</p>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="bg-gray-100 card">
                                              <div className="p-3 card-body">
                                                  <div className="flex items-center">
                                                      <a href="#" className="me-2">
                                                          <span className="avatar avatar-lg bg-gray"><img src="/assets/img/icons/grafic.svg" className="w-auto h-auto" alt="icon" /></span></a>
                                                      <div>
                                                          <h6 className="mb-1 font-medium truncate"><a href="#">Senior IOS Developer</a></h6>
                                                          <p className="text-xs font-normal text-gray">25 Applicants</p>
                                                      </div>
                                              	</div>
                                              </div>
          								</div>
          								<div className="mb-3 flex flex-col">
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-map-pin-check text-gray-5"></i>
          										San Diego, USA
          									</p>
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-currency-dollar text-gray-5"></i>
          										22, 000 - 28, 000 / month
          									</p>
          									<p className="text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-briefcase text-gray-5"></i>
          										3 years of experience
          									</p>
                                             
          								</div>
                                          <div className="mb-3">
                                              <span className="me-2 badge badge-pink-transparent">Full Time</span>
                                              <span className="badge bg-secondary-transparent">Expert</span>
                                          </div>
                                          <div className="mb-2 progress progress-xs">
          									<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 30%"></div>
          								</div>
                                          <div>
                                              <p className="text-xs font-normal text-gray">10 of 25 filled</p>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="bg-gray-100 card">
                                              <div className="p-3 card-body">
                                                  <div className="flex items-center">
                                                      <a href="#" className="me-2">
                                                          <span className="avatar avatar-lg bg-gray"><img src="/assets/img/icons/angular.svg" className="w-auto h-auto" alt="icon" /></span></a>
                                                      <div>
                                                          <h6 className="mb-1 font-medium truncate"><a href="#">Angular Developer</a></h6>
                                                          <p className="text-xs font-normal text-gray">25 Applicants</p>
                                                      </div>
                                              	</div>
                                              </div>
          								</div>
          								<div className="mb-3 flex flex-col">
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-map-pin-check text-gray-5"></i>
          										Sheffield, UK
          									</p>
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-currency-dollar text-gray-5"></i>
          										28, 000 - 30, 000 / month
          									</p>
          									<p className="text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-briefcase text-gray-5"></i>
          										2 years of experience
          									</p>
                                             
          								</div>
                                          <div className="mb-3">
                                              <span className="me-2 badge badge-pink-transparent">Full Time</span>
                                              <span className="badge bg-secondary-transparent">Expert</span>
                                          </div>
                                          <div className="mb-2 progress progress-xs">
          									<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 30%"></div>
          								</div>
                                          <div>
                                              <p className="text-xs font-normal text-gray">10 of 25 filled</p>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="bg-gray-100 card">
                                              <div className="p-3 card-body">
                                                  <div className="flex items-center">
                                                      <a href="#" className="me-2">
                                                          <span className="avatar avatar-lg bg-gray-100"><img src="/assets/img/icons/nodejs.svg" className="w-auto h-auto" alt="icon" /></span></a>
                                                      <div>
                                                          <h6 className="mb-1 font-medium truncate"><a href="#">Node js Developer</a></h6>
                                                          <p className="text-xs font-normal text-gray">25 Applicants</p>
                                                      </div>
                                              	</div>
                                              </div>
          								</div>
          								<div className="mb-3 flex flex-col">
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-map-pin-check text-gray-5"></i>
          										Boston, USA
          									</p>
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-currency-dollar text-gray-5"></i>
          										25, 000 - 28, 000 / month
          									</p>
          									<p className="text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-briefcase text-gray-5"></i>
          										3 years of experience
          									</p>
                                             
          								</div>
                                          <div className="mb-3">
                                              <span className="me-2 badge badge-pink-transparent">Full Time</span>
                                              <span className="badge bg-secondary-transparent">Expert</span>
                                          </div>
                                          <div className="mb-2 progress progress-xs">
          									<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 30%"></div>
          								</div>
                                          <div>
                                              <p className="text-xs font-normal text-gray">10 of 25 filled</p>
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
