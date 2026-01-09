import { MainWrapper } from "@/components/layout/main-wrapper";

export default function TaskBoardPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
                          
                          <div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
                              <div className="my-auto mb-2">
                                  <h2 className="mb-1">Task Board</h2>
                                  <nav>
                                      <ol className="mb-0 breadcrumb">
                                          <li className="breadcrumb-item">
                                              <a href="/dashboard"><i className="ti ti-smart-home"></i></a>
                                          </li>
                                          <li className="breadcrumb-item">
                                              Projects
                                          </li>
                                          <li className="breadcrumb-item active" aria-current="page">Task Board</li>
                                      </ol>
                                  </nav>
                              </div>
                              <div className="flex-wrap flex items-center my-xl-auto right-content">
                                  <div className="me-2 dropdown">
                                      <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                          <i className="me-2 ti ti-file-export"></i> Export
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
                                  <a href="javascript:void(0);" className="inline-flex items-center btn btn-primary" data-bs-toggle="modal" data-bs-target="#add_board">
                                      <i className="me-1 ti ti-circle-plus"></i>Add Board
                                  </a>
                                  <div className="ms-2 mb-0 head-icons">
                                      <a href="javascript:void(0);" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
                                          <i className="ti ti-chevrons-up"></i>
                                      </a>
                                  </div>
                              </div>
                          </div>
                          <div className="card">
                              <div className="flex-wrap flex items-center justify-between card-header row-gap-3">
                                  <h4>Hospital Administration</h4>
                                  <div className="flex-wrap flex items-center row-gap-3">
                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                          <span className="avatar avatar-rounded">
          									<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          								</span>
                                          <span className="avatar avatar-rounded">
          									<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          								</span>
                                          <span className="avatar avatar-rounded">
          									<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          								</span>
                                          <span className="bg-primary text-xs avatar avatar-rounded">
          									1+
          								</span>
                                      </div>
                                      <div className="me-3 flex items-center">
                                          <p className="mb-0 me-3 pe-3 text-sm border-r">Total Task : <span className="text-gray-900"> 55 </span></p>
                                          <p className="mb-0 me-3 pe-3 text-sm border-r">Pending : <span className="text-gray-900"> 15 </span></p>
                                          <p className="mb-0 text-sm">Completed : <span className="text-gray-900"> 40 </span></p>
                                      </div>
                                      <div className="relative input-icon-start">
                                          <span className="input-icon-addon">
          									<i className="ti ti-search"></i>
          								</span>
                                          <input type="text" className="form-control" placeholder="Search Project" />
                                      </div>
                                  </div>
                              </div>
                              <div className="card-body">
                                  <div className="row">
                                      <div className="col-lg-4">
                                          <div className="flex-wrap mb-3 flex items-center row-gap-3">
                                              <h6 className="me-2">Priority</h6>
                                              <ul className="border p-1 rounded inline-flex bg-gray-100 nav nav-pills todo-tabs" id="pills-tab" role="tablist">
                                                  <li className="nav-item" role="presentation">
                                                      <button className="py-3 flex items-center justify-center nav-link btn btn-sm btn-icon w-auto active" data-bs-toggle="pill" data-bs-target="#pills-home" type="button" role="tab" aria-selected="true">All</button>
                                                  </li>
                                                  <li className="nav-item" role="presentation">
                                                      <button className="py-3 flex items-center justify-center nav-link btn btn-sm btn-icon w-auto" data-bs-toggle="pill" data-bs-target="#pills-contact" type="button" role="tab" aria-selected="false">High</button>
                                                  </li>
                                                  <li className="nav-item" role="presentation">
                                                      <button className="py-3 flex items-center justify-center nav-link btn btn-sm btn-icon w-auto" data-bs-toggle="pill" data-bs-target="#pills-medium" type="button" role="tab" aria-selected="false">Medium</button>
                                                  </li>
                                                  <li className="nav-item" role="presentation">
                                                      <button className="py-3 flex items-center justify-center nav-link btn btn-sm btn-icon w-auto" data-bs-toggle="pill" data-bs-target="#pills-low" type="button" role="tab" aria-selected="false">Low</button>
                                                  </li>
                                              </ul>
                                          </div>
                                      </div>
                                      <div className="col-lg-8">
                                          <div className="flex-wrap mb-3 flex items-center justify-content-lg-end row-gap-3">
                                              <div className="me-2 dropdown">
                                                  <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          											Clients
          										</a>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Clients</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Sophie</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Cameron</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Doris</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                              <div className="me-2 relative input-icon w-120">
                                                  <span className="input-icon-addon">
          											<i className="ti ti-calendar"></i>
          										</span>
                                                  <input type="text" className="form-control datetimepicker" placeholder="Created Date" />
                                              </div>
                                              <div className="me-2 relative input-icon w-120">
                                                  <span className="input-icon-addon">
          											<i className="ti ti-calendar"></i>
          										</span>
                                                  <input type="text" className="form-control datetimepicker" placeholder="Due Date" />
                                              </div>
                                              <div className="me-2 dropdown">
                                                  <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          											Select Status
          										</a>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Inprogress</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">On-hold</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Completed</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                              <div className="border rounded p-2 flex items-center">
                                                  <span className="me-2 inline-flex">Sort By : </span>
                                                  <div className="dropdown">
                                                      <a href="javascript:void(0);" className="border-0 p-0 inline-flex items-center text-gray-900 dropdown-toggle btn btn-white bg-transparent" data-bs-toggle="dropdown">
          												Created Date
          											</a>
                                                      <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                          <li>
                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item">Created Date</a>
                                                          </li>
                                                          <li>
                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item">High</a>
                                                          </li>
                                                          <li>
                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item">Medium</a>
                                                          </li>
                                                      </ul>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                                  <div className="tab-content" id="pills-tabContent">
                                      <div className="tab-pane fade show active" id="pills-home" role="tabpanel">
                                          <div className="overflow-auto pb-4 flex items-start project-status">
                                              <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                                  <div className="bg-white p-2 rounded mb-2">
                                                      <div className="flex items-center justify-between">
                                                          <div className="flex items-center">
                                                              <span className="p-1 me-2 flex rounded-full bg-transparent-purple"><span className="p-1 rounded-full block bg-purple"></span></span>
                                                              <h5 className="me-2">To Do</h5>
                                                              <span className="bg-gray-100 badge rounded-pill">02</span>
                                                          </div>
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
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
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-red-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Payment Gateway</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100">
                                                                          <div className="bg-yellow-600 progress-bar" style="width: 40%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">40%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 18 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                      <div>
                                                          <div className="mb-2 card kanban-card">
                                                              <div className="card-body">
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-yellow-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Medium</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Patient appointment booking</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-red-600 progress-bar" style="width: 20%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">20%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 15 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-04.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="pt-2">
                                                      <a href="#" className="border flex items-center justify-center btn btn-white border-dashed" data-bs-toggle="modal" data-bs-target="#add_task">
                                                          <i className="me-2 ti ti-plus"></i> New Task
                                                      </a>
                                                  </div>
                                              </div>
                                              <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                                  <div className="bg-white p-2 rounded mb-2">
                                                      <div className="flex items-center justify-between">
                                                          <div className="flex items-center">
                                                              <span className="p-1 me-2 flex rounded-full bg-soft-pink"><span className="p-1 rounded-full block bg-pink"></span></span>
                                                              <h5 className="me-2">Pending</h5>
                                                              <span className="bg-gray-100 badge rounded-pill">13</span>
                                                          </div>
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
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
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-green-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Low</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Patient appointment booking</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-red-600 progress-bar" style="width: 20%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">20%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 15 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-04.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                      <div>
                                                          <div className="mb-2 card kanban-card">
                                                              <div className="card-body">
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-red-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Payment Gateway</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-yellow-600 progress-bar" style="width: 40%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">40%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 15 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-10.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-11.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-12.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-13.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-14.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="pt-2">
                                                      <a href="#" className="border flex items-center justify-center btn btn-white border-dashed" data-bs-toggle="modal" data-bs-target="#add_task">
                                                          <i className="me-2 ti ti-plus"></i> New Task
                                                      </a>
                                                  </div>
                                              </div>
                                              <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                                  <div className="bg-white p-2 rounded mb-2">
                                                      <div className="flex items-center justify-between">
                                                          <div className="flex items-center">
                                                              <span className="p-1 me-2 flex rounded-full bg-soft-skyblue"><span className="p-1 rounded-full block bg-skyblue"></span></span>
                                                              <h5 className="me-2">Inprogress</h5>
                                                              <span className="bg-gray-100 badge rounded-pill">04</span>
                                                          </div>
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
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
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-red-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Doctor Module</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-yellow-600 progress-bar" style="width: 35%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">35%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 20 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-15.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-17.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-18.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                      <div>
                                                          <div className="mb-2 card kanban-card">
                                                              <div className="card-body">
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-green-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Low</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Inventory and Supplies</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="progress-bar bg-purple" style="width: 60%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">60%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 21 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-20.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-21.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-22.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-23.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-24.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="pt-2">
                                                      <a href="#" className="border flex items-center justify-center btn btn-white border-dashed" data-bs-toggle="modal" data-bs-target="#add_task">
                                                          <i className="me-2 ti ti-plus"></i> New Task
                                                      </a>
                                                  </div>
                                              </div>
                                              <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                                  <div className="bg-white p-2 rounded mb-2">
                                                      <div className="flex items-center justify-between">
                                                          <div className="flex items-center">
                                                              <span className="p-1 me-2 flex rounded-full bg-soft-success"><span className="p-1 bg-green-600 rounded-full block"></span></span>
                                                              <h5 className="me-2">Completed</h5>
                                                              <span className="bg-gray-100 badge rounded-pill">10</span>
                                                          </div>
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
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
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-yellow-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Medium</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Billing and Payments</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-green-600 progress-bar" style="width: 100%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">100%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 22 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-25.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-26.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-27.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-28.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="pt-2">
                                                      <a href="#" className="border flex items-center justify-center btn btn-white border-dashed" data-bs-toggle="modal" data-bs-target="#add_task">
                                                          <i className="me-2 ti ti-plus"></i> New Task
                                                      </a>
                                                  </div>
                                              </div>
                                              <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                                  <div className="bg-white p-2 rounded mb-2">
                                                      <div className="flex items-center justify-between">
                                                          <div className="flex items-center">
                                                              <span className="p-1 me-2 flex rounded-full bg-soft-warning"><span className="p-1 bg-yellow-600 rounded-full block"></span></span>
                                                              <h5 className="me-2">On-hold</h5>
                                                              <span className="bg-gray-100 badge rounded-pill">10</span>
                                                          </div>
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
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
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-red-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Patient Feedback</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-red-600 progress-bar" style="width: 15%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">15%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 22 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-30.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-31.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-09.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-11.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                      <div>
                                                          <div className="mb-2 card kanban-card">
                                                              <div className="card-body">
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-green-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Low</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Telemedicine Implementation</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-yellow-600 progress-bar" style="width: 40%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">40%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 22 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-30.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-31.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-09.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-11.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="pt-2">
                                                      <a href="#" className="border flex items-center justify-center btn btn-white border-dashed" data-bs-toggle="modal" data-bs-target="#add_task">
                                                          <i className="me-2 ti ti-plus"></i> New Task
                                                      </a>
                                                  </div>
                                              </div>
                                              <div className="p-3 rounded w-full bg-transparent-secondary">
                                                  <div className="bg-white p-2 rounded mb-2">
                                                      <div className="flex items-center justify-between">
                                                          <div className="flex items-center">
                                                              <span className="p-1 me-2 flex rounded-full bg-soft-skyblue"><span className="p-1 rounded-full block bg-skyblue"></span></span>
                                                              <h5 className="me-2">Review</h5>
                                                              <span className="bg-gray-100 badge rounded-pill">10</span>
                                                          </div>
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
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
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-yellow-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Medium</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Patient Feedback</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-green-600 progress-bar" style="width: 100%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">100%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 16 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-30.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-31.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-09.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-11.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                      <div>
                                                          <div className="mb-2 card kanban-card">
                                                              <div className="card-body">
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-red-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Appointment Scheduling</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-green-600 progress-bar" style="width: 100%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">100%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 24 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-20.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-21.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-22.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-23.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-24.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="pt-2">
                                                      <a href="#" className="border flex items-center justify-center btn btn-white border-dashed" data-bs-toggle="modal" data-bs-target="#add_task">
                                                          <i className="me-2 ti ti-plus"></i> New Task
                                                      </a>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="tab-pane fade" id="pills-contact" role="tabpanel">
                                          <div className="overflow-auto pb-4 flex items-start project-status">
                                              <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                                  <div className="bg-white p-2 rounded mb-2">
                                                      <div className="flex items-center justify-between">
                                                          <div className="flex items-center">
                                                              <span className="p-1 me-2 flex rounded-full bg-transparent-purple"><span className="p-1 rounded-full block bg-purple"></span></span>
                                                              <h5 className="me-2">To Do</h5>
                                                              <span className="bg-gray-100 badge rounded-pill">02</span>
                                                          </div>
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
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
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-red-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Payment Gateway</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100">
                                                                          <div className="bg-yellow-600 progress-bar" style="width: 40%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">40%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 18 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                      <div>
                                                          <div className="mb-2 card kanban-card">
                                                              <div className="card-body">
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-yellow-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Medium</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Patient appointment booking</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-red-600 progress-bar" style="width: 20%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">20%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 15 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-04.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="pt-2">
                                                      <a href="#" className="border flex items-center justify-center btn btn-white border-dashed" data-bs-toggle="modal" data-bs-target="#add_task">
                                                          <i className="me-2 ti ti-plus"></i> New Task
                                                      </a>
                                                  </div>
                                              </div>
                                              <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                                  <div className="bg-white p-2 rounded mb-2">
                                                      <div className="flex items-center justify-between">
                                                          <div className="flex items-center">
                                                              <span className="p-1 me-2 flex rounded-full bg-soft-pink"><span className="p-1 rounded-full block bg-pink"></span></span>
                                                              <h5 className="me-2">Pending</h5>
                                                              <span className="bg-gray-100 badge rounded-pill">13</span>
                                                          </div>
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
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
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-green-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Low</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Patient appointment booking</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-red-600 progress-bar" style="width: 20%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">20%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 15 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-04.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                      <div>
                                                          <div className="mb-2 card kanban-card">
                                                              <div className="card-body">
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-red-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Payment Gateway</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-yellow-600 progress-bar" style="width: 40%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">40%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 15 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-10.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-11.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-12.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-13.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-14.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="pt-2">
                                                      <a href="#" className="border flex items-center justify-center btn btn-white border-dashed" data-bs-toggle="modal" data-bs-target="#add_task">
                                                          <i className="me-2 ti ti-plus"></i> New Task
                                                      </a>
                                                  </div>
                                              </div>
                                              <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                                  <div className="bg-white p-2 rounded mb-2">
                                                      <div className="flex items-center justify-between">
                                                          <div className="flex items-center">
                                                              <span className="p-1 me-2 flex rounded-full bg-soft-skyblue"><span className="p-1 rounded-full block bg-skyblue"></span></span>
                                                              <h5 className="me-2">Inprogress</h5>
                                                              <span className="bg-gray-100 badge rounded-pill">04</span>
                                                          </div>
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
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
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-red-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Doctor Module</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-yellow-600 progress-bar" style="width: 35%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">35%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 20 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-15.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-17.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-18.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                      <div>
                                                          <div className="mb-2 card kanban-card">
                                                              <div className="card-body">
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-green-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Low</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Inventory and Supplies</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="progress-bar bg-purple" style="width: 60%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">60%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 21 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-20.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-21.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-22.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-23.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-24.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="pt-2">
                                                      <a href="#" className="border flex items-center justify-center btn btn-white border-dashed" data-bs-toggle="modal" data-bs-target="#add_task">
                                                          <i className="me-2 ti ti-plus"></i> New Task
                                                      </a>
                                                  </div>
                                              </div>
                                              <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                                  <div className="bg-white p-2 rounded mb-2">
                                                      <div className="flex items-center justify-between">
                                                          <div className="flex items-center">
                                                              <span className="p-1 me-2 flex rounded-full bg-soft-success"><span className="p-1 bg-green-600 rounded-full block"></span></span>
                                                              <h5 className="me-2">Completed</h5>
                                                              <span className="bg-gray-100 badge rounded-pill">10</span>
                                                          </div>
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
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
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-yellow-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Medium</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Billing and Payments</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-green-600 progress-bar" style="width: 100%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">100%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 22 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-25.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-26.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-27.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-28.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="pt-2">
                                                      <a href="#" className="border flex items-center justify-center btn btn-white border-dashed" data-bs-toggle="modal" data-bs-target="#add_task">
                                                          <i className="me-2 ti ti-plus"></i> New Task
                                                      </a>
                                                  </div>
                                              </div>
                                              <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                                  <div className="bg-white p-2 rounded mb-2">
                                                      <div className="flex items-center justify-between">
                                                          <div className="flex items-center">
                                                              <span className="p-1 me-2 flex rounded-full bg-soft-warning"><span className="p-1 bg-yellow-600 rounded-full block"></span></span>
                                                              <h5 className="me-2">On-hold</h5>
                                                              <span className="bg-gray-100 badge rounded-pill">10</span>
                                                          </div>
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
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
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-red-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Patient Feedback</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-red-600 progress-bar" style="width: 15%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">15%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 22 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-30.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-31.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-09.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-11.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                      <div>
                                                          <div className="mb-2 card kanban-card">
                                                              <div className="card-body">
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-green-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Low</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Telemedicine Implementation</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-yellow-600 progress-bar" style="width: 40%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">40%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 22 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-30.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-31.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-09.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-11.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="pt-2">
                                                      <a href="#" className="border flex items-center justify-center btn btn-white border-dashed" data-bs-toggle="modal" data-bs-target="#add_task">
                                                          <i className="me-2 ti ti-plus"></i> New Task
                                                      </a>
                                                  </div>
                                              </div>
                                              <div className="p-3 rounded w-full bg-transparent-secondary">
                                                  <div className="bg-white p-2 rounded mb-2">
                                                      <div className="flex items-center justify-between">
                                                          <div className="flex items-center">
                                                              <span className="p-1 me-2 flex rounded-full bg-soft-skyblue"><span className="p-1 rounded-full block bg-skyblue"></span></span>
                                                              <h5 className="me-2">Review</h5>
                                                              <span className="bg-gray-100 badge rounded-pill">10</span>
                                                          </div>
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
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
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-yellow-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Medium</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Patient Feedback</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-green-600 progress-bar" style="width: 100%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">100%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 16 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-30.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-31.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-09.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-11.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                      <div>
                                                          <div className="mb-2 card kanban-card">
                                                              <div className="card-body">
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-red-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Appointment Scheduling</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-green-600 progress-bar" style="width: 100%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">100%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 24 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-20.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-21.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-22.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-23.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-24.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="pt-2">
                                                      <a href="#" className="border flex items-center justify-center btn btn-white border-dashed" data-bs-toggle="modal" data-bs-target="#add_task">
                                                          <i className="me-2 ti ti-plus"></i> New Task
                                                      </a>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="tab-pane fade" id="pills-medium" role="tabpanel">
                                          <div className="overflow-auto pb-4 flex items-start project-status">
                                              <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                                  <div className="bg-white p-2 rounded mb-2">
                                                      <div className="flex items-center justify-between">
                                                          <div className="flex items-center">
                                                              <span className="p-1 me-2 flex rounded-full bg-transparent-purple"><span className="p-1 rounded-full block bg-purple"></span></span>
                                                              <h5 className="me-2">To Do</h5>
                                                              <span className="bg-gray-100 badge rounded-pill">02</span>
                                                          </div>
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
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
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-red-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Payment Gateway</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100">
                                                                          <div className="bg-yellow-600 progress-bar" style="width: 40%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">40%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 18 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                      <div>
                                                          <div className="mb-2 card kanban-card">
                                                              <div className="card-body">
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-yellow-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Medium</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Patient appointment booking</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-red-600 progress-bar" style="width: 20%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">20%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 15 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-04.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="pt-2">
                                                      <a href="#" className="border flex items-center justify-center btn btn-white border-dashed" data-bs-toggle="modal" data-bs-target="#add_task">
                                                          <i className="me-2 ti ti-plus"></i> New Task
                                                      </a>
                                                  </div>
                                              </div>
                                              <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                                  <div className="bg-white p-2 rounded mb-2">
                                                      <div className="flex items-center justify-between">
                                                          <div className="flex items-center">
                                                              <span className="p-1 me-2 flex rounded-full bg-soft-pink"><span className="p-1 rounded-full block bg-pink"></span></span>
                                                              <h5 className="me-2">Pending</h5>
                                                              <span className="bg-gray-100 badge rounded-pill">13</span>
                                                          </div>
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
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
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-green-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Low</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Patient appointment booking</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-red-600 progress-bar" style="width: 20%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">20%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 15 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-04.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                      <div>
                                                          <div className="mb-2 card kanban-card">
                                                              <div className="card-body">
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-red-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Payment Gateway</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-yellow-600 progress-bar" style="width: 40%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">40%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 15 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-10.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-11.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-12.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-13.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-14.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="pt-2">
                                                      <a href="#" className="border flex items-center justify-center btn btn-white border-dashed" data-bs-toggle="modal" data-bs-target="#add_task">
                                                          <i className="me-2 ti ti-plus"></i> New Task
                                                      </a>
                                                  </div>
                                              </div>
                                              <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                                  <div className="bg-white p-2 rounded mb-2">
                                                      <div className="flex items-center justify-between">
                                                          <div className="flex items-center">
                                                              <span className="p-1 me-2 flex rounded-full bg-soft-skyblue"><span className="p-1 rounded-full block bg-skyblue"></span></span>
                                                              <h5 className="me-2">Inprogress</h5>
                                                              <span className="bg-gray-100 badge rounded-pill">04</span>
                                                          </div>
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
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
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-red-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Doctor Module</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-yellow-600 progress-bar" style="width: 35%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">35%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 20 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-15.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-17.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-18.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                      <div>
                                                          <div className="mb-2 card kanban-card">
                                                              <div className="card-body">
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-green-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Low</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Inventory and Supplies</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="progress-bar bg-purple" style="width: 60%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">60%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 21 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-20.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-21.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-22.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-23.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-24.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="pt-2">
                                                      <a href="#" className="border flex items-center justify-center btn btn-white border-dashed" data-bs-toggle="modal" data-bs-target="#add_task">
                                                          <i className="me-2 ti ti-plus"></i> New Task
                                                      </a>
                                                  </div>
                                              </div>
                                              <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                                  <div className="bg-white p-2 rounded mb-2">
                                                      <div className="flex items-center justify-between">
                                                          <div className="flex items-center">
                                                              <span className="p-1 me-2 flex rounded-full bg-soft-success"><span className="p-1 bg-green-600 rounded-full block"></span></span>
                                                              <h5 className="me-2">Completed</h5>
                                                              <span className="bg-gray-100 badge rounded-pill">10</span>
                                                          </div>
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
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
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-yellow-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Medium</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Billing and Payments</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-green-600 progress-bar" style="width: 100%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">100%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 22 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-25.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-26.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-27.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-28.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="pt-2">
                                                      <a href="#" className="border flex items-center justify-center btn btn-white border-dashed" data-bs-toggle="modal" data-bs-target="#add_task">
                                                          <i className="me-2 ti ti-plus"></i> New Task
                                                      </a>
                                                  </div>
                                              </div>
                                              <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                                  <div className="bg-white p-2 rounded mb-2">
                                                      <div className="flex items-center justify-between">
                                                          <div className="flex items-center">
                                                              <span className="p-1 me-2 flex rounded-full bg-soft-warning"><span className="p-1 bg-yellow-600 rounded-full block"></span></span>
                                                              <h5 className="me-2">On-hold</h5>
                                                              <span className="bg-gray-100 badge rounded-pill">10</span>
                                                          </div>
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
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
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-red-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Patient Feedback</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-red-600 progress-bar" style="width: 15%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">15%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 22 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-30.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-31.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-09.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-11.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                      <div>
                                                          <div className="mb-2 card kanban-card">
                                                              <div className="card-body">
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-green-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Low</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Telemedicine Implementation</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-yellow-600 progress-bar" style="width: 40%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">40%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 22 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-30.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-31.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-09.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-11.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="pt-2">
                                                      <a href="#" className="border flex items-center justify-center btn btn-white border-dashed" data-bs-toggle="modal" data-bs-target="#add_task">
                                                          <i className="me-2 ti ti-plus"></i> New Task
                                                      </a>
                                                  </div>
                                              </div>
                                              <div className="p-3 rounded w-full bg-transparent-secondary">
                                                  <div className="bg-white p-2 rounded mb-2">
                                                      <div className="flex items-center justify-between">
                                                          <div className="flex items-center">
                                                              <span className="p-1 me-2 flex rounded-full bg-soft-skyblue"><span className="p-1 rounded-full block bg-skyblue"></span></span>
                                                              <h5 className="me-2">Review</h5>
                                                              <span className="bg-gray-100 badge rounded-pill">10</span>
                                                          </div>
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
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
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-yellow-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Medium</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Patient Feedback</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-green-600 progress-bar" style="width: 100%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">100%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 16 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-30.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-31.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-09.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-11.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                      <div>
                                                          <div className="mb-2 card kanban-card">
                                                              <div className="card-body">
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-red-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Appointment Scheduling</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-green-600 progress-bar" style="width: 100%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">100%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 24 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-20.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-21.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-22.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-23.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-24.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="pt-2">
                                                      <a href="#" className="border flex items-center justify-center btn btn-white border-dashed" data-bs-toggle="modal" data-bs-target="#add_task">
                                                          <i className="me-2 ti ti-plus"></i> New Task
                                                      </a>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="tab-pane fade" id="pills-low" role="tabpanel">
                                          <div className="overflow-auto pb-4 flex items-start project-status">
                                              <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                                  <div className="bg-white p-2 rounded mb-2">
                                                      <div className="flex items-center justify-between">
                                                          <div className="flex items-center">
                                                              <span className="p-1 me-2 flex rounded-full bg-transparent-purple"><span className="p-1 rounded-full block bg-purple"></span></span>
                                                              <h5 className="me-2">To Do</h5>
                                                              <span className="bg-gray-100 badge rounded-pill">02</span>
                                                          </div>
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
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
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-red-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Payment Gateway</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100">
                                                                          <div className="bg-yellow-600 progress-bar" style="width: 40%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">40%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 18 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                      <div>
                                                          <div className="mb-2 card kanban-card">
                                                              <div className="card-body">
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-yellow-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Medium</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Patient appointment booking</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-red-600 progress-bar" style="width: 20%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">20%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 15 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-04.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="pt-2">
                                                      <a href="#" className="border flex items-center justify-center btn btn-white border-dashed" data-bs-toggle="modal" data-bs-target="#add_task">
                                                          <i className="me-2 ti ti-plus"></i> New Task
                                                      </a>
                                                  </div>
                                              </div>
                                              <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                                  <div className="bg-white p-2 rounded mb-2">
                                                      <div className="flex items-center justify-between">
                                                          <div className="flex items-center">
                                                              <span className="p-1 me-2 flex rounded-full bg-soft-pink"><span className="p-1 rounded-full block bg-pink"></span></span>
                                                              <h5 className="me-2">Pending</h5>
                                                              <span className="bg-gray-100 badge rounded-pill">13</span>
                                                          </div>
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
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
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-green-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Low</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Patient appointment booking</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-red-600 progress-bar" style="width: 20%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">20%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 15 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-04.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                      <div>
                                                          <div className="mb-2 card kanban-card">
                                                              <div className="card-body">
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-red-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Payment Gateway</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-yellow-600 progress-bar" style="width: 40%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">40%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 15 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-10.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-11.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-12.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-13.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-14.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="pt-2">
                                                      <a href="#" className="border flex items-center justify-center btn btn-white border-dashed" data-bs-toggle="modal" data-bs-target="#add_task">
                                                          <i className="me-2 ti ti-plus"></i> New Task
                                                      </a>
                                                  </div>
                                              </div>
                                              <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                                  <div className="bg-white p-2 rounded mb-2">
                                                      <div className="flex items-center justify-between">
                                                          <div className="flex items-center">
                                                              <span className="p-1 me-2 flex rounded-full bg-soft-skyblue"><span className="p-1 rounded-full block bg-skyblue"></span></span>
                                                              <h5 className="me-2">Inprogress</h5>
                                                              <span className="bg-gray-100 badge rounded-pill">04</span>
                                                          </div>
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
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
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-red-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Doctor Module</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-yellow-600 progress-bar" style="width: 35%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">35%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 20 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-15.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-17.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-18.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                      <div>
                                                          <div className="mb-2 card kanban-card">
                                                              <div className="card-body">
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-green-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Low</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Inventory and Supplies</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="progress-bar bg-purple" style="width: 60%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">60%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 21 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-20.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-21.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-22.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-23.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-24.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="pt-2">
                                                      <a href="#" className="border flex items-center justify-center btn btn-white border-dashed" data-bs-toggle="modal" data-bs-target="#add_task">
                                                          <i className="me-2 ti ti-plus"></i> New Task
                                                      </a>
                                                  </div>
                                              </div>
                                              <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                                  <div className="bg-white p-2 rounded mb-2">
                                                      <div className="flex items-center justify-between">
                                                          <div className="flex items-center">
                                                              <span className="p-1 me-2 flex rounded-full bg-soft-success"><span className="p-1 bg-green-600 rounded-full block"></span></span>
                                                              <h5 className="me-2">Completed</h5>
                                                              <span className="bg-gray-100 badge rounded-pill">10</span>
                                                          </div>
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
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
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-yellow-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Medium</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Billing and Payments</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-green-600 progress-bar" style="width: 100%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">100%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 22 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-25.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-26.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-27.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-28.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="pt-2">
                                                      <a href="#" className="border flex items-center justify-center btn btn-white border-dashed" data-bs-toggle="modal" data-bs-target="#add_task">
                                                          <i className="me-2 ti ti-plus"></i> New Task
                                                      </a>
                                                  </div>
                                              </div>
                                              <div className="p-3 rounded me-3 w-full bg-transparent-secondary">
                                                  <div className="bg-white p-2 rounded mb-2">
                                                      <div className="flex items-center justify-between">
                                                          <div className="flex items-center">
                                                              <span className="p-1 me-2 flex rounded-full bg-soft-warning"><span className="p-1 bg-yellow-600 rounded-full block"></span></span>
                                                              <h5 className="me-2">On-hold</h5>
                                                              <span className="bg-gray-100 badge rounded-pill">10</span>
                                                          </div>
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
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
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-red-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Patient Feedback</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-red-600 progress-bar" style="width: 15%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">15%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 22 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-30.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-31.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-09.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-11.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                      <div>
                                                          <div className="mb-2 card kanban-card">
                                                              <div className="card-body">
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-green-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Low</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Telemedicine Implementation</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-yellow-600 progress-bar" style="width: 40%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">40%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 22 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-30.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-31.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-09.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-11.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="pt-2">
                                                      <a href="#" className="border flex items-center justify-center btn btn-white border-dashed" data-bs-toggle="modal" data-bs-target="#add_task">
                                                          <i className="me-2 ti ti-plus"></i> New Task
                                                      </a>
                                                  </div>
                                              </div>
                                              <div className="p-3 rounded w-full bg-transparent-secondary">
                                                  <div className="bg-white p-2 rounded mb-2">
                                                      <div className="flex items-center justify-between">
                                                          <div className="flex items-center">
                                                              <span className="p-1 me-2 flex rounded-full bg-soft-skyblue"><span className="p-1 rounded-full block bg-skyblue"></span></span>
                                                              <h5 className="me-2">Review</h5>
                                                              <span className="bg-gray-100 badge rounded-pill">10</span>
                                                          </div>
                                                          <div className="dropdown">
                                                              <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                  <i className="ti ti-dots-vertical"></i>
                                                              </a>
                                                              <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                  <li>
                                                                      <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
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
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-yellow-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>Medium</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Patient Feedback</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-green-600 progress-bar" style="width: 100%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">100%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 16 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-30.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-31.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-09.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-11.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                      <div>
                                                          <div className="mb-2 card kanban-card">
                                                              <div className="card-body">
                                                                  <div className="mb-3 flex items-center justify-between">
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge bg-outline-dark">Web Layout</span>
                                                                          <span className="bg-red-600 flex items-center justify-center badge badge-xs"><i className="me-1 fas fa-circle fs-6"></i>High</span>
                                                                      </div>
                                                                      <div className="dropdown">
                                                                          <a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
                                                                              <i className="ti ti-dots-vertical"></i>
                                                                          </a>
                                                                          <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-2 ti ti-edit"></i>Edit</a>
                                                                              </li>
                                                                              <li>
                                                                                  <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-2 ti ti-trash"></i>Delete</a>
                                                                              </li>
                                                                          </ul>
                                                                      </div>
                                                                  </div>
                                                                  <div className="mb-2">
                                                                      <h6 className="flex items-center">Appointment Scheduling</h6>
                                                                  </div>
                                                                  <div className="mb-2 flex items-center">
                                                                      <div className="flex-1 progress progress-sm" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="20">
                                                                          <div className="bg-green-600 progress-bar" style="width: 100%"></div>
                                                                      </div>
                                                                      <span className="ms-2 font-medium block text-gray-9">100%</span>
                                                                  </div>
                                                                  <p className="mb-0 font-medium">Due on : <span className="text-gray-9"> 24 Apr 2024</span></p>
                                                                  <div className="pt-2 mt-2 flex items-center justify-between border-t">
                                                                      <div className="me-3 avatar-list-stacked avatar-group-sm">
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-20.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-21.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-22.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-23.jpg" alt="img" />
          																</span>
                                                                          <span className="avatar avatar-rounded">
          																	<img className="border border-white" src="/assets/img/profiles/avatar-24.jpg" alt="img" />
          																</span>
                                                                          <span className="bg-primary text-xs avatar avatar-rounded">
          																	1+
          																</span>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="javascript:void(0);" className="me-2 flex items-center text-gray-900"><i className="me-1 ti ti-message-circle text-gray"></i>14</a>
                                                                          <a href="javascript:void(0);" className="flex items-center text-gray-900"><i className="me-1 ti ti-paperclip text-gray"></i>14</a>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="pt-2">
                                                      <a href="#" className="border flex items-center justify-center btn btn-white border-dashed" data-bs-toggle="modal" data-bs-target="#add_task">
                                                          <i className="me-2 ti ti-plus"></i> New Task
                                                      </a>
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
                          <p>Designed &amp; Developed By <a href="#" className="text-primary">Dreams</a></p>
                      </div>
        </div>
      </div>
    </MainWrapper>
  );
}
