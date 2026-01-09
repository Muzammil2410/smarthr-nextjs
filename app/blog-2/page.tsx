import { MainWrapper } from "@/components/layout/main-wrapper";

export default function Blog2Page() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Blogs</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Content
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Blogs</li>
          							</ol>
          						</nav>
          					</div>
                              <div className="flex-wrap flex items-center my-xl-auto right-content">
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
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_blog" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Blog</a>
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
          							<h5>Blogs</h5>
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
                                              <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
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
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-body">
                                          <div className="mb-3 border-b">
                                              <div className="mb-3 row">
                                                  <div className="col-md-10">
                                                      <div className="flex items-center">
                                                          <div className="rounded me-3 avatar avatar-xxl">
                                                              <img src="/assets/img/blog-2/blog-01.jpg" className="rounded" alt="Img" />
                                                          </div>
                                                          <div>
                                                             <div className="mb-2 flex items-center">
                                                              <p className="me-2 mb-0"><i className="me-1 ti ti-calendar"></i>12 Sep 2024</p>
                                                              <span className="ms-2 badge badge-soft-info">Evlovution</span>
                                                             </div>
                                                              <p className="mb-2 font-medium text-gray-900">The Evolution of HRMS: From Manual to Digital</p>
                                                              <div className="flex items-center">
                                                                  <span className="me-2 avatar avatar-xs avatar-rounded">
                                                                      <img src="/assets/img/users/user-29.jpg" alt="Img" />
                                                                  </span>
                                                                  <p className="mb-0 text-gray">Gertrude Bowie</p>
                                                              </div>
                                                          </div>
                                                      </div>                                        
                                                  </div>
                                                  <div className="col-md-2">
                                                      <div className="flex justify-end">
                                                          <a href="#" className="me-2 text-gray" data-bs-toggle="modal" data-bs-target="#edit_blog"><i className="ti ti-edit"></i></a>
                                                          <a href="#" className="text-gray"><i className="ti ti-trash"></i></a>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>  
                                          <div className="items-center row">
                                              <div className="col-md-10">
                                                  <div className="flex items-center">
                                                      <div className="pe-4 border-r">
                                                          <h6>3000</h6>
                                                          <p className="text-xs">Likes</p>
                                                      </div>
                                                      <div className="px-4 border-r">
                                                          <h6>454</h6>
                                                          <p className="text-xs">Comments</p>
                                                      </div>
                                                      <div className="px-4 border-r">
                                                          <h6>102</h6>
                                                          <p className="text-xs">Share</p>
                                                      </div>
                                                      <div className="ps-4">
                                                          <h6>350</h6>
                                                          <p className="text-xs">Reviews</p>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="col-md-2">
                                                  <div className="flex justify-end">
                                                      <span className="badge badge-success"><i className="ti ti-point-filled"></i>Active</span>
                                                  </div>
                                              </div>
                                          </div>                             
          							</div>
          						</div>
          					</div>
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-body">
                                          <div className="mb-3 border-b">
                                              <div className="mb-3 row">
                                                  <div className="col-md-10">
                                                      <div className="flex items-center">
                                                          <div className="rounded me-3 avatar avatar-xxl">
                                                              <img src="/assets/img/blog-2/blog-02.jpg" className="rounded" alt="Img" />
                                                          </div>
                                                          <div>
                                                             <div className="mb-2 flex items-center">
                                                              <p className="me-2 mb-0"><i className="me-1 ti ti-calendar"></i>05 Oct 2024</p>
                                                              <span className="ms-2 badge badge-soft-info">Evlovution</span>
                                                             </div>
                                                              <p className="mb-2 font-medium text-gray-900">HRMS Implementation: A Step-by-Step Guide</p>
                                                              <div className="flex items-center">
                                                                  <span className="me-2 avatar avatar-xs avatar-rounded">
                                                                      <img src="/assets/img/users/user-01.jpg" alt="Img" />
                                                                  </span>
                                                                  <p className="mb-0 text-gray">Edward Marcus</p>
                                                              </div>
                                                          </div>
                                                      </div>                                        
                                                  </div>
                                                  <div className="col-md-2">
                                                      <div className="flex justify-end">
                                                          <a href="#" className="me-2 text-gray" data-bs-toggle="modal" data-bs-target="#edit_blog"><i className="ti ti-edit"></i></a>
                                                          <a href="#" className="text-gray"><i className="ti ti-trash"></i></a>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>  
                                          <div className="items-center row">
                                              <div className="col-md-10">
                                                  <div className="flex items-center">
                                                      <div className="pe-4 border-r">
                                                          <h6>3000</h6>
                                                          <p className="text-xs">Likes</p>
                                                      </div>
                                                      <div className="px-4 border-r">
                                                          <h6>454</h6>
                                                          <p className="text-xs">Comments</p>
                                                      </div>
                                                      <div className="px-4 border-r">
                                                          <h6>102</h6>
                                                          <p className="text-xs">Share</p>
                                                      </div>
                                                      <div className="ps-4">
                                                          <h6>350</h6>
                                                          <p className="text-xs">Reviews</p>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="col-md-2">
                                                  <div className="flex justify-end">
                                                      <span className="badge badge-success"><i className="ti ti-point-filled"></i>Active</span>
                                                  </div>
                                              </div>
                                          </div>                             
          							</div>
          						</div>
          					</div>
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-body">
                                          <div className="mb-3 border-b">
                                              <div className="mb-3 row">
                                                  <div className="col-md-10">
                                                      <div className="flex items-center">
                                                          <div className="rounded me-3 avatar avatar-xxl">
                                                              <img src="/assets/img/blog-2/blog-03.jpg" className="rounded" alt="Img" />
                                                          </div>
                                                          <div>
                                                             <div className="mb-2 flex items-center">
                                                              <p className="me-2 mb-0"><i className="me-1 ti ti-calendar"></i>18 Oct 2024</p>
                                                              <span className="ms-2 badge badge-soft-info">Security</span>
                                                             </div>
                                                              <p className="mb-2 font-medium text-gray-900">Data Security in HRMS: What Matters</p>
                                                              <div className="flex items-center">
                                                                  <span className="me-2 avatar avatar-xs avatar-rounded">
                                                                      <img src="/assets/img/users/user-05.jpg" alt="Img" />
                                                                  </span>
                                                                  <p className="mb-0 text-gray">Mark Phillips</p>
                                                              </div>
                                                          </div>
                                                      </div>                                        
                                                  </div>
                                                  <div className="col-md-2">
                                                      <div className="flex justify-end">
                                                          <a href="#" className="me-2 text-gray" data-bs-toggle="modal" data-bs-target="#edit_blog"><i className="ti ti-edit"></i></a>
                                                          <a href="#" className="text-gray"><i className="ti ti-trash"></i></a>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>  
                                          <div className="items-center row">
                                              <div className="col-md-10">
                                                  <div className="flex items-center">
                                                      <div className="pe-4 border-r">
                                                          <h6>3000</h6>
                                                          <p className="text-xs">Likes</p>
                                                      </div>
                                                      <div className="px-4 border-r">
                                                          <h6>454</h6>
                                                          <p className="text-xs">Comments</p>
                                                      </div>
                                                      <div className="px-4 border-r">
                                                          <h6>102</h6>
                                                          <p className="text-xs">Share</p>
                                                      </div>
                                                      <div className="ps-4">
                                                          <h6>350</h6>
                                                          <p className="text-xs">Reviews</p>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="col-md-2">
                                                  <div className="flex justify-end">
                                                      <span className="badge badge-success"><i className="ti ti-point-filled"></i>Active</span>
                                                  </div>
                                              </div>
                                          </div>                             
          							</div>
          						</div>
          					</div>
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-body">
                                          <div className="mb-3 border-b">
                                              <div className="mb-3 row">
                                                  <div className="col-md-10">
                                                      <div className="flex items-center">
                                                          <div className="rounded me-3 avatar avatar-xxl">
                                                              <img src="/assets/img/blog-2/blog-04.jpg" className="rounded" alt="Img" />
                                                          </div>
                                                          <div>
                                                             <div className="mb-2 flex items-center">
                                                              <p className="me-2 mb-0"><i className="me-1 ti ti-calendar"></i>27 Oct 2024</p>
                                                              <span className="ms-2 badge badge-soft-info">Recruitment</span>
                                                             </div>
                                                              <p className="mb-2 font-medium text-gray-900">Improving Recruitment with HRMS</p>
                                                              <div className="flex items-center">
                                                                  <span className="me-2 avatar avatar-xs avatar-rounded">
                                                                      <img src="/assets/img/users/user-22.jpg" alt="Img" />
                                                                  </span>
                                                                  <p className="mb-0 text-gray">Nidia Hale</p>
                                                              </div>
                                                          </div>
                                                      </div>                                        
                                                  </div>
                                                  <div className="col-md-2">
                                                      <div className="flex justify-end">
                                                          <a href="#" className="me-2 text-gray" data-bs-toggle="modal" data-bs-target="#edit_blog"><i className="ti ti-edit"></i></a>
                                                          <a href="#" className="text-gray"><i className="ti ti-trash"></i></a>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>  
                                          <div className="items-center row">
                                              <div className="col-md-10">
                                                  <div className="flex items-center">
                                                      <div className="pe-4 border-r">
                                                          <h6>3000</h6>
                                                          <p className="text-xs">Likes</p>
                                                      </div>
                                                      <div className="px-4 border-r">
                                                          <h6>454</h6>
                                                          <p className="text-xs">Comments</p>
                                                      </div>
                                                      <div className="px-4 border-r">
                                                          <h6>102</h6>
                                                          <p className="text-xs">Share</p>
                                                      </div>
                                                      <div className="ps-4">
                                                          <h6>350</h6>
                                                          <p className="text-xs">Reviews</p>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="col-md-2">
                                                  <div className="flex justify-end">
                                                      <span className="badge badge-success"><i className="ti ti-point-filled"></i>Active</span>
                                                  </div>
                                              </div>
                                          </div>                             
          							</div>
          						</div>
          					</div>
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-body">
                                          <div className="mb-3 border-b">
                                              <div className="mb-3 row">
                                                  <div className="col-md-10">
                                                      <div className="flex items-center">
                                                          <div className="rounded me-3 avatar avatar-xxl">
                                                              <img src="/assets/img/blog-2/blog-05.jpg" className="rounded" alt="Img" />
                                                          </div>
                                                          <div>
                                                             <div className="mb-2 flex items-center">
                                                              <p className="me-2 mb-0"><i className="me-1 ti ti-calendar"></i>08 Nov 2024</p>
                                                              <span className="ms-2 badge badge-soft-info">Implementation</span>
                                                             </div>
                                                              <p className="mb-2 font-medium text-gray-900">Impact of HRMS on Company Culture</p>
                                                              <div className="flex items-center">
                                                                  <span className="me-2 avatar avatar-xs avatar-rounded">
                                                                      <img src="/assets/img/users/user-35.jpg" alt="Img" />
                                                                  </span>
                                                                  <p className="mb-0 text-gray">Rebecca Dale</p>
                                                              </div>
                                                          </div>
                                                      </div>                                        
                                                  </div>
                                                  <div className="col-md-2">
                                                      <div className="flex justify-end">
                                                          <a href="#" className="me-2 text-gray" data-bs-toggle="modal" data-bs-target="#edit_blog"><i className="ti ti-edit"></i></a>
                                                          <a href="#" className="text-gray"><i className="ti ti-trash"></i></a>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>  
                                          <div className="items-center row">
                                              <div className="col-md-10">
                                                  <div className="flex items-center">
                                                      <div className="pe-4 border-r">
                                                          <h6>3000</h6>
                                                          <p className="text-xs">Likes</p>
                                                      </div>
                                                      <div className="px-4 border-r">
                                                          <h6>454</h6>
                                                          <p className="text-xs">Comments</p>
                                                      </div>
                                                      <div className="px-4 border-r">
                                                          <h6>102</h6>
                                                          <p className="text-xs">Share</p>
                                                      </div>
                                                      <div className="ps-4">
                                                          <h6>350</h6>
                                                          <p className="text-xs">Reviews</p>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="col-md-2">
                                                  <div className="flex justify-end">
                                                      <span className="badge badge-success"><i className="ti ti-point-filled"></i>Active</span>
                                                  </div>
                                              </div>
                                          </div>                             
          							</div>
          						</div>
          					</div>
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-body">
                                          <div className="mb-3 border-b">
                                              <div className="mb-3 row">
                                                  <div className="col-md-10">
                                                      <div className="flex items-center">
                                                          <div className="rounded me-3 avatar avatar-xxl">
                                                              <img src="/assets/img/blog-2/blog-06.jpg" className="rounded" alt="Img" />
                                                          </div>
                                                          <div>
                                                             <div className="mb-2 flex items-center">
                                                              <p className="me-2 mb-0"><i className="me-1 ti ti-calendar"></i>17 Nov 2024</p>
                                                              <span className="ms-2 badge badge-soft-info">Implementation</span>
                                                             </div>
                                                              <p className="mb-2 font-medium text-gray-900">Key Benefits of Implementing HRMS</p>
                                                              <div className="flex items-center">
                                                                  <span className="me-2 avatar avatar-xs avatar-rounded">
                                                                      <img src="/assets/img/users/user-52.jpg" alt="Img" />
                                                                  </span>
                                                                  <p className="mb-0 text-gray">Jimmy Johnson</p>
                                                              </div>
                                                          </div>
                                                      </div>                                        
                                                  </div>
                                                  <div className="col-md-2">
                                                      <div className="flex justify-end">
                                                          <a href="#" className="me-2 text-gray" data-bs-toggle="modal" data-bs-target="#edit_blog"><i className="ti ti-edit"></i></a>
                                                          <a href="#" className="text-gray"><i className="ti ti-trash"></i></a>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>  
                                          <div className="items-center row">
                                              <div className="col-md-10">
                                                  <div className="flex items-center">
                                                      <div className="pe-4 border-r">
                                                          <h6>3000</h6>
                                                          <p className="text-xs">Likes</p>
                                                      </div>
                                                      <div className="px-4 border-r">
                                                          <h6>454</h6>
                                                          <p className="text-xs">Comments</p>
                                                      </div>
                                                      <div className="px-4 border-r">
                                                          <h6>102</h6>
                                                          <p className="text-xs">Share</p>
                                                      </div>
                                                      <div className="ps-4">
                                                          <h6>350</h6>
                                                          <p className="text-xs">Reviews</p>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="col-md-2">
                                                  <div className="flex justify-end">
                                                      <span className="badge badge-success"><i className="ti ti-point-filled"></i>Active</span>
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
