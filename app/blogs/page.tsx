import { MainWrapper } from "@/components/layout/main-wrapper";

export default function BlogsPage() {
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
          						<div className="flex-wrap flex items-center justify-between row-gap-3">
          							<h5>Blogs </h5>
          							<div className="flex-wrap flex items-center my-xl-auto right-content row-gap-3">
                                          <div className="me-3">
                                              <div className="relative input-icon-end">
                                                  <input type="text" className="form-control date-range bookingrange" placeholder="dd/mm/yyyy - dd/mm/yyyy" />
                                                  <span className="input-icon-addon">
                                                      <i className="ti ti-chevron-down"></i>
                                                  </span>
                                              </div>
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
                                              </ul>
                                          </div>
                                      </div>
          						</div>
          					</div>
          				</div>
          
          				<div className="justify-center row">
                              <div className="col-xxl-4 col-md-6">
                                  <div className="card">
                                      <div className="card-body">
                                          <div className="mb-3 w-full relative img-sec">
                                              <a href="/blog-categories"><img src="/assets/img/blogs/blog-01.jpg" className="rounded w-full img-fluid" alt="img" /></a>
                                              <div className="">
                                                  <a href="/blog-categories" className="text-xs font-medium trend-tag badge bg-info-transparent">Evlovution</a>
                                                  <span className="badge badge-success dot-icon"><i className="ti ti-point-filled"></i> Active</span>
                                              </div>
                                          </div>   
                                          <div className="mb-3 flex items-center justify-between">
                                              <div className="flex items-center">
                                                  <span className="me-2 flex items-center"><i className="me-1 ti ti-calendar"></i> 05 Oct 2024</span>
                                                  <a href="javascript:void(0);" className="me-2 text-sm font-normal ps-2 border-l truncate link-default"><img src="/assets/img/users/user-02.jpg" className="me-2 flex-shrink-0 rounded-full avatar avatar-xs" alt="Img" />Gertrude Bowie</a>
                                              </div>
                                              <div className="flex items-center">
                                                  <a href="#" className="me-2 link-default" data-bs-toggle="modal" data-bs-target="#edit_blog"><i className="ti ti-edit"></i></a>
                                                  <a href="#" className="link-default" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
                                              </div>
                                          </div>
                                          <div className="mb-3 border-b">
                                              <h5 className="mb-3">
                                                  <a href="/blog-categories" className="text-base font-medium truncate">The Evolution of HRMS: Manual to Digital</a>
                                              </h5>                                   
                                          </div>   
                                          <div className="text-center flex items-center justify-between">
                                              <div className="me-3">
                                                  <h6 className="text-sm font-medium">3000</h6>
                                                  <span className="text-xs font-normal">Likes</span>
                                              </div>
                                              <div className="me-3 ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">454</h6>
                                                  <span className="text-xs font-normal">Comments</span>
                                              </div>
                                              <div className="me-3 ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">102</h6>
                                                  <span className="text-xs font-normal">Share</span>
                                              </div>
                                              <div className="ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">350</h6>
                                                  <span className="text-xs font-normal">Reviews</span>
                                              </div>
                                          </div>                          
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xxl-4 col-md-6">
                                  <div className="card">
                                      <div className="card-body">
                                          <div className="mb-3 w-full relative img-sec">
                                              <a href="/blog-categories"><img src="/assets/img/blogs/blog-02.jpg" className="rounded w-full img-fluid" alt="img" /></a>
                                              <div className="">
                                                  <a href="/blog-categories" className="text-xs font-medium trend-tag badge bg-info-transparent">Guide</a>
                                                  <span className="badge badge-success dot-icon"><i className="ti ti-point-filled"></i> Active</span>
                                              </div>
                                          </div>   
                                          <div className="mb-3 flex items-center justify-between">
                                              <div className="flex items-center">
                                                  <span className="me-2 flex items-center"><i className="me-1 ti ti-calendar"></i> 05 Oct 2024</span>
                                                  <a href="javascript:void(0);" className="me-2 text-sm font-normal ps-2 border-l truncate link-default"><img src="/assets/img/users/user-03.jpg" className="me-2 flex-shrink-0 rounded-full avatar avatar-xs" alt="Img" />Edward Marcus</a>
                                              </div>
                                              <div className="flex items-center">
                                                 <a href="#" className="me-2 link-default" data-bs-toggle="modal" data-bs-target="#edit_blog"><i className="ti ti-edit"></i></a>
                                                   <a href="#" className="link-default" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
                                              </div>
                                          </div>
                                          <div className="mb-3 border-b">
                                              <h5 className="mb-3">
                                                  <a href="/blog-categories" className="text-base font-medium truncate">HRMS Implementation: Step-by-Step Guide</a>
                                              </h5>                                   
                                          </div>   
                                          <div className="text-center flex items-center justify-between">
                                              <div className="me-3">
                                                  <h6 className="text-sm font-medium">2458</h6>
                                                  <span className="text-xs font-normal">Likes</span>
                                              </div>
                                              <div className="me-3 ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">524</h6>
                                                  <span className="text-xs font-normal">Comments</span>
                                              </div>
                                              <div className="me-3 ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">248</h6>
                                                  <span className="text-xs font-normal">Share</span>
                                              </div>
                                              <div className="ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">450</h6>
                                                  <span className="text-xs font-normal">Reviews</span>
                                              </div>
                                          </div>                          
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xxl-4 col-md-6">
                                  <div className="card">
                                      <div className="card-body">
                                          <div className="mb-3 w-full relative img-sec">
                                              <a href="/blog-categories"><img src="/assets/img/blogs/blog-03.jpg" className="rounded w-full img-fluid" alt="img" /></a>
                                              <div className="">
                                                  <a href="/blog-categories" className="text-xs font-medium trend-tag badge bg-info-transparent">Security</a>
                                                  <span className="badge badge-success dot-icon"><i className="ti ti-point-filled"></i> Active</span>
                                              </div>
                                          </div>   
                                          <div className="mb-3 flex items-center justify-between">
                                              <div className="flex items-center">
                                                  <span className="me-2 flex items-center"><i className="me-1 ti ti-calendar"></i> 05 Oct 2024</span>
                                                  <a href="javascript:void(0);" className="me-2 text-sm font-normal ps-2 border-l truncate link-default"><img src="/assets/img/users/user-05.jpg" className="me-2 flex-shrink-0 rounded-full avatar avatar-xs" alt="Img" />Mark Phillips</a>
                                              </div>
                                              <div className="flex items-center">
                                                 <a href="#" className="me-2 link-default" data-bs-toggle="modal" data-bs-target="#edit_blog"><i className="ti ti-edit"></i></a>
                                                   <a href="#" className="link-default" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
                                              </div>
                                          </div>
                                          <div className="mb-3 border-b">
                                              <h5 className="mb-3">
                                                  <a href="/blog-categories" className="text-base font-medium truncate"> Data Security in HRMS: What Matters</a>
                                              </h5>                                   
                                          </div>   
                                          <div className="text-center flex items-center justify-between">
                                              <div className="me-3">
                                                  <h6 className="text-sm font-medium">3000</h6>
                                                  <span className="text-xs font-normal">Likes</span>
                                              </div>
                                              <div className="me-3 ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">454</h6>
                                                  <span className="text-xs font-normal">Comments</span>
                                              </div>
                                              <div className="me-3 ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">102</h6>
                                                  <span className="text-xs font-normal">Share</span>
                                              </div>
                                              <div className="ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">350</h6>
                                                  <span className="text-xs font-normal">Reviews</span>
                                              </div>
                                          </div>                          
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xxl-4 col-md-6">
                                  <div className="card">
                                      <div className="card-body">
                                          <div className="mb-3 w-full relative img-sec">
                                              <a href="/blog-categories"><img src="/assets/img/blogs/blog-04.jpg" className="rounded w-full img-fluid" alt="img" /></a>
                                              <div className="">
                                                  <a href="/blog-categories" className="text-xs font-medium trend-tag badge bg-info-transparent">Recruitment</a>
                                                  <span className="badge badge-success dot-icon"><i className="ti ti-point-filled"></i> Active</span>
                                              </div>
                                          </div>   
                                          <div className="mb-3 flex items-center justify-between">
                                              <div className="flex items-center">
                                                  <span className="me-2 flex items-center"><i className="me-1 ti ti-calendar"></i> 05 Oct 2024</span>
                                                  <a href="javascript:void(0);" className="me-2 text-sm font-normal ps-2 border-l truncate link-default"><img src="/assets/img/users/user-04.jpg" className="me-2 flex-shrink-0 rounded-full avatar avatar-xs" alt="Img" />Nidia Hale</a>
                                              </div>
                                              <div className="flex items-center">
                                                 <a href="#" className="me-2 link-default" data-bs-toggle="modal" data-bs-target="#edit_blog"><i className="ti ti-edit"></i></a>
                                                   <a href="#" className="link-default" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
                                              </div>
                                          </div>
                                          <div className="mb-3 border-b">
                                              <h5 className="mb-3">
                                                  <a href="/blog-categories" className="text-base font-medium truncate">  Improving Recruitment with HRMS</a>
                                              </h5>                                   
                                          </div>   
                                          <div className="text-center flex items-center justify-between">
                                              <div className="me-3">
                                                  <h6 className="text-sm font-medium">3200</h6>
                                                  <span className="text-xs font-normal">Likes</span>
                                              </div>
                                              <div className="me-3 ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">424</h6>
                                                  <span className="text-xs font-normal">Comments</span>
                                              </div>
                                              <div className="me-3 ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">402</h6>
                                                  <span className="text-xs font-normal">Share</span>
                                              </div>
                                              <div className="ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">250</h6>
                                                  <span className="text-xs font-normal">Reviews</span>
                                              </div>
                                          </div>                          
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xxl-4 col-md-6">
                                  <div className="card">
                                      <div className="card-body">
                                          <div className="mb-3 w-full relative img-sec">
                                              <a href="/blog-categories"><img src="/assets/img/blogs/blog-05.jpg" className="rounded w-full img-fluid" alt="img" /></a>
                                              <div className="">
                                                  <a href="/blog-categories" className="text-xs font-medium trend-tag badge bg-info-transparent">Implementation</a>
                                                  <span className="badge badge-success dot-icon"><i className="ti ti-point-filled"></i> Active</span>
                                              </div>
                                          </div>   
                                          <div className="mb-3 flex items-center justify-between">
                                              <div className="flex items-center">
                                                  <span className="me-2 flex items-center"><i className="me-1 ti ti-calendar"></i> 05 Oct 2024</span>
                                                  <a href="javascript:void(0);" className="me-2 text-sm font-normal ps-2 border-l truncate link-default"><img src="/assets/img/users/user-06.jpg" className="me-2 flex-shrink-0 rounded-full avatar avatar-xs" alt="Img" />Rebecca Dale</a>
                                              </div>
                                              <div className="flex items-center">
                                                 <a href="#" className="me-2 link-default" data-bs-toggle="modal" data-bs-target="#edit_blog"><i className="ti ti-edit"></i></a>
                                                   <a href="#" className="link-default" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
                                              </div>
                                          </div>
                                          <div className="mb-3 border-b">
                                              <h5 className="mb-3">
                                                  <a href="/blog-categories" className="text-base font-medium truncate"> Impact of HRMS on Company Culture</a>
                                              </h5>                                   
                                          </div>   
                                          <div className="text-center flex items-center justify-between">
                                              <div className="me-3">
                                                  <h6 className="text-sm font-medium">2200</h6>
                                                  <span className="text-xs font-normal">Likes</span>
                                              </div>
                                              <div className="me-3 ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">224</h6>
                                                  <span className="text-xs font-normal">Comments</span>
                                              </div>
                                              <div className="me-3 ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">122</h6>
                                                  <span className="text-xs font-normal">Share</span>
                                              </div>
                                              <div className="ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">450</h6>
                                                  <span className="text-xs font-normal">Reviews</span>
                                              </div>
                                          </div>                          
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xxl-4 col-md-6">
                                  <div className="card">
                                      <div className="card-body">
                                          <div className="mb-3 w-full relative img-sec">
                                              <a href="/blog-categories"><img src="/assets/img/blogs/blog-06.jpg" className="rounded w-full img-fluid" alt="img" /></a>
                                              <div className="">
                                                  <a href="/blog-categories" className="text-xs font-medium trend-tag badge bg-info-transparent">Benefits</a>
                                                  <span className="badge badge-success dot-icon"><i className="ti ti-point-filled"></i> Active</span>
                                              </div>
                                          </div>   
                                          <div className="mb-3 flex items-center justify-between">
                                              <div className="flex items-center">
                                                  <span className="me-2 flex items-center"><i className="me-1 ti ti-calendar"></i> 05 Oct 2024</span>
                                                  <a href="javascript:void(0);" className="me-2 text-sm font-normal ps-2 border-l truncate link-default"><img src="/assets/img/users/user-08.jpg" className="me-2 flex-shrink-0 rounded-full avatar avatar-xs" alt="Img" />Jimmy Johnson</a>
                                              </div>
                                              <div className="flex items-center">
                                                 <a href="#" className="me-2 link-default" data-bs-toggle="modal" data-bs-target="#edit_blog"><i className="ti ti-edit"></i></a>
                                                   <a href="#" className="link-default" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
                                              </div>
                                          </div>
                                          <div className="mb-3 border-b">
                                              <h5 className="mb-3">
                                                  <a href="/blog-categories" className="text-base font-medium truncate">Key Benefits of Implementing HRMS</a>
                                              </h5>                                   
                                          </div>   
                                          <div className="text-center flex items-center justify-between">
                                              <div className="me-3">
                                                  <h6 className="text-sm font-medium">2800</h6>
                                                  <span className="text-xs font-normal">Likes</span>
                                              </div>
                                              <div className="me-3 ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">284</h6>
                                                  <span className="text-xs font-normal">Comments</span>
                                              </div>
                                              <div className="me-3 ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">182</h6>
                                                  <span className="text-xs font-normal">Share</span>
                                              </div>
                                              <div className="ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">680</h6>
                                                  <span className="text-xs font-normal">Reviews</span>
                                              </div>
                                          </div>                          
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xxl-4 col-md-6">
                                  <div className="card">
                                      <div className="card-body">
                                          <div className="mb-3 w-full relative img-sec">
                                              <a href="/blog-categories"><img src="/assets/img/blogs/blog-07.jpg" className="rounded w-full img-fluid" alt="img" /></a>
                                              <div className="">
                                                  <a href="/blog-categories" className="text-xs font-medium trend-tag badge bg-info-transparent">Management</a>
                                                  <span className="badge badge-success dot-icon"><i className="ti ti-point-filled"></i> Active</span>
                                              </div>
                                          </div>   
                                          <div className="mb-3 flex items-center justify-between">
                                              <div className="flex items-center">
                                                  <span className="me-2 flex items-center"><i className="me-1 ti ti-calendar"></i> 05 Oct 2024</span>
                                                  <a href="javascript:void(0);" className="me-2 text-sm font-normal ps-2 border-l truncate link-default"><img src="/assets/img/users/user-07.jpg" className="me-2 flex-shrink-0 rounded-full avatar avatar-xs" alt="Img" />Stanley Pierre</a>
                                              </div>
                                              <div className="flex items-center">
                                                 <a href="#" className="me-2 link-default" data-bs-toggle="modal" data-bs-target="#edit_blog"><i className="ti ti-edit"></i></a>
                                                   <a href="#" className="link-default" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
                                              </div>
                                          </div>
                                          <div className="mb-3 border-b">
                                              <h5 className="mb-3">
                                                  <a href="/blog-categories" className="text-base font-medium truncate">Why Your Company Needs a HRMS</a>
                                              </h5>                                   
                                          </div>   
                                          <div className="text-center flex items-center justify-between">
                                              <div className="me-3">
                                                  <h6 className="text-sm font-medium">4800</h6>
                                                  <span className="text-xs font-normal">Likes</span>
                                              </div>
                                              <div className="me-3 ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">484</h6>
                                                  <span className="text-xs font-normal">Comments</span>
                                              </div>
                                              <div className="me-3 ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">490</h6>
                                                  <span className="text-xs font-normal">Share</span>
                                              </div>
                                              <div className="ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">850</h6>
                                                  <span className="text-xs font-normal">Reviews</span>
                                              </div>
                                          </div>                          
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xxl-4 col-md-6">
                                  <div className="card">
                                      <div className="card-body">
                                          <div className="mb-3 w-full relative img-sec">
                                              <a href="/blog-categories"><img src="/assets/img/blogs/blog-08.jpg" className="rounded w-full img-fluid" alt="img" /></a>
                                              <div className="">
                                                  <a href="/blog-categories" className="text-xs font-medium trend-tag badge bg-info-transparent">Management</a>
                                                  <span className="badge badge-success dot-icon"><i className="ti ti-point-filled"></i> Active</span>
                                              </div>
                                          </div>   
                                          <div className="mb-3 flex items-center justify-between">
                                              <div className="flex items-center">
                                                  <span className="me-2 flex items-center"><i className="me-1 ti ti-calendar"></i> 05 Oct 2024</span>
                                                  <a href="javascript:void(0);" className="me-2 text-sm font-normal ps-2 border-l truncate link-default"><img src="/assets/img/users/user-10.jpg" className="me-2 flex-shrink-0 rounded-full avatar avatar-xs" alt="Img" />Alice Garcia</a>
                                              </div>
                                              <div className="flex items-center">
                                                 <a href="#" className="me-2 link-default" data-bs-toggle="modal" data-bs-target="#edit_blog"><i className="ti ti-edit"></i></a>
                                                   <a href="#" className="link-default" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
                                              </div>
                                          </div>
                                          <div className="mb-3 border-b">
                                              <h5 className="mb-3">
                                                  <a href="/blog-categories" className="text-base font-medium truncate">Scaling Your HR Operations with HRMS</a>
                                              </h5>                                   
                                          </div>   
                                          <div className="text-center flex items-center justify-between">
                                              <div className="me-3">
                                                  <h6 className="text-sm font-medium">3000</h6>
                                                  <span className="text-xs font-normal">Likes</span>
                                              </div>
                                              <div className="me-3 ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">454</h6>
                                                  <span className="text-xs font-normal">Comments</span>
                                              </div>
                                              <div className="me-3 ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">102</h6>
                                                  <span className="text-xs font-normal">Share</span>
                                              </div>
                                              <div className="ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">350</h6>
                                                  <span className="text-xs font-normal">Reviews</span>
                                              </div>
                                          </div>                          
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xxl-4 col-md-6">
                                  <div className="card">
                                      <div className="card-body">
                                          <div className="mb-3 w-full relative img-sec">
                                              <a href="/blog-categories"><img src="/assets/img/blogs/blog-09.jpg" className="rounded w-full img-fluid" alt="img" /></a>
                                              <div className="">
                                                  <a href="/blog-categories" className="text-xs font-medium trend-tag badge bg-info-transparent">Management</a>
                                                  <span className="badge badge-success dot-icon"><i className="ti ti-point-filled"></i> Active</span>
                                              </div>
                                          </div>   
                                          <div className="mb-3 flex items-center justify-between">
                                              <div className="flex items-center">
                                                  <span className="me-2 flex items-center"><i className="me-1 ti ti-calendar"></i> 05 Oct 2024</span>
                                                  <a href="javascript:void(0);" className="me-2 text-sm font-normal ps-2 border-l truncate link-default"><img src="/assets/img/users/user-09.jpg" className="me-2 flex-shrink-0 rounded-full avatar avatar-xs" alt="Img" />James Currier</a>
                                              </div>
                                              <div className="flex items-center">
                                                 <a href="#" className="me-2 link-default" data-bs-toggle="modal" data-bs-target="#edit_blog"><i className="ti ti-edit"></i></a>
                                                   <a href="#" className="link-default" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
                                              </div>
                                          </div>
                                          <div className="mb-3 border-b">
                                              <h5 className="mb-3">
                                                  <a href="/blog-categories" className="text-base font-medium truncate">How HRMS Drives Organizational Success</a>
                                              </h5>                                   
                                          </div>   
                                          <div className="text-center flex items-center justify-between">
                                              <div className="me-3">
                                                  <h6 className="text-sm font-medium">4000</h6>
                                                  <span className="text-xs font-normal">Likes</span>
                                              </div>
                                              <div className="me-3 ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">554</h6>
                                                  <span className="text-xs font-normal">Comments</span>
                                              </div>
                                              <div className="me-3 ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">202</h6>
                                                  <span className="text-xs font-normal">Share</span>
                                              </div>
                                              <div className="ps-3 border-l text-gray">
                                                  <h6 className="text-sm font-medium">450</h6>
                                                  <span className="text-xs font-normal">Reviews</span>
                                              </div>
                                          </div>                          
                                      </div>
                                  </div>
                              </div>
          				</div>
          				<div className="text-center mb-4">
          					<a href="#" className="border btn btn-white"><i className="me-2 text-primary ti ti-loader-3"></i>Load More</a>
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
