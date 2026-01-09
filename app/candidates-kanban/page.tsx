import { MainWrapper } from "@/components/layout/main-wrapper";

export default function CandidatesKanbanPage() {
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
          								<li className="breadcrumb-item active" aria-current="page">Candidates Kanban</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="me-2 mb-2">
          							<div className="border bg-white rounded p-1 me-2 flex items-center icon-list">
          								<a href="/candidates-kanban" className="text-white me-1 bg-primary btn btn-icon btn-sm active"><i className="ti ti-layout-kanban"></i></a>
          								<a href="/candidates" className="me-1 btn btn-icon btn-sm"><i className="ti ti-list-tree"></i></a>
          								<a href="/candidates-grid" className="btn btn-icon btn-sm"><i className="ti ti-layout-grid"></i></a>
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
          						<div className="head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				
          
          				<div className="card">
          					<div className="p-3 card-body">
          						<div className="flex-wrap flex items-center justify-between row-gap-3">
          							<h5>Candidates Kanban</h5>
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
                              <div className="overflow-auto pb-4 flex items-start project-status">
                                  <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                      <div className="bg-white p-2 rounded mb-2">
                                          <div className="flex items-center justify-between">
                                              <div className="flex items-center">
                                                  <span className="p-1 me-2 flex rounded-full bg-soft-pink"><span className="p-1 rounded-full block bg-purple"></span></span>
                                                  <h5 className="me-2">New</h5>
                                                  <span className="bg-gray-100 badge rounded-pill">30</span>
                                              </div>
                                              <div className="dropdown">
                                                  <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                      <i className="ti ti-dots-vertical"></i>
                                                  </a>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="kanban-drag-wrap">
                                          <div>
                                              <div className="mb-2 card kanban-card">
                                                  <div className="card-body">
                                                      <div className="pb-3 mb-3 flex items-center justify-between border-b">
                                                          <div className="flex-shrink-0 flex items-center">
                                                              <span className="badge bg-primary-transparent">Cand-001</span>
                                                          </div> 
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                  </li>
                                                              </ul>
                                                          </div>
                                                      </div>
                                                      <div className="flex-shrink-0 mb-3 flex items-center">
                                                          <a href="javascript:void(0);" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
                                                              <img src="/assets/img/users/user-39.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                          </a>
                                                          <div className="flex flex-col">
                                                              <div className="flex-wrap flex">
                                                                  <h6 className="text-base font-semibold text-gray-900"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">Harold Gaynor</a></h6>                                        
                                                              </div>                                        
                                                              <p className="text-sm font-normal text-gray">harold@example.com</p>
                                                          </div>
                                                      </div>
                                                      <div className="flex justify-between">
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Role</h6>
                                                              <span className="text-sm font-medium text-gray-900">Accountant</span>
                                                          </div>
                                                          <span className="text-sm font-normal border-l text-gray"></span>
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Date</h6>
                                                              <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                          <div>
                                              <div className="mb-2 card kanban-card">
                                                  <div className="card-body">
                                                      <div className="pb-3 mb-3 flex items-center justify-between border-b">
                                                          <div className="flex-shrink-0 flex items-center">
                                                              <span className="badge bg-primary-transparent">Cand-002</span>
                                                          </div> 
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                  </li>
                                                              </ul>
                                                          </div>
                                                      </div>
                                                      <div className="flex-shrink-0 mb-3 flex items-center">
                                                          <a href="javascript:void(0);" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
                                                              <img src="/assets/img/users/user-40.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                          </a>
                                                          <div className="flex flex-col">
                                                              <div className="flex-wrap flex">
                                                                  <h6 className="text-base font-semibold text-gray-900"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">Sandra Ornellas</a></h6>                                        
                                                              </div>                                        
                                                              <p className="text-sm font-normal text-gray">sandra@example.com</p>
                                                          </div>
                                                      </div>
                                                      <div className="flex justify-between">
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Role</h6>
                                                              <span className="text-sm font-medium text-gray-900">Accountant</span>
                                                          </div>
                                                          <span className="text-sm font-normal border-l text-gray"></span>
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Date</h6>
                                                              <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="pt-2">
                                          <a href="#" className="border flex items-center justify-center btn btn-white border-dashed">
                                              <i className="me-2 ti ti-plus"></i>
                                              New Project
                                          </a>
                                      </div>
                                  </div>
                                  <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                      <div className="bg-white p-2 rounded mb-2">
                                          <div className="flex items-center justify-between">
                                              <div className="flex items-center">
                                                  <span className="p-1 me-2 flex rounded-full bg-soft-pink"><span className="p-1 rounded-full block bg-pink"></span></span>
                                                  <h5 className="me-2">Scheduled</h5>
                                                  <span className="bg-gray-100 badge rounded-pill">30</span>
                                              </div>
                                              <div className="dropdown">
                                                  <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                      <i className="ti ti-dots-vertical"></i>
                                                  </a>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="kanban-drag-wrap">
                                          <div>
                                              <div className="mb-2 card kanban-card">
                                                  <div className="card-body">
                                                      <div className="pb-3 mb-3 flex items-center justify-between border-b">
                                                          <div className="flex-shrink-0 flex items-center">
                                                              <span className="badge bg-primary-transparent">Cand-003</span>
                                                          </div> 
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                  </li>
                                                              </ul>
                                                          </div>
                                                      </div>
                                                      <div className="flex-shrink-0 mb-3 flex items-center">
                                                          <a href="javascript:void(0);" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
                                                              <img src="/assets/img/users/user-41.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                          </a>
                                                          <div className="flex flex-col">
                                                              <div className="flex-wrap flex">
                                                                  <h6 className="text-base font-semibold text-gray-900"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">John Harris</a></h6>                                        
                                                              </div>                                        
                                                              <p className="text-sm font-normal text-gray">john@example.com</p>
                                                          </div>
                                                      </div>
                                                      <div className="flex justify-between">
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Role</h6>
                                                              <span className="text-sm font-medium text-gray-900">Technician</span>
                                                          </div>
                                                          <span className="text-sm font-normal border-l text-gray"></span>
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Date</h6>
                                                              <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                          <div>
                                              <div className="mb-2 card kanban-card">
                                                  <div className="card-body">
                                                      <div className="pb-3 mb-3 flex items-center justify-between border-b">
                                                          <div className="flex-shrink-0 flex items-center">
                                                              <span className="badge bg-primary-transparent">Cand-004</span>
                                                          </div> 
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                  </li>
                                                              </ul>
                                                          </div>
                                                      </div>
                                                      <div className="flex-shrink-0 mb-3 flex items-center">
                                                          <a href="javascript:void(0);" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
                                                              <img src="/assets/img/users/user-42.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                          </a>
                                                          <div className="flex flex-col">
                                                              <div className="flex-wrap flex">
                                                                  <h6 className="text-base font-semibold text-gray-900"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">Carole Langan</a></h6>                                        
                                                              </div>                                        
                                                              <p className="text-sm font-normal text-gray">carole@example.com</p>
                                                          </div>
                                                      </div>
                                                      <div className="flex justify-between">
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Role</h6>
                                                              <span className="text-sm font-medium text-gray-900">Web Developer</span>
                                                          </div>
                                                          <span className="text-sm font-normal border-l text-gray"></span>
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Date</h6>
                                                              <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                          <div>
                                              <div className="mb-2 card kanban-card">
                                                  <div className="card-body">
                                                      <div className="pb-3 mb-3 flex items-center justify-between border-b">
                                                          <div className="flex-shrink-0 flex items-center">
                                                              <span className="badge bg-primary-transparent">Cand-005</span>
                                                          </div> 
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                  </li>
                                                              </ul>
                                                          </div>
                                                      </div>
                                                      <div className="flex-shrink-0 mb-3 flex items-center">
                                                          <a href="javascript:void(0);" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
                                                              <img src="/assets/img/users/user-44.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                          </a>
                                                          <div className="flex flex-col">
                                                              <div className="flex-wrap flex">
                                                                  <h6 className="text-base font-semibold text-gray-900"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">Charles Marks</a></h6>                                        
                                                              </div>                                        
                                                              <p className="text-sm font-normal text-gray">charles@example.com</p>
                                                          </div>
                                                      </div>
                                                      <div className="flex justify-between">
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Role</h6>
                                                              <span className="text-sm font-medium text-gray-900">SEO</span>
                                                          </div>
                                                          <span className="text-sm font-normal border-l text-gray"></span>
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Date</h6>
                                                              <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                          <div>
                                              <div className="mb-2 card kanban-card">
                                                  <div className="card-body">
                                                      <div className="pb-3 mb-3 flex items-center justify-between border-b">
                                                          <div className="flex-shrink-0 flex items-center">
                                                              <span className="badge bg-primary-transparent">Cand-006</span>
                                                          </div> 
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                  </li>
                                                              </ul>
                                                          </div>
                                                      </div>
                                                      <div className="flex-shrink-0 mb-3 flex items-center">
                                                          <a href="javascript:void(0);" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
                                                              <img src="/assets/img/users/user-43.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                          </a>
                                                          <div className="flex flex-col">
                                                              <div className="flex-wrap flex">
                                                                  <h6 className="text-base font-semibold text-gray-900"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">Kerry Drake</a></h6>                                        
                                                              </div>                                        
                                                              <p className="text-sm font-normal text-gray">kerry@example.com</p>
                                                          </div>
                                                      </div>
                                                      <div className="flex justify-between">
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Role</h6>
                                                              <span className="text-sm font-medium text-gray-900">Designer</span>
                                                          </div>
                                                          <span className="text-sm font-normal border-l text-gray"></span>
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Date</h6>
                                                              <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="pt-2">
                                          <a href="#" className="border flex items-center justify-center btn btn-white border-dashed">
                                              <i className="me-2 ti ti-plus"></i>
                                              New Project
                                          </a>
                                      </div>
                                  </div>
                                  <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                      <div className="bg-white p-2 rounded mb-2">
                                          <div className="flex items-center justify-between">
                                              <div className="flex items-center">
                                                  <span className="p-1 me-2 flex rounded-full bg-soft-info"><span className="p-1 bg-blue-600 rounded-full block"></span></span>
                                                  <h5 className="me-2">Interviewed</h5>
                                                  <span className="bg-gray-100 badge rounded-pill">30</span>
                                              </div>
                                              <div className="dropdown">
                                                  <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                      <i className="ti ti-dots-vertical"></i>
                                                  </a>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="kanban-drag-wrap">
                                          <div>
                                              <div className="mb-2 card kanban-card">
                                                  <div className="card-body">
                                                      <div className="pb-3 mb-3 flex items-center justify-between border-b">
                                                          <div className="flex-shrink-0 flex items-center">
                                                              <span className="badge bg-primary-transparent">Cand-007</span>
                                                          </div> 
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                  </li>
                                                              </ul>
                                                          </div>
                                                      </div>
                                                      <div className="flex-shrink-0 mb-3 flex items-center">
                                                          <a href="javascript:void(0);" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
                                                              <img src="/assets/img/users/user-46.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                          </a>
                                                          <div className="flex flex-col">
                                                              <div className="flex-wrap flex">
                                                                  <h6 className="text-base font-semibold text-gray-900"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">David Carmona</a></h6>                                        
                                                              </div>                                        
                                                              <p className="text-sm font-normal text-gray">david@example.com</p>
                                                          </div>
                                                      </div>
                                                      <div className="flex justify-between">
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Role</h6>
                                                              <span className="text-sm font-medium text-gray-900">Manager</span>
                                                          </div>
                                                          <span className="text-sm font-normal border-l text-gray"></span>
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Date</h6>
                                                              <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                          <div>
                                              <div className="mb-2 card kanban-card">
                                                  <div className="card-body">
                                                      <div className="pb-3 mb-3 flex items-center justify-between border-b">
                                                          <div className="flex-shrink-0 flex items-center">
                                                              <span className="badge bg-primary-transparent">Cand-008</span>
                                                          </div> 
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                  </li>
                                                              </ul>
                                                          </div>
                                                      </div>
                                                      <div className="flex-shrink-0 mb-3 flex items-center">
                                                          <a href="javascript:void(0);" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
                                                              <img src="/assets/img/users/user-45.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                          </a>
                                                          <div className="flex flex-col">
                                                              <div className="flex-wrap flex">
                                                                  <h6 className="text-base font-semibold text-gray-900"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">Margaret Soto</a></h6>                                        
                                                              </div>                                        
                                                              <p className="text-sm font-normal text-gray">margaret@example.com</p>
                                                          </div>
                                                      </div>
                                                      <div className="flex justify-between">
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Role</h6>
                                                              <span className="text-sm font-medium text-gray-900">SEO Analyst</span>
                                                          </div>
                                                          <span className="text-sm font-normal border-l text-gray"></span>
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Date</h6>
                                                              <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                          <div>
                                              <div className="mb-2 card kanban-card">
                                                  <div className="card-body">
                                                      <div className="pb-3 mb-3 flex items-center justify-between border-b">
                                                          <div className="flex-shrink-0 flex items-center">
                                                              <span className="badge bg-primary-transparent">Cand-009</span>
                                                          </div> 
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                  </li>
                                                              </ul>
                                                          </div>
                                                      </div>
                                                      <div className="flex-shrink-0 mb-3 flex items-center">
                                                          <a href="javascript:void(0);" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
                                                              <img src="/assets/img/users/user-48.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                          </a>
                                                          <div className="flex flex-col">
                                                              <div className="flex-wrap flex">
                                                                  <h6 className="text-base font-semibold text-gray-900"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">Jeffrey Thaler</a></h6>                                        
                                                              </div>                                        
                                                              <p className="text-sm font-normal text-gray">jeffrey@example.com</p>
                                                          </div>
                                                      </div>
                                                      <div className="flex justify-between">
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Role</h6>
                                                              <span className="text-sm font-medium text-gray-900">Admin</span>
                                                          </div>
                                                          <span className="text-sm font-normal border-l text-gray"></span>
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Date</h6>
                                                              <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="pt-2">
                                          <a href="#" className="border flex items-center justify-center btn btn-white border-dashed">
                                              <i className="me-2 ti ti-plus"></i>
                                              New Project
                                          </a>
                                      </div>
                                  </div>
                                  <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                      <div className="bg-white p-2 rounded mb-2">
                                          <div className="flex items-center justify-between">
                                              <div className="flex items-center">
                                                  <span className="p-1 me-2 flex rounded-full bg-soft-warning"><span className="p-1 bg-yellow-600 rounded-full block"></span></span>
                                                  <h5 className="me-2">Offered</h5>
                                                  <span className="bg-gray-100 badge rounded-pill">30</span>
                                              </div>
                                              <div className="dropdown">
                                                  <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                      <i className="ti ti-dots-vertical"></i>
                                                  </a>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="kanban-drag-wrap">
                                          <div>
                                              <div className="mb-2 card kanban-card">
                                                  <div className="card-body">
                                                      <div className="pb-3 mb-3 flex items-center justify-between border-b">
                                                          <div className="flex-shrink-0 flex items-center">
                                                              <span className="badge bg-primary-transparent">Cand-010</span>
                                                          </div> 
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                  </li>
                                                              </ul>
                                                          </div>
                                                      </div>
                                                      <div className="flex-shrink-0 mb-3 flex items-center">
                                                          <a href="javascript:void(0);" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
                                                              <img src="/assets/img/users/user-47.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                          </a>
                                                          <div className="flex flex-col">
                                                              <div className="flex-wrap flex">
                                                                  <h6 className="text-base font-semibold text-gray-900"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">Joyce Golston</a></h6>                                        
                                                              </div>                                        
                                                              <p className="text-sm font-normal text-gray">joyce@example.com</p>
                                                          </div>
                                                      </div>
                                                      <div className="flex justify-between">
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Role</h6>
                                                              <span className="text-sm font-medium text-gray-900">Business</span>
                                                          </div>
                                                          <span className="text-sm font-normal border-l text-gray"></span>
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Date</h6>
                                                              <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                          <div>
                                              <div className="mb-2 card kanban-card">
                                                  <div className="card-body">
                                                      <div className="pb-3 mb-3 flex items-center justify-between border-b">
                                                          <div className="flex-shrink-0 flex items-center">
                                                              <span className="badge bg-primary-transparent">Cand-011</span>
                                                          </div> 
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                  </li>
                                                              </ul>
                                                          </div>
                                                      </div>
                                                      <div className="flex-shrink-0 mb-3 flex items-center">
                                                          <a href="javascript:void(0);" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
                                                              <img src="/assets/img/users/user-49.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                          </a>
                                                          <div className="flex flex-col">
                                                              <div className="flex-wrap flex">
                                                                  <h6 className="text-base font-semibold text-gray-900"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">Cedric Rosalez</a></h6>                                        
                                                              </div>                                        
                                                              <p className="text-sm font-normal text-gray">cedric@example.com</p>
                                                          </div>
                                                      </div>
                                                      <div className="flex justify-between">
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Role</h6>
                                                              <span className="text-sm font-medium text-gray-900">Financial</span>
                                                          </div>
                                                          <span className="text-sm font-normal border-l text-gray"></span>
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Date</h6>
                                                              <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="pt-2">
                                          <a href="#" className="border flex items-center justify-center btn btn-white border-dashed">
                                              <i className="me-2 ti ti-plus"></i>
                                              New Project
                                          </a>
                                      </div>
                                  </div>
                                  <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                      <div className="bg-white p-2 rounded mb-2">
                                          <div className="flex items-center justify-between">
                                              <div className="flex items-center">
                                                  <span className="p-1 me-2 flex rounded-full bg-soft-success"><span className="p-1 bg-green-600 rounded-full block"></span></span>
                                                  <h5 className="me-2">Hired</h5>
                                                  <span className="bg-gray-100 badge rounded-pill">30</span>
                                              </div>
                                              <div className="dropdown">
                                                  <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                      <i className="ti ti-dots-vertical"></i>
                                                  </a>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="kanban-drag-wrap">
                                          <div>
                                              <div className="mb-2 card kanban-card">
                                                  <div className="card-body">
                                                      <div className="pb-3 mb-3 flex items-center justify-between border-b">
                                                          <div className="flex-shrink-0 flex items-center">
                                                              <span className="badge bg-primary-transparent">Cand-012</span>
                                                          </div> 
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                  </li>
                                                              </ul>
                                                          </div>
                                                      </div>
                                                      <div className="flex-shrink-0 mb-3 flex items-center">
                                                          <a href="javascript:void(0);" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
                                                              <img src="/assets/img/users/user-50.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                          </a>
                                                          <div className="flex flex-col">
                                                              <div className="flex-wrap flex">
                                                                  <h6 className="text-base font-semibold text-gray-900"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">Lillie Diaz</a></h6>                                        
                                                              </div>                                        
                                                              <p className="text-sm font-normal text-gray">lillie@example.com</p>
                                                          </div>
                                                      </div>
                                                      <div className="flex justify-between">
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Role</h6>
                                                              <span className="text-sm font-medium text-gray-900">Receptionist</span>
                                                          </div>
                                                          <span className="text-sm font-normal border-l text-gray"></span>
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Date</h6>
                                                              <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                          <div>
                                              <div className="mb-2 card kanban-card">
                                                  <div className="card-body">
                                                      <div className="pb-3 mb-3 flex items-center justify-between border-b">
                                                          <div className="flex-shrink-0 flex items-center">
                                                              <span className="badge bg-primary-transparent">Cand-013</span>
                                                          </div> 
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                  </li>
                                                              </ul>
                                                          </div>
                                                      </div>
                                                      <div className="flex-shrink-0 mb-3 flex items-center">
                                                          <a href="javascript:void(0);" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
                                                              <img src="/assets/img/users/user-51.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                          </a>
                                                          <div className="flex flex-col">
                                                              <div className="flex-wrap flex">
                                                                  <h6 className="text-base font-semibold text-gray-900"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">Thomas Bordelon</a></h6>                                        
                                                              </div>                                        
                                                              <p className="text-sm font-normal text-gray">thomas@example.com</p>
                                                          </div>
                                                      </div>
                                                      <div className="flex justify-between">
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Role</h6>
                                                              <span className="text-sm font-medium text-gray-900">Director</span>
                                                          </div>
                                                          <span className="text-sm font-normal border-l text-gray"></span>
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Date</h6>
                                                              <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="pt-2">
                                          <a href="#" className="border flex items-center justify-center btn btn-white border-dashed">
                                              <i className="me-2 ti ti-plus"></i>
                                              New Project
                                          </a>
                                      </div>
                                  </div>
                                  <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                      <div className="bg-white p-2 rounded mb-2">
                                          <div className="flex items-center justify-between">
                                              <div className="flex items-center">
                                                  <span className="p-1 me-2 flex rounded-full bg-soft-danger"><span className="p-1 bg-red-600 rounded-full block"></span></span>
                                                  <h5 className="me-2">Rejected</h5>
                                                  <span className="bg-gray-100 badge rounded-pill">30</span>
                                              </div>
                                              <div className="dropdown">
                                                  <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                      <i className="ti ti-dots-vertical"></i>
                                                  </a>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="kanban-drag-wrap">
                                          <div>
                                              <div className="mb-2 card kanban-card">
                                                  <div className="card-body">
                                                      <div className="pb-3 mb-3 flex items-center justify-between border-b">
                                                          <div className="flex-shrink-0 flex items-center">
                                                              <span className="badge bg-primary-transparent">Cand-014</span>
                                                          </div> 
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                  </li>
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                  </li>
                                                              </ul>
                                                          </div>
                                                      </div>
                                                      <div className="flex-shrink-0 mb-3 flex items-center">
                                                          <a href="javascript:void(0);" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
                                                              <img src="/assets/img/users/user-53.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                          </a>
                                                          <div className="flex flex-col">
                                                              <div className="flex-wrap flex">
                                                                  <h6 className="text-base font-semibold text-gray-900"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">Bruce Wright</a></h6>                                        
                                                              </div>                                        
                                                              <p className="text-sm font-normal text-gray">bruce@example.com</p>
                                                          </div>
                                                      </div>
                                                      <div className="flex justify-between">
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Role</h6>
                                                              <span className="text-sm font-medium text-gray-900">CEO</span>
                                                          </div>
                                                          <span className="text-sm font-normal border-l text-gray"></span>
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Date</h6>
                                                              <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                          <div>
                                              <div className="mb-2 card kanban-card">
                                                  <div className="card-body">
                                                      <div className="pb-3 mb-3 flex items-center justify-between border-b">
                                                          <div className="flex-shrink-0 flex items-center">
                                                              <span className="badge bg-primary-transparent">Cand-013</span>
                                                          </div> 
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                  </li>
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                  </li>
                                                              </ul>
                                                          </div>
                                                      </div>
                                                      <div className="flex-shrink-0 mb-3 flex items-center">
                                                          <a href="javascript:void(0);" className="me-2 rounded-full avatar avatar-lg avatar" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">
                                                              <img src="/assets/img/users/user-54.jpg" className="img-fluid h-auto w-auto" alt="img" />
                                                          </a>
                                                          <div className="flex flex-col">
                                                              <div className="flex-wrap flex">
                                                                  <h6 className="text-base font-semibold text-gray-900"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#candidate_details">Angela Thomas</a></h6>                                        
                                                              </div>                                        
                                                              <p className="text-sm font-normal text-gray">angela@example.com</p>
                                                          </div>
                                                      </div>
                                                      <div className="flex justify-between">
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Role</h6>
                                                              <span className="text-sm font-medium text-gray-900">Consultant</span>
                                                          </div>
                                                          <span className="text-sm font-normal border-l text-gray"></span>
                                                          <div>
                                                              <h6 className="mb-2 text-sm font-normal text-gray">Applied Date</h6>
                                                              <span className="text-sm font-medium text-gray-900">12 Sep 2024</span>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="pt-2">
                                          <a href="#" className="border flex items-center justify-center btn btn-white border-dashed">
                                              <i className="me-2 ti ti-plus"></i>
                                              New Project
                                          </a>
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
