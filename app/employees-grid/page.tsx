import { MainWrapper } from "@/components/layout/main-wrapper";

export default function EmployeesGridPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Employee</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Employee
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Employee Grid</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="me-2 mb-2">
          							<div className="border bg-white rounded p-1 me-2 flex items-center icon-list">
          								<a href="/employees" className="me-1 btn btn-icon btn-sm"><i className="ti ti-list-tree"></i></a>
          								<a href="/employees-grid" className="text-white bg-primary btn btn-icon btn-sm active"><i className="ti ti-layout-grid"></i></a>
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
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_employee" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Employee</a>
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
          										<span className="bg-gray-900 rounded-full avatar avatar-lg"><i className="ti ti-users"></i></span>
          									</div>
          									<div className="ms-2 overflow-hidden">
          										<p className="mb-1 text-xs font-medium truncate">Total Employee</p>
          										<h4>1007</h4>
          									</div>
          								</div>
          								<div>                                    
          									<span className="font-normal badge badge-soft-purple badge-sm">
          										<i className="ti ti-arrow-wave-right-down"></i>
          										+19.01%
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
          										<span className="bg-green-600 rounded-full avatar avatar-lg"><i className="ti ti-user-share"></i></span>
          									</div>
          									<div className="ms-2 overflow-hidden">
          										<p className="mb-1 text-xs font-medium truncate">Active</p>
          										<h4>1007</h4>
          									</div>
          								</div>
          								<div>                                    
          									<span className="font-normal badge badge-soft-primary badge-sm">
          										<i className="ti ti-arrow-wave-right-down"></i>
          										+19.01%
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
          										<span className="bg-red-600 rounded-full avatar avatar-lg"><i className="ti ti-user-pause"></i></span>
          									</div>
          									<div className="ms-2 overflow-hidden">
          										<p className="mb-1 text-xs font-medium truncate">InActive</p>
          										<h4>1007</h4>
          									</div>
          								</div>
          								<div>                                    
          									<span className="font-normal badge badge-soft-dark badge-sm">
          										<i className="ti ti-arrow-wave-right-down"></i>
          										+19.01%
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
          										<span className="bg-blue-600 rounded-full avatar avatar-lg"><i className="ti ti-user-plus"></i></span>
          									</div>
          									<div className="ms-2 overflow-hidden">
          										<p className="mb-1 text-xs font-medium truncate">New Joiners</p>
          										<h4>67</h4>
          									</div>
          								</div>
          								<div>                                    
          									<span className="font-normal badge badge-soft-secondary badge-sm">
          										<i className="ti ti-arrow-wave-right-down"></i>
          										+19.01%
          									</span>
                                          </div>
          							</div>
          						</div>
          					</div>
          					
          
          				</div>
          				<div className="card">
          					<div className="p-3 card-body">
          						<div className="flex-wrap flex items-center justify-between row-gap-3">
          							<h5>Employees Grid</h5>
          							<div className="flex-wrap flex items-center row-gap-3">
          								<div className="me-3 dropdown">
                                              <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                  Designation
                                              </a>
                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                  <li>
                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item">Finance</a>
                                                  </li>
                                                  <li>
                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item">Developer</a>
                                                  </li>
                                                  <li>
                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item">Executive</a>
                                                  </li>
                                              </ul>
                                          </div>
          								<div className="dropdown">
          									<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          										Sort By : Last 7 Days
          									</a>
          									<ul className="p-3 dropdown-menu dropdown-menu-end">
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Last 7 Days</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Ascending</a>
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
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/employee-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
          											<img src="/assets/img/users/user-32.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_employee">
          													<i className="me-1 ti ti-edit"></i>Edit
          												</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/employee-details">Anthony Lewis</a></h6>
          									<span className="text-xs font-medium badge bg-pink-transparent">Software Developer</span>
          								</div>
          								<div className="text-center row">
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Projects</span>
          											<h6 className="font-medium">20</h6>
          										</div>
          									</div>
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Done</span>
          											<h6 className="font-medium">13</h6>
          										</div>
          									</div>
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Progress</span>
          											<h6 className="font-medium">7</h6>
          										</div>
          									</div>
          								</div>
          								<p className="mb-2 text-center">Productivity : <span className="text-purple"> 65%</span></p>
          								<div className="mb-2 progress progress-xs">
          									<div className="progress-bar bg-purple" role="progressbar" style="width: 65%"></div>
          								</div>                                
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/employee-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
          											<img src="/assets/img/users/user-09.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_employee">
          													<i className="me-1 ti ti-edit"></i>Edit
          												</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/employee-details">Brian Villalobos</a></h6>
          									<span className="text-xs font-medium badge badge-purple-transparent">Developer</span>
          								</div>
          								<div className="text-center row">
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Projects</span>
          											<h6 className="font-medium">30</h6>
          										</div>
          									</div>
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Done</span>
          											<h6 className="font-medium">10</h6>
          										</div>
          									</div>
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Progress</span>
          											<h6 className="font-medium">20</h6>
          										</div>
          									</div>
          								</div>
          								<p className="mb-2 text-center">Productivity : <span className="text-yellow-600"> 30%</span></p>
          								<div className="mb-2 progress progress-xs">
          									<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 30%"></div>
          								</div>                                
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/employee-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
          											<img src="/assets/img/users/user-01.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_employee">
          													<i className="me-1 ti ti-edit"></i>Edit
          												</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/employee-details">Harvey Smith</a></h6>
          									<span className="text-xs font-medium badge badge-purple-transparent">Developer</span>
          								</div>
          								<div className="text-center row">
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Projects</span>
          											<h6 className="font-medium">25</h6>
          										</div>
          									</div>
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Done</span>
          											<h6 className="font-medium">7</h6>
          										</div>
          									</div>
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Progress</span>
          											<h6 className="font-medium">18</h6>
          										</div>
          									</div>
          								</div>
          								<p className="mb-2 text-center">Productivity : <span className="text-red-600"> 20%</span></p>
          								<div className="mb-2 progress progress-xs">
          									<div className="bg-red-600 progress-bar" role="progressbar" style="width: 20%"></div>
          								</div>                                
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/employee-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
          											<img src="/assets/img/users/user-33.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_employee">
          													<i className="me-1 ti ti-edit"></i>Edit
          												</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/employee-details">Stephan Peralt</a></h6>
          									<span className="text-xs font-medium badge badge-dark-transparent">Software Developer</span>
          								</div>
          								<div className="text-center row">
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Projects</span>
          											<h6 className="font-medium">15</h6>
          										</div>
          									</div>
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Done</span>
          											<h6 className="font-medium">13</h6>
          										</div>
          									</div>
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Progress</span>
          											<h6 className="font-medium">2</h6>
          										</div>
          									</div>
          								</div>
          								<p className="mb-2 text-center">Productivity : <span className="text-green-600"> 90%</span></p>
          								<div className="mb-2 progress progress-xs">
          									<div className="bg-green-600 progress-bar" role="progressbar" style="width: 90%"></div>
          								</div>                                
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/employee-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
          											<img src="/assets/img/users/user-34.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_employee">
          													<i className="me-1 ti ti-edit"></i>Edit
          												</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/employee-details">Doglas Martini</a></h6>
          									<span className="text-xs font-medium badge badge-secondary-transparent">Full Stack Developer</span>
          								</div>
          								<div className="text-center row">
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Projects</span>
          											<h6 className="font-medium">15</h6>
          										</div>
          									</div>
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Done</span>
          											<h6 className="font-medium">2</h6>
          										</div>
          									</div>
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Progress</span>
          											<h6 className="font-medium">13</h6>
          										</div>
          									</div>
          								</div>
          								<p className="mb-2 text-center">Productivity : <span className="text-red-600"> 10%</span></p>
          								<div className="mb-2 progress progress-xs">
          									<div className="bg-red-600 progress-bar" role="progressbar" style="width: 10%"></div>
          								</div>                                
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/employee-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
          											<img src="/assets/img/users/user-02.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_employee">
          													<i className="me-1 ti ti-edit"></i>Edit
          												</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/employee-details">Linda Ray</a></h6>
          									<span className="text-xs font-medium badge bg-pink-transparent">Software Developer</span>
          								</div>
          								<div className="text-center row">
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Projects</span>
          											<h6 className="font-medium">20</h6>
          										</div>
          									</div>
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Done</span>
          											<h6 className="font-medium">10</h6>
          										</div>
          									</div>
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Progress</span>
          											<h6 className="font-medium">10</h6>
          										</div>
          									</div>
          								</div>
          								<p className="mb-2 text-center">Productivity : <span className="text-purple"> 50%</span></p>
          								<div className="mb-2 progress progress-xs">
          									<div className="progress-bar bg-purple" role="progressbar" style="width: 50%"></div>
          								</div>                                
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/employee-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
          											<img src="/assets/img/users/user-35.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_employee">
          													<i className="me-1 ti ti-edit"></i>Edit
          												</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/employee-details">Elliot Murray</a></h6>
          									<span className="text-xs font-medium badge badge-purple-transparent">Developer</span>
          								</div>
          								<div className="text-center row">
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Projects</span>
          											<h6 className="font-medium">40</h6>
          										</div>
          									</div>
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Done</span>
          											<h6 className="font-medium">35</h6>
          										</div>
          									</div>
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Progress</span>
          											<h6 className="font-medium">5</h6>
          										</div>
          									</div>
          								</div>
          								<p className="mb-2 text-center">Productivity : <span className="text-green-600"> 93%</span></p>
          								<div className="mb-2 progress progress-xs">
          									<div className="bg-green-600 progress-bar" role="progressbar" style="width: 93%"></div>
          								</div>                                
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/employee-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
          											<img src="/assets/img/users/user-36.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_employee">
          													<i className="me-1 ti ti-edit"></i>Edit
          												</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/employee-details">Rebecca Smtih</a></h6>
          									<span className="text-xs font-medium badge badge-soft-skyblue">Tester</span>
          								</div>
          								<div className="text-center row">
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Projects</span>
          											<h6 className="font-medium">30</h6>
          										</div>
          									</div>
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Done</span>
          											<h6 className="font-medium">22</h6>
          										</div>
          									</div>
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Progress</span>
          											<h6 className="font-medium">8</h6>
          										</div>
          									</div>
          								</div>
          								<p className="mb-2 text-center">Productivity : <span className="text-pink"> 80%</span></p>
          								<div className="mb-2 progress progress-xs">
          									<div className="progress-bar bg-pink" role="progressbar" style="width: 80%"></div>
          								</div>                                
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/employee-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
          											<img src="/assets/img/users/user-37.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_employee">
          													<i className="me-1 ti ti-edit"></i>Edit
          												</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/employee-details">Connie Waters</a></h6>
          									<span className="text-xs font-medium badge bg-pink-transparent">Software Developer</span>
          								</div>
          								<div className="text-center row">
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Projects</span>
          											<h6 className="font-medium">25</h6>
          										</div>
          									</div>
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Done</span>
          											<h6 className="font-medium">11</h6>
          										</div>
          									</div>
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Progress</span>
          											<h6 className="font-medium">14</h6>
          										</div>
          									</div>
          								</div>
          								<p className="mb-2 text-center">Productivity : <span className="text-yellow-600"> 35%</span></p>
          								<div className="mb-2 progress progress-xs">
          									<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 35%"></div>
          								</div>                                
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/employee-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
          											<img src="/assets/img/users/user-38.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_employee">
          													<i className="me-1 ti ti-edit"></i>Edit
          												</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/employee-details">Lori Broaddus</a></h6>
          									<span className="text-xs font-medium badge badge-secondary-transparent">Full Stack Developer</span>
          								</div>
          								<div className="text-center row">
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Projects</span>
          											<h6 className="font-medium">40</h6>
          										</div>
          									</div>
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Done</span>
          											<h6 className="font-medium">27</h6>
          										</div>
          									</div>
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Progress</span>
          											<h6 className="font-medium">16</h6>
          										</div>
          									</div>
          								</div>
          								<p className="mb-2 text-center">Productivity : <span className="text-pink"> 75%</span></p>
          								<div className="mb-2 progress progress-xs">
          									<div className="progress-bar bg-pink" role="progressbar" style="width: 75%"></div>
          								</div>                                
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/employee-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
          											<img src="/assets/img/users/user-30.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_employee">
          													<i className="me-1 ti ti-edit"></i>Edit
          												</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/employee-details">Trent Frazier</a></h6>
          									<span className="text-xs font-medium badge bg-pink-transparent">Software Developer</span>
          								</div>
          								<div className="text-center row">
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Projects</span>
          											<h6 className="font-medium">30</h6>
          										</div>
          									</div>
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Done</span>
          											<h6 className="font-medium">17</h6>
          										</div>
          									</div>
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Progress</span>
          											<h6 className="font-medium">13</h6>
          										</div>
          									</div>
          								</div>
          								<p className="mb-2 text-center">Productivity : <span className="text-purple"> 60%</span></p>
          								<div className="mb-2 progress progress-xs">
          									<div className="progress-bar bg-purple" role="progressbar" style="width: 60%"></div>
          								</div>                                
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/employee-details" className="border p-1 rounded-full avatar avatar-xl avatar-rounded online border-primary">
          											<img src="/assets/img/users/user-31.jpg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_employee">
          													<i className="me-1 ti ti-edit"></i>Edit
          												</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/employee-details">Norene Valle</a></h6>
          									<span className="text-xs font-medium badge bg-danger-transparent">Trainee</span>
          								</div>
          								<div className="text-center row">
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Projects</span>
          											<h6 className="font-medium">10</h6>
          										</div>
          									</div>
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Done</span>
          											<h6 className="font-medium">1</h6>
          										</div>
          									</div>
          									<div className="col-4">
          										<div className="mb-3">
          											<span className="text-xs">Progress</span>
          											<h6 className="font-medium">9</h6>
          										</div>
          									</div>
          								</div>
          								<p className="mb-2 text-center">Productivity : <span className="text-red-600"> 10%</span></p>
          								<div className="mb-2 progress progress-xs">
          									<div className="bg-red-600 progress-bar" role="progressbar" style="width: 10%"></div>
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
