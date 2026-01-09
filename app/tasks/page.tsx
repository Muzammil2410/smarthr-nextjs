import { MainWrapper } from "@/components/layout/main-wrapper";

export default function TasksPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
                          
                          <div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
                              <div className="my-auto mb-2">
                                  <h2 className="mb-1">Tasks</h2>
                                  <nav>
                                      <ol className="mb-0 breadcrumb">
                                          <li className="breadcrumb-item">
                                              <a href="/dashboard"><i className="ti ti-smart-home"></i></a>
                                          </li>
                                          <li className="breadcrumb-item">
                                              Employee
                                          </li>
                                          <li className="breadcrumb-item active" aria-current="page">Tasks</li>
                                      </ol>
                                  </nav>
                              </div>
                              <div className="flex my-xl-auto right-content">
                                  <div className="mb-2">
                                      <a href="#" data-bs-toggle="modal" data-bs-target="#add_task" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Task</a>
                                  </div>
                                  <div className="ms-2 mb-0 head-icons">
                                      <a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
                                          <i className="ti ti-chevrons-up"></i>
                                      </a>
                                  </div>
                              </div>
                          </div>
                          
          
                          <div className="row">
                              <div className="col-xl-4">
                                  <div>
                                      <div className="card">
                                          <div className="card-body">
                                              <div className="pb-3 mb-3 flex items-center border-b">
                                                  <a href="/task-details" className="flex-shrink-0 me-2">
                                                      <img src="/assets/img/social/project-01.svg" alt="Img" />
                                                  </a>
                                                  <div>
                                                      <h6 className="mb-1"><a href="/task-details">Hospital Administration</a></h6>
                                                      <div className="flex items-center">
                                                          <span>8 tasks</span>
                                                          <span className="mx-1"><i className="text-primary ti ti-point-filled"></i></span>
                                                          <span>15 &nbsp;Completed</span>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="row">
                                                  <div className="col-sm-4">
                                                      <div className="mb-3">
                                                          <span className="mb-1 block">Deadline</span>
                                                          <p className="text-gray-900">31 July 2025</p>
                                                      </div>
                                                  </div>
                                                  <div className="col-sm-4">
                                                      <div className="mb-3">
                                                          <span className="mb-1 block">Value</span>
                                                          <p className="text-gray-900">$549987</p>
                                                      </div>
                                                  </div>
                                                  <div className="col-sm-4">
                                                      <div className="mb-3">
                                                          <span className="mb-1 block">Project Lead</span>
                                                          <h6 className="font-normal flex items-center">
          													<img className="me-1 rounded-full avatar avatar-xs" src="/assets/img/profiles/avatar-01.jpg" alt="Img" />
          													Leona
          												</h6>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="p-2 bg-gray-100">
                                                  <div className="items-center row">
                                                      <div className="col-6">
                                                          <span className="font-medium flex items-center">
          													<i className="me-2 text-primary ti ti-clock"></i>Total 565 Hrs
          												</span>
                                                      </div>
                                                      <div className="col-6">
                                                          <div>
                                                              <div className="mb-1 flex items-center justify-between">
                                                                  <small className="text-gray-900">54% Completed</small>
                                                              </div>
                                                              <div className="progress progress-xs">
                                                                  <div className="bg-blue-600 progress-bar" role="progressbar" style="width: 54%"></div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="card">
                                          <div className="card-body">
                                              <div className="pb-3 mb-3 flex items-center border-b">
                                                  <a href="/task-details" className="flex-shrink-0 me-2">
                                                      <img src="/assets/img/social/project-02.svg" alt="Img" />
                                                  </a>
                                                  <div>
                                                      <h6 className="mb-1"><a href="/task-details">Educational Platform </a></h6>
                                                      <div className="flex items-center">
                                                          <span>22 tasks</span>
                                                          <span className="mx-1"><i className="text-primary ti ti-point-filled"></i></span>
                                                          <span>15 Completed</span>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="row">
                                                  <div className="col-sm-4">
                                                      <div className="mb-3">
                                                          <span className="mb-1 block">Deadline</span>
                                                          <p className="text-gray-900">20 Aug 2025</p>
                                                      </div>
                                                  </div>
                                                  <div className="col-sm-4">
                                                      <div className="mb-3">
                                                          <span className="mb-1 block">Value</span>
                                                          <p className="text-gray-900">$549987</p>
                                                      </div>
                                                  </div>
                                                  <div className="col-sm-4">
                                                      <div className="mb-3">
                                                          <span className="mb-1 block">Project Lead</span>
                                                          <h6 className="font-normal flex items-center">
          													<img className="me-1 rounded-full avatar avatar-xs" src="/assets/img/profiles/avatar-06.jpg" alt="Img" />
          													Harvey Smith
          												</h6>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="p-2 bg-gray-100">
                                                  <div className="items-center row">
                                                      <div className="col-6">
                                                          <span className="font-medium flex items-center">
          													<i className="me-2 text-primary ti ti-clock"></i>Total 700 Hrs
          												</span>
                                                      </div>
                                                      <div className="col-6">
                                                          <div>
                                                              <div className="mb-1 flex items-center justify-between">
                                                                  <small className="text-gray-900">89% Completed</small>
                                                              </div>
                                                              <div className="progress progress-xs">
                                                                  <div className="bg-green-600 progress-bar" role="progressbar" style="width: 75%"></div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="card">
                                          <div className="card-body">
                                              <div className="pb-3 mb-3 flex items-center border-b">
                                                  <a href="/task-details" className="flex-shrink-0 me-2">
                                                      <img src="/assets/img/social/project-04.svg" alt="Img" />
                                                  </a>
                                                  <div>
                                                      <h6 className="mb-1"><a href="/task-details">Chat & Call  Mobile App</a></h6>
                                                      <div className="flex items-center">
                                                          <span>20 tasks</span>
                                                          <span className="mx-1"><i className="text-primary ti ti-point-filled"></i></span>
                                                          <span>10 Completed</span>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="row">
                                                  <div className="col-sm-4">
                                                      <div className="mb-3">
                                                          <span className="mb-1 block">Deadline</span>
                                                          <p className="text-gray-900">18 Oct 2025</p>
                                                      </div>
                                                  </div>
                                                  <div className="col-sm-4">
                                                      <div className="mb-3">
                                                          <span className="mb-1 block">Value</span>
                                                          <p className="text-gray-900">$345987</p>
                                                      </div>
                                                  </div>
                                                  <div className="col-sm-4">
                                                      <div className="mb-3">
                                                          <span className="mb-1 block">Project Lead</span>
                                                          <h6 className="font-normal flex items-center">
          													<img className="me-1 rounded-full avatar avatar-xs" src="/assets/img/profiles/avatar-27.jpg" alt="Img" />
          													Stephan Peralt
          												</h6>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="p-2 bg-gray-100">
                                                  <div className="items-center row">
                                                      <div className="col-6">
                                                          <span className="font-medium flex items-center">
          													<i className="me-2 text-primary ti ti-clock"></i>Total 700 Hrs
          												</span>
                                                      </div>
                                                      <div className="col-6">
                                                          <div>
                                                              <div className="mb-1 flex items-center justify-between">
                                                                  <small className="text-gray-900">61% Completed</small>
                                                              </div>
                                                              <div className="progress progress-xs">
                                                                  <div className="progress-bar bg-purple" role="progressbar" style="width: 61%"></div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="card">
                                          <div className="card-body">
                                              <div className="pb-3 mb-3 flex items-center border-b">
                                                  <a href="/task-details" className="flex-shrink-0 me-2">
                                                      <img src="/assets/img/social/project-05.svg" alt="Img" />
                                                  </a>
                                                  <div>
                                                      <h6 className="mb-1"><a href="/task-details">Travel Planning Website</a></h6>
                                                      <div className="flex items-center">
                                                          <span>18 tasks</span>
                                                          <span className="mx-1"><i className="text-primary ti ti-point-filled"></i></span>
                                                          <span>12 Completed</span>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="row">
                                                  <div className="col-sm-4">
                                                      <div className="mb-3">
                                                          <span className="mb-1 block">Deadline</span>
                                                          <p className="text-gray-900">23 Nov 2025</p>
                                                      </div>
                                                  </div>
                                                  <div className="col-sm-4">
                                                      <div className="mb-3">
                                                          <span className="mb-1 block">Value</span>
                                                          <p className="text-gray-900">$563987</p>
                                                      </div>
                                                  </div>
                                                  <div className="col-sm-4">
                                                      <div className="mb-3">
                                                          <span className="mb-1 block">Project Lead</span>
                                                          <h6 className="font-normal flex items-center">
          													<img className="me-1 rounded-full avatar avatar-xs" src="/assets/img/profiles/avatar-23.jpg" alt="Img" />
          													Doglas Martini
          												</h6>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="p-2 bg-gray-100">
                                                  <div className="items-center row">
                                                      <div className="col-6">
                                                          <span className="font-medium flex items-center">
          													<i className="me-2 text-primary ti ti-clock"></i>Total 700 Hrs
          												</span>
                                                      </div>
                                                      <div className="col-6">
                                                          <div>
                                                              <div className="mb-1 flex items-center justify-between">
                                                                  <small className="text-gray-900">21% Completed</small>
                                                              </div>
                                                              <div className="progress progress-xs">
                                                                  <div className="bg-red-600 progress-bar" role="progressbar" style="width: 21%"></div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-8">
                                  <div className="row">
                                      <div className="col-lg-5">
                                          <div className="flex-wrap mb-3 flex items-center row-gap-3">
                                              <h6 className="me-2">Priority</h6>
                                              <ul className="border p-1 rounded inline-flex bg-gray-100 nav nav-pills todo-tabs" id="pills-tab" role="tablist">
                                                  <li className="nav-item" role="presentation">
                                                      <button className="py-3 flex items-center justify-center nav-link btn btn-sm btn-icon w-auto active" data-bs-toggle="pill" data-bs-target="#pills-home" type="button" role="tab" aria-selected="true">All</button>
                                                  </li>
                                                  <li className="nav-item" role="presentation">
                                                      <button className="py-3 flex items-center justify-center nav-link btn btn-sm btn-icon w-auto" data-bs-toggle="pill" data-bs-target="#pills-contact" type="button" role="tab" aria-selected="false" tabindex="-1">High</button>
                                                  </li>
                                                  <li className="nav-item" role="presentation">
                                                      <button className="py-3 flex items-center justify-center nav-link btn btn-sm btn-icon w-auto" data-bs-toggle="pill" data-bs-target="#pills-medium" type="button" role="tab" aria-selected="false" tabindex="-1">Medium</button>
                                                  </li>
                                                  <li className="nav-item" role="presentation">
                                                      <button className="py-3 flex items-center justify-center nav-link btn btn-sm btn-icon w-auto" data-bs-toggle="pill" data-bs-target="#pills-low" type="button" role="tab" aria-selected="false" tabindex="-1">Low</button>
                                                  </li>
                                              </ul>
                                          </div>
                                      </div>
                                      <div className="col-lg-7">
                                          <div className="flex-wrap mb-3 flex items-center justify-content-lg-end row-gap-3">
                                              <div className="me-2 relative input-icon w-120">
                                                  <span className="input-icon-addon">
          											<i className="ti ti-calendar"></i>
          										</span>
                                                  <input type="text" className="form-control datetimepicker" placeholder="Due Date" />
                                              </div>
                                              <div className="me-2 dropdown">
                                                  <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          											All Tags
          										</a>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">All Tags</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Internal</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Projects</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Meetings</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Reminder</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Research</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                              <div className="flex items-center">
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
                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item">Priority</a>
                                                          </li>
                                                          <li>
                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item">Due Date</a>
                                                          </li>
                                                      </ul>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                                  <div className="tab-content" id="pills-tabContent">
                                      <div className="tab-pane fade show active" id="pills-home" role="tabpanel">
                                          <div className="card">
                                              <div className="card-body">
                                                  <h5 className="mb-3">Hospital Administration</h5>
                                                  <div className="p-2 rounded bg-gray-100">
                                                      <span className="mb-1 block">Tasks Done</span>
                                                      <h4 className="mb-2">41 / 43</h4>
                                                      <div className="mb-2 progress progress-xs">
                                                          <div className="bg-blue-600 progress-bar" role="progressbar" style="width: 84%;"></div>
                                                      </div>
                                                      <p>84% Completed</p>
                                                  </div>
                                              </div>
                                          </div>
                                          <div className="mb-3 pb-3 text-right border-b">
                                              <div className="dropdown">
                                                  <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                      <i className="me-1 ti ti-file-export"></i> Mark All as Completed
                                                  </a>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">All Tags</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Internal</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Projects</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Meetings</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Reminder</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Research</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                          </div>
                                          <div className="mb-4 list-group list-group-flush">
                                              <div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
                                                  <div className="items-center row row-gap-3">
                                                      <div className="col-lg-6 col-md-7">
                                                          <div className="flex-wrap flex items-center todo-inbox-check row-gap-3">
                                                              <span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
                                                              <div className="me-2 form-check form-check-md">
                                                                  <input className="form-check-input" type="checkbox" />
                                                              </div>
                                                              <span className="me-2 flex items-center rating-select"><i className="ti ti-star-filled filled"></i></span>
                                                              <div className="strike-info">
                                                                  <h4 className="text-sm truncate">Patient appointment booking</h4>
                                                              </div>
                                                              <span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>15 Jan 2025</span>
                                                          </div>
                                                      </div>
                                                      <div className="col-lg-6 col-md-5">
                                                          <div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
                                                              <span className="me-3 badge badge-skyblue">Web Design</span>
                                                              <span className="me-3 inline-flex items-center badge bg-soft-pink"><i className="me-1 fas fa-circle fs-6"></i>Onhold</span>
                                                              <div className="flex items-center">
                                                                  <div className="avatar-list-stacked avatar-group-sm">
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-13.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-14.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-15.jpg" alt="img" />
          															</span>
                                                                  </div>
                                                                  <div className="ms-2 dropdown">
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
                                                                          <li>
                                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#view_todo"><i className="me-2 ti ti-eye"></i>View</a>
                                                                          </li>
                                                                      </ul>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
                                                  <div className="items-center row row-gap-3">
                                                      <div className="col-md-7">
                                                          <div className="flex-wrap flex items-center todo-inbox-check row-gap-3">
                                                              <span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
                                                              <div className="me-2 form-check form-check-md">
                                                                  <input className="form-check-input" type="checkbox" />
                                                              </div>
                                                              <span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
                                                              <div className="strike-info">
                                                                  <h4 className="text-sm truncate">Appointment booking with payment gateway</h4>
                                                              </div>
                                                              <span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>25 May 2024</span>
                                                          </div>
                                                      </div>
                                                      <div className="col-md-5">
                                                          <div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
                                                              <span className="me-3 badge badge-info">Social</span>
                                                              <span className="me-3 flex items-center badge bg-transparent-purple"><i className="me-1 fas fa-circle fs-6"></i>Inprogress</span>
                                                              <div className="flex items-center">
                                                                  <div className="avatar-list-stacked avatar-group-sm">
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-20.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-21.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-22.jpg" alt="img" />
          															</span>
                                                                  </div>
                                                                  <div className="ms-2 dropdown">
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
                                                                          <li>
                                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#view_todo"><i className="me-2 ti ti-eye"></i>View</a>
                                                                          </li>
                                                                      </ul>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
                                                  <div className="items-center row row-gap-3">
                                                      <div className="col-md-7">
                                                          <div className="flex-wrap flex items-center todo-inbox-check row-gap-3 todo-strike-content">
                                                              <span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
                                                              <div className="me-2 form-check form-check-md">
                                                                  <input className="form-check-input" type="checkbox" checked="" />
                                                              </div>
                                                              <span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
                                                              <div className="strike-info">
                                                                  <h4 className="text-sm truncate">Doctor available module</h4>
                                                              </div>
                                                              <span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>15 Jan 2025</span>
                                                          </div>
                                                      </div>
                                                      <div className="col-md-5">
                                                          <div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
                                                              <span className="me-3 badge badge-purple">Meetings</span>
                                                              <span className="me-3 flex items-center badge badge-secondary-transparent"><i className="me-1 fas fa-circle fs-6"></i>Pending</span>
                                                              <div className="flex items-center">
                                                                  <div className="avatar-list-stacked avatar-group-sm">
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-23.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-24.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-25.jpg" alt="img" />
          															</span>
                                                                  </div>
                                                                  <div className="ms-2 dropdown">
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
                                                                          <li>
                                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#view_todo"><i className="me-2 ti ti-eye"></i>View</a>
                                                                          </li>
                                                                      </ul>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
                                                  <div className="items-center row row-gap-3">
                                                      <div className="col-md-7">
                                                          <div className="flex-wrap flex items-center todo-inbox-check row-gap-3 todo-strike-content">
                                                              <span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
                                                              <div className="me-2 form-check form-check-md">
                                                                  <input className="form-check-input" type="checkbox" checked="" />
                                                              </div>
                                                              <span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
                                                              <div className="strike-info">
                                                                  <h4 className="text-sm truncate">Private chat module</h4>
                                                              </div>
                                                              <span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>15 Jan 2025</span>
                                                          </div>
                                                      </div>
                                                      <div className="col-md-5">
                                                          <div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
                                                              <span className="me-3 badge badge-skyblue">Web Design</span>
                                                              <span className="me-3 flex items-center badge badge-purple-transparent"><i className="me-1 fas fa-circle fs-6"></i>Inprogress</span>
                                                              <div className="flex items-center">
                                                                  <div className="avatar-list-stacked avatar-group-sm">
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-28.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-30.jpg" alt="img" />
          															</span>
                                                                  </div>
                                                                  <div className="ms-2 dropdown">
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
                                                                          <li>
                                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#view_todo"><i className="me-2 ti ti-eye"></i>View</a>
                                                                          </li>
                                                                      </ul>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="rounded p-3 list-group-item list-item-hover shadow-sm">
                                                  <div className="items-center row row-gap-3">
                                                      <div className="col-md-7">
                                                          <div className="flex-wrap flex items-center todo-inbox-check row-gap-3 todo-strike-content">
                                                              <span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
                                                              <div className="me-2 form-check form-check-md">
                                                                  <input className="form-check-input" type="checkbox" checked="" />
                                                              </div>
                                                              <span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
                                                              <div className="strike-info">
                                                                  <h4 className="text-sm truncate">Patient and Doctor video conferencing</h4>
                                                              </div>
                                                              <span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>15 Jan 2025</span>
                                                          </div>
                                                      </div>
                                                      <div className="col-md-5">
                                                          <div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
                                                              <span className="me-3 badge badge-pink">Research</span>
                                                              <span className="me-3 flex items-center badge badge-purple-transparent"><i className="me-1 fas fa-circle fs-6"></i>Inprogress</span>
                                                              <div className="flex items-center">
                                                                  <div className="avatar-list-stacked avatar-group-sm">
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-18.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-14.jpg" alt="img" />
          															</span>
                                                                  </div>
                                                                  <div className="ms-2 dropdown">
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
                                                                          <li>
                                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#view_todo"><i className="me-2 ti ti-eye"></i>View</a>
                                                                          </li>
                                                                      </ul>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="tab-pane fade" id="pills-contact" role="tabpanel">
                                          <div className="card">
                                              <div className="card-body">
                                                  <h5 className="mb-3">Hospital Administration</h5>
                                                  <div className="p-2 rounded bg-gray-100">
                                                      <span className="mb-1 block">Tasks Done</span>
                                                      <h4 className="mb-2">41 / 43</h4>
                                                      <div className="mb-2 progress progress-xs">
                                                          <div className="bg-blue-600 progress-bar" role="progressbar" style="width: 84%;"></div>
                                                      </div>
                                                      <p>84% Completed</p>
                                                  </div>
                                              </div>
                                          </div>
                                          <div className="mb-3 pb-3 text-right border-b">
                                              <div className="dropdown">
                                                  <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                      <i className="me-1 ti ti-file-export"></i> Mark All as Completed
                                                  </a>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">All Tags</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Internal</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Projects</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Meetings</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Reminder</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Research</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                          </div>
                                          <div className="mb-4 list-group list-group-flush">
                                              <div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
                                                  <div className="items-center row row-gap-3">
                                                      <div className="col-lg-6 col-md-7">
                                                          <div className="flex-wrap flex items-center todo-inbox-check row-gap-3">
                                                              <span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
                                                              <div className="me-2 form-check form-check-md">
                                                                  <input className="form-check-input" type="checkbox" />
                                                              </div>
                                                              <span className="me-2 flex items-center rating-select"><i className="ti ti-star-filled filled"></i></span>
                                                              <div className="strike-info">
                                                                  <h4 className="text-sm truncate">Patient appointment booking</h4>
                                                              </div>
                                                              <span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>15 Jan 2025</span>
                                                          </div>
                                                      </div>
                                                      <div className="col-lg-6 col-md-5">
                                                          <div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
                                                              <span className="me-3 badge badge-skyblue">Web Design</span>
                                                              <span className="me-3 inline-flex items-center badge bg-soft-pink"><i className="me-1 fas fa-circle fs-6"></i>Onhold</span>
                                                              <div className="flex items-center">
                                                                  <div className="avatar-list-stacked avatar-group-sm">
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-13.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-14.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-15.jpg" alt="img" />
          															</span>
                                                                  </div>
                                                                  <div className="ms-2 dropdown">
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
                                                                          <li>
                                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#view_todo"><i className="me-2 ti ti-eye"></i>View</a>
                                                                          </li>
                                                                      </ul>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
                                                  <div className="items-center row row-gap-3">
                                                      <div className="col-md-7">
                                                          <div className="flex-wrap flex items-center todo-inbox-check row-gap-3">
                                                              <span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
                                                              <div className="me-2 form-check form-check-md">
                                                                  <input className="form-check-input" type="checkbox" />
                                                              </div>
                                                              <span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
                                                              <div className="strike-info">
                                                                  <h4 className="text-sm truncate">Appointment booking with payment gateway</h4>
                                                              </div>
                                                              <span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>25 May 2024</span>
                                                          </div>
                                                      </div>
                                                      <div className="col-md-5">
                                                          <div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
                                                              <span className="me-3 badge badge-info">Social</span>
                                                              <span className="me-3 flex items-center badge bg-transparent-purple"><i className="me-1 fas fa-circle fs-6"></i>Inprogress</span>
                                                              <div className="flex items-center">
                                                                  <div className="avatar-list-stacked avatar-group-sm">
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-20.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-21.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-22.jpg" alt="img" />
          															</span>
                                                                  </div>
                                                                  <div className="ms-2 dropdown">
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
                                                                          <li>
                                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#view_todo"><i className="me-2 ti ti-eye"></i>View</a>
                                                                          </li>
                                                                      </ul>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
                                                  <div className="items-center row row-gap-3">
                                                      <div className="col-md-7">
                                                          <div className="flex-wrap flex items-center todo-inbox-check row-gap-3 todo-strike-content">
                                                              <span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
                                                              <div className="me-2 form-check form-check-md">
                                                                  <input className="form-check-input" type="checkbox" checked="" />
                                                              </div>
                                                              <span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
                                                              <div className="strike-info">
                                                                  <h4 className="text-sm truncate">Doctor available module</h4>
                                                              </div>
                                                              <span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>15 Jan 2025</span>
                                                          </div>
                                                      </div>
                                                      <div className="col-md-5">
                                                          <div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
                                                              <span className="me-3 badge badge-purple">Meetings</span>
                                                              <span className="me-3 flex items-center badge badge-secondary-transparent"><i className="me-1 fas fa-circle fs-6"></i>Pending</span>
                                                              <div className="flex items-center">
                                                                  <div className="avatar-list-stacked avatar-group-sm">
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-23.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-24.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-25.jpg" alt="img" />
          															</span>
                                                                  </div>
                                                                  <div className="ms-2 dropdown">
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
                                                                          <li>
                                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#view_todo"><i className="me-2 ti ti-eye"></i>View</a>
                                                                          </li>
                                                                      </ul>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
                                                  <div className="items-center row row-gap-3">
                                                      <div className="col-md-7">
                                                          <div className="flex-wrap flex items-center todo-inbox-check row-gap-3 todo-strike-content">
                                                              <span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
                                                              <div className="me-2 form-check form-check-md">
                                                                  <input className="form-check-input" type="checkbox" checked="" />
                                                              </div>
                                                              <span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
                                                              <div className="strike-info">
                                                                  <h4 className="text-sm truncate">Private chat module</h4>
                                                              </div>
                                                              <span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>15 Jan 2025</span>
                                                          </div>
                                                      </div>
                                                      <div className="col-md-5">
                                                          <div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
                                                              <span className="me-3 badge badge-skyblue">Web Design</span>
                                                              <span className="me-3 flex items-center badge badge-purple-transparent"><i className="me-1 fas fa-circle fs-6"></i>Inprogress</span>
                                                              <div className="flex items-center">
                                                                  <div className="avatar-list-stacked avatar-group-sm">
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-28.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-30.jpg" alt="img" />
          															</span>
                                                                  </div>
                                                                  <div className="ms-2 dropdown">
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
                                                                          <li>
                                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#view_todo"><i className="me-2 ti ti-eye"></i>View</a>
                                                                          </li>
                                                                      </ul>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="rounded p-3 list-group-item list-item-hover shadow-sm">
                                                  <div className="items-center row row-gap-3">
                                                      <div className="col-md-7">
                                                          <div className="flex-wrap flex items-center todo-inbox-check row-gap-3 todo-strike-content">
                                                              <span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
                                                              <div className="me-2 form-check form-check-md">
                                                                  <input className="form-check-input" type="checkbox" checked="" />
                                                              </div>
                                                              <span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
                                                              <div className="strike-info">
                                                                  <h4 className="text-sm truncate">Patient and Doctor video conferencing</h4>
                                                              </div>
                                                              <span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>15 Jan 2025</span>
                                                          </div>
                                                      </div>
                                                      <div className="col-md-5">
                                                          <div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
                                                              <span className="me-3 badge badge-pink">Research</span>
                                                              <span className="me-3 flex items-center badge badge-purple-transparent"><i className="me-1 fas fa-circle fs-6"></i>Inprogress</span>
                                                              <div className="flex items-center">
                                                                  <div className="avatar-list-stacked avatar-group-sm">
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-18.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-14.jpg" alt="img" />
          															</span>
                                                                  </div>
                                                                  <div className="ms-2 dropdown">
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
                                                                          <li>
                                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#view_todo"><i className="me-2 ti ti-eye"></i>View</a>
                                                                          </li>
                                                                      </ul>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="tab-pane fade" id="pills-medium" role="tabpanel">
                                          <div className="card">
                                              <div className="card-body">
                                                  <h5 className="mb-3">Hospital Administration</h5>
                                                  <div className="p-2 rounded bg-gray-100">
                                                      <span className="mb-1 block">Tasks Done</span>
                                                      <h4 className="mb-2">41 / 43</h4>
                                                      <div className="mb-2 progress progress-xs">
                                                          <div className="bg-blue-600 progress-bar" role="progressbar" style="width: 84%;"></div>
                                                      </div>
                                                      <p>84% Completed</p>
                                                  </div>
                                              </div>
                                          </div>
                                          <div className="mb-3 pb-3 text-right border-b">
                                              <div className="dropdown">
                                                  <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                      <i className="me-1 ti ti-file-export"></i> Mark All as Completed
                                                  </a>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">All Tags</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Internal</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Projects</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Meetings</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Reminder</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Research</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                          </div>
                                          <div className="mb-4 list-group list-group-flush">
                                              <div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
                                                  <div className="items-center row row-gap-3">
                                                      <div className="col-lg-6 col-md-7">
                                                          <div className="flex-wrap flex items-center todo-inbox-check row-gap-3">
                                                              <span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
                                                              <div className="me-2 form-check form-check-md">
                                                                  <input className="form-check-input" type="checkbox" />
                                                              </div>
                                                              <span className="me-2 flex items-center rating-select"><i className="ti ti-star-filled filled"></i></span>
                                                              <div className="strike-info">
                                                                  <h4 className="text-sm truncate">Patient appointment booking</h4>
                                                              </div>
                                                              <span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>15 Jan 2025</span>
                                                          </div>
                                                      </div>
                                                      <div className="col-lg-6 col-md-5">
                                                          <div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
                                                              <span className="me-3 badge badge-skyblue">Web Design</span>
                                                              <span className="me-3 inline-flex items-center badge bg-soft-pink"><i className="me-1 fas fa-circle fs-6"></i>Onhold</span>
                                                              <div className="flex items-center">
                                                                  <div className="avatar-list-stacked avatar-group-sm">
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-13.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-14.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-15.jpg" alt="img" />
          															</span>
                                                                  </div>
                                                                  <div className="ms-2 dropdown">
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
                                                                          <li>
                                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#view_todo"><i className="me-2 ti ti-eye"></i>View</a>
                                                                          </li>
                                                                      </ul>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
                                                  <div className="items-center row row-gap-3">
                                                      <div className="col-md-7">
                                                          <div className="flex-wrap flex items-center todo-inbox-check row-gap-3">
                                                              <span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
                                                              <div className="me-2 form-check form-check-md">
                                                                  <input className="form-check-input" type="checkbox" />
                                                              </div>
                                                              <span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
                                                              <div className="strike-info">
                                                                  <h4 className="text-sm truncate">Appointment booking with payment gateway</h4>
                                                              </div>
                                                              <span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>25 May 2024</span>
                                                          </div>
                                                      </div>
                                                      <div className="col-md-5">
                                                          <div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
                                                              <span className="me-3 badge badge-info">Social</span>
                                                              <span className="me-3 flex items-center badge bg-transparent-purple"><i className="me-1 fas fa-circle fs-6"></i>Inprogress</span>
                                                              <div className="flex items-center">
                                                                  <div className="avatar-list-stacked avatar-group-sm">
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-20.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-21.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-22.jpg" alt="img" />
          															</span>
                                                                  </div>
                                                                  <div className="ms-2 dropdown">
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
                                                                          <li>
                                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#view_todo"><i className="me-2 ti ti-eye"></i>View</a>
                                                                          </li>
                                                                      </ul>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
                                                  <div className="items-center row row-gap-3">
                                                      <div className="col-md-7">
                                                          <div className="flex-wrap flex items-center todo-inbox-check row-gap-3 todo-strike-content">
                                                              <span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
                                                              <div className="me-2 form-check form-check-md">
                                                                  <input className="form-check-input" type="checkbox" checked="" />
                                                              </div>
                                                              <span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
                                                              <div className="strike-info">
                                                                  <h4 className="text-sm truncate">Doctor available module</h4>
                                                              </div>
                                                              <span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>15 Jan 2025</span>
                                                          </div>
                                                      </div>
                                                      <div className="col-md-5">
                                                          <div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
                                                              <span className="me-3 badge badge-purple">Meetings</span>
                                                              <span className="me-3 flex items-center badge badge-secondary-transparent"><i className="me-1 fas fa-circle fs-6"></i>Pending</span>
                                                              <div className="flex items-center">
                                                                  <div className="avatar-list-stacked avatar-group-sm">
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-23.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-24.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-25.jpg" alt="img" />
          															</span>
                                                                  </div>
                                                                  <div className="ms-2 dropdown">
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
                                                                          <li>
                                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#view_todo"><i className="me-2 ti ti-eye"></i>View</a>
                                                                          </li>
                                                                      </ul>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
                                                  <div className="items-center row row-gap-3">
                                                      <div className="col-md-7">
                                                          <div className="flex-wrap flex items-center todo-inbox-check row-gap-3 todo-strike-content">
                                                              <span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
                                                              <div className="me-2 form-check form-check-md">
                                                                  <input className="form-check-input" type="checkbox" checked="" />
                                                              </div>
                                                              <span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
                                                              <div className="strike-info">
                                                                  <h4 className="text-sm truncate">Private chat module</h4>
                                                              </div>
                                                              <span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>15 Jan 2025</span>
                                                          </div>
                                                      </div>
                                                      <div className="col-md-5">
                                                          <div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
                                                              <span className="me-3 badge badge-skyblue">Web Design</span>
                                                              <span className="me-3 flex items-center badge badge-purple-transparent"><i className="me-1 fas fa-circle fs-6"></i>Inprogress</span>
                                                              <div className="flex items-center">
                                                                  <div className="avatar-list-stacked avatar-group-sm">
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-28.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-30.jpg" alt="img" />
          															</span>
                                                                  </div>
                                                                  <div className="ms-2 dropdown">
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
                                                                          <li>
                                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#view_todo"><i className="me-2 ti ti-eye"></i>View</a>
                                                                          </li>
                                                                      </ul>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="rounded p-3 list-group-item list-item-hover shadow-sm">
                                                  <div className="items-center row row-gap-3">
                                                      <div className="col-md-7">
                                                          <div className="flex-wrap flex items-center todo-inbox-check row-gap-3 todo-strike-content">
                                                              <span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
                                                              <div className="me-2 form-check form-check-md">
                                                                  <input className="form-check-input" type="checkbox" checked="" />
                                                              </div>
                                                              <span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
                                                              <div className="strike-info">
                                                                  <h4 className="text-sm truncate">Patient and Doctor video conferencing</h4>
                                                              </div>
                                                              <span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>15 Jan 2025</span>
                                                          </div>
                                                      </div>
                                                      <div className="col-md-5">
                                                          <div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
                                                              <span className="me-3 badge badge-pink">Research</span>
                                                              <span className="me-3 flex items-center badge badge-purple-transparent"><i className="me-1 fas fa-circle fs-6"></i>Inprogress</span>
                                                              <div className="flex items-center">
                                                                  <div className="avatar-list-stacked avatar-group-sm">
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-18.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-14.jpg" alt="img" />
          															</span>
                                                                  </div>
                                                                  <div className="ms-2 dropdown">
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
                                                                          <li>
                                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#view_todo"><i className="me-2 ti ti-eye"></i>View</a>
                                                                          </li>
                                                                      </ul>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="tab-pane fade" id="pills-low" role="tabpanel">
                                          <div className="card">
                                              <div className="card-body">
                                                  <h5 className="mb-3">Hospital Administration</h5>
                                                  <div className="p-2 rounded bg-gray-100">
                                                      <span className="mb-1 block">Tasks Done</span>
                                                      <h4 className="mb-2">41 / 43</h4>
                                                      <div className="mb-2 progress progress-xs">
                                                          <div className="bg-blue-600 progress-bar" role="progressbar" style="width: 84%;"></div>
                                                      </div>
                                                      <p>84% Completed</p>
                                                  </div>
                                              </div>
                                          </div>
                                          <div className="mb-3 pb-3 text-right border-b">
                                              <div className="dropdown">
                                                  <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                      <i className="me-1 ti ti-file-export"></i> Mark All as Completed
                                                  </a>
                                                  <ul className="p-3 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">All Tags</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Internal</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Projects</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Meetings</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Reminder</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Research</a>
                                                      </li>
                                                  </ul>
                                              </div>
                                          </div>
                                          <div className="mb-4 list-group list-group-flush">
                                              <div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
                                                  <div className="items-center row row-gap-3">
                                                      <div className="col-lg-6 col-md-7">
                                                          <div className="flex-wrap flex items-center todo-inbox-check row-gap-3">
                                                              <span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
                                                              <div className="me-2 form-check form-check-md">
                                                                  <input className="form-check-input" type="checkbox" />
                                                              </div>
                                                              <span className="me-2 flex items-center rating-select"><i className="ti ti-star-filled filled"></i></span>
                                                              <div className="strike-info">
                                                                  <h4 className="text-sm truncate">Patient appointment booking</h4>
                                                              </div>
                                                              <span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>15 Jan 2025</span>
                                                          </div>
                                                      </div>
                                                      <div className="col-lg-6 col-md-5">
                                                          <div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
                                                              <span className="me-3 badge badge-skyblue">Web Design</span>
                                                              <span className="me-3 inline-flex items-center badge bg-soft-pink"><i className="me-1 fas fa-circle fs-6"></i>Onhold</span>
                                                              <div className="flex items-center">
                                                                  <div className="avatar-list-stacked avatar-group-sm">
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-13.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-14.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-15.jpg" alt="img" />
          															</span>
                                                                  </div>
                                                                  <div className="ms-2 dropdown">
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
                                                                          <li>
                                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#view_todo"><i className="me-2 ti ti-eye"></i>View</a>
                                                                          </li>
                                                                      </ul>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
                                                  <div className="items-center row row-gap-3">
                                                      <div className="col-md-7">
                                                          <div className="flex-wrap flex items-center todo-inbox-check row-gap-3">
                                                              <span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
                                                              <div className="me-2 form-check form-check-md">
                                                                  <input className="form-check-input" type="checkbox" />
                                                              </div>
                                                              <span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
                                                              <div className="strike-info">
                                                                  <h4 className="text-sm truncate">Appointment booking with payment gateway</h4>
                                                              </div>
                                                              <span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>25 May 2024</span>
                                                          </div>
                                                      </div>
                                                      <div className="col-md-5">
                                                          <div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
                                                              <span className="me-3 badge badge-info">Social</span>
                                                              <span className="me-3 flex items-center badge bg-transparent-purple"><i className="me-1 fas fa-circle fs-6"></i>Inprogress</span>
                                                              <div className="flex items-center">
                                                                  <div className="avatar-list-stacked avatar-group-sm">
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-20.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-21.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-22.jpg" alt="img" />
          															</span>
                                                                  </div>
                                                                  <div className="ms-2 dropdown">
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
                                                                          <li>
                                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#view_todo"><i className="me-2 ti ti-eye"></i>View</a>
                                                                          </li>
                                                                      </ul>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
                                                  <div className="items-center row row-gap-3">
                                                      <div className="col-md-7">
                                                          <div className="flex-wrap flex items-center todo-inbox-check row-gap-3 todo-strike-content">
                                                              <span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
                                                              <div className="me-2 form-check form-check-md">
                                                                  <input className="form-check-input" type="checkbox" checked="" />
                                                              </div>
                                                              <span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
                                                              <div className="strike-info">
                                                                  <h4 className="text-sm truncate">Doctor available module</h4>
                                                              </div>
                                                              <span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>15 Jan 2025</span>
                                                          </div>
                                                      </div>
                                                      <div className="col-md-5">
                                                          <div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
                                                              <span className="me-3 badge badge-purple">Meetings</span>
                                                              <span className="me-3 flex items-center badge badge-secondary-transparent"><i className="me-1 fas fa-circle fs-6"></i>Pending</span>
                                                              <div className="flex items-center">
                                                                  <div className="avatar-list-stacked avatar-group-sm">
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-23.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-24.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-25.jpg" alt="img" />
          															</span>
                                                                  </div>
                                                                  <div className="ms-2 dropdown">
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
                                                                          <li>
                                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#view_todo"><i className="me-2 ti ti-eye"></i>View</a>
                                                                          </li>
                                                                      </ul>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="rounded mb-2 p-3 list-group-item list-item-hover shadow-sm">
                                                  <div className="items-center row row-gap-3">
                                                      <div className="col-md-7">
                                                          <div className="flex-wrap flex items-center todo-inbox-check row-gap-3 todo-strike-content">
                                                              <span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
                                                              <div className="me-2 form-check form-check-md">
                                                                  <input className="form-check-input" type="checkbox" checked="" />
                                                              </div>
                                                              <span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
                                                              <div className="strike-info">
                                                                  <h4 className="text-sm truncate">Private chat module</h4>
                                                              </div>
                                                              <span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>15 Jan 2025</span>
                                                          </div>
                                                      </div>
                                                      <div className="col-md-5">
                                                          <div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
                                                              <span className="me-3 badge badge-skyblue">Web Design</span>
                                                              <span className="me-3 flex items-center badge badge-purple-transparent"><i className="me-1 fas fa-circle fs-6"></i>Inprogress</span>
                                                              <div className="flex items-center">
                                                                  <div className="avatar-list-stacked avatar-group-sm">
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-28.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-30.jpg" alt="img" />
          															</span>
                                                                  </div>
                                                                  <div className="ms-2 dropdown">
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
                                                                          <li>
                                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#view_todo"><i className="me-2 ti ti-eye"></i>View</a>
                                                                          </li>
                                                                      </ul>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="rounded p-3 list-group-item list-item-hover shadow-sm">
                                                  <div className="items-center row row-gap-3">
                                                      <div className="col-md-7">
                                                          <div className="flex-wrap flex items-center todo-inbox-check row-gap-3 todo-strike-content">
                                                              <span className="me-2 flex items-center"><i className="text-gray-900 ti ti-grid-dots"></i></span>
                                                              <div className="me-2 form-check form-check-md">
                                                                  <input className="form-check-input" type="checkbox" checked="" />
                                                              </div>
                                                              <span className="me-2 flex items-center rating-select"><i className="ti ti-star"></i></span>
                                                              <div className="strike-info">
                                                                  <h4 className="text-sm truncate">Patient and Doctor video conferencing</h4>
                                                              </div>
                                                              <span className="ms-2 text-gray-900 badge bg-transparent-dark rounded-pill"><i className="me-1 ti ti-calendar"></i>15 Jan 2025</span>
                                                          </div>
                                                      </div>
                                                      <div className="col-md-5">
                                                          <div className="flex-wrap flex items-center justify-content-md-end row-gap-3">
                                                              <span className="me-3 badge badge-pink">Research</span>
                                                              <span className="me-3 flex items-center badge badge-purple-transparent"><i className="me-1 fas fa-circle fs-6"></i>Inprogress</span>
                                                              <div className="flex items-center">
                                                                  <div className="avatar-list-stacked avatar-group-sm">
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-18.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          															</span>
                                                                      <span className="avatar avatar-rounded">
          																<img className="border border-white" src="/assets/img/profiles/avatar-14.jpg" alt="img" />
          															</span>
                                                                  </div>
                                                                  <div className="ms-2 dropdown">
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
                                                                          <li>
                                                                              <a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#view_todo"><i className="me-2 ti ti-eye"></i>View</a>
                                                                          </li>
                                                                      </ul>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                                  <div className="text-center mb-4">
                                      <a href="#" className="btn btn-primary"><i className="me-1 ti ti-loader"></i>Load More</a>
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
