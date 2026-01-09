import { MainWrapper } from "@/components/layout/main-wrapper";

export default function TaskDetailsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
                          
                          <div className="mb-4 items-center row">
                              <div className="flex-wrap hidden sm:block hidden md:flex justify-between items-center">
                                  <h6 className="mb-3 font-medium inline-flex items-center mb-sm-0"><a href="/tasks">
          							<i className="me-2 ti ti-arrow-left"></i>Back to List</a>
          						</h6>
                                  <div className="flex">
                                      <div className="text-right">
                                          <a href="#" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#edit_task"><i className="me-1 ti ti-edit"></i>Edit Task</a>
                                      </div>
                                      <div className="ms-2 text-right head-icons">
                                          <a href="javascript:void(0);" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
                                              <i className="ti ti-chevrons-up"></i>
                                          </a>
                                      </div>
                                  </div>
                              </div>
                          </div>
                          
          
                          <div className="row">
                              <div className="col-xl-8">
                                  <div className="card">
                                      <div className="pb-1 card-body">
                                          <div className="flex-wrap mb-4 flex items-center justify-between row-gap-3">
                                              <div>
                                                  <h4 className="mb-1">Patient and Doctor video conferencing Module</h4>
                                                  <p>Priority : <span className="badge badge-danger"><i className="me-1 ti ti-point-filled"></i>High</span></p>
                                              </div>
                                              <div className="dropdown">
                                                  <a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-sm btn-white" data-bs-toggle="dropdown">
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
                                          <div className="items-center row">
                                              <div className="col-sm-12">
                                                  <div className="mb-3">
                                                      <h6 className="mb-1">Description</h6>
                                                      <p>The Enhanced Patient Management System (EPMS) project aims to modernize and streamline the patient management processes within. By integrating advanced technologies and optimizing existing workflows, the project
                                                          seeks to improve patient care, enhance operational efficiency, and ensure compliance with regulatory standards.
                                                      </p>
                                                  </div>
                                              </div>
                                              <div className="col-sm-3">
                                                  <p className="mb-3 flex items-center"><i className="me-2 ti ti-users-group"></i>Team</p>
                                              </div>
                                              <div className="col-sm-9">
                                                  <div className="mb-3 flex items-center">
                                                      <div className="p-1 rounded me-2 flex items-center bg-gray-100">
                                                          <a href="#" className="border flex-shrink-0 me-2 avatar avatar-sm avatar-rounded border-white">
                                                              <img src="/assets/img/profiles/avatar-12.jpg" alt="Img" />
                                                          </a>
                                                          <h6 className="text-xs"><a href="#">Lewis</a></h6>
                                                      </div>
                                                      <div className="p-1 rounded me-2 flex items-center bg-gray-100">
                                                          <a href="#" className="border flex-shrink-0 me-2 avatar avatar-sm avatar-rounded border-white">
                                                              <img src="/assets/img/users/user-19.jpg" alt="Img" />
                                                          </a>
                                                          <h6 className="text-xs"><a href="#">Leona</a></h6>
                                                      </div>
                                                      <div className="p-1 rounded me-2 flex items-center bg-gray-100">
                                                          <a href="#" className="border flex-shrink-0 me-2 avatar avatar-sm avatar-rounded border-white">
                                                              <img src="/assets/img/users/user-33.jpg" alt="Img" />
                                                          </a>
                                                          <h6 className="text-xs"><a href="#">Pineiro</a></h6>
                                                      </div>
                                                      <div className="p-1 rounded me-2 flex items-center bg-gray-100">
                                                          <a href="#" className="border flex-shrink-0 me-2 avatar avatar-sm avatar-rounded border-white">
                                                              <img src="/assets/img/users/user-37.jpg" alt="Img" />
                                                          </a>
                                                          <h6 className="text-xs"><a href="#">Moseley</a></h6>
                                                      </div>
                                                      <div>
                                                          <a href="#" className="text-xs flex items-center"><i className="me-1 ti ti-circle-plus"></i>Add New</a>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="col-sm-3">
                                                  <p className="mb-3 flex items-center"><i className="me-2 ti ti-user-shield"></i>Assignee</p>
                                              </div>
                                              <div className="col-sm-9">
                                                  <div className="mb-3 flex items-center">
                                                      <div className="p-1 rounded me-2 flex items-center bg-gray-100">
                                                          <a href="#" className="border flex-shrink-0 me-2 avatar avatar-sm avatar-rounded border-white">
                                                              <img src="/assets/img/users/user-42.jpg" alt="Img" />
                                                          </a>
                                                          <h6 className="text-xs"><a href="#">Ruth</a></h6>
                                                      </div>
                                                      <div>
                                                          <a href="#" className="text-xs flex items-center"><i className="me-1 ti ti-circle-plus"></i>Add New</a>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="col-sm-3">
                                                  <p className="mb-3 flex items-center"><i className="me-2 ti ti-bookmark"></i>Tags</p>
                                              </div>
                                              <div className="col-sm-9">
                                                  <div className="mb-3 flex items-center">
                                                      <a href="#" className="me-2 badge task-tag bg-pink rounded-pill">Admin Panel</a>
                                                      <a href="#" className="badge task-tag badge-info rounded-pill">High Tech</a>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                                  <div className="custom-accordion-items">
                                      <div className="accordion accordions-items-seperate">
                                          <div className="accordion-item">
                                              <div className="accordion-header" id="headingFour">
                                                  <div className="accordion-button">
                                                      <div className="flex items-center flex-1">
                                                          <h5>Files</h5>
                                                          <div className="flex items-center ms-auto">
                                                              <a href="#" className="me-3 inline-flex items-center btn btn-primary btn-xs"><i className="me-1 ti ti-square-rounded-plus-filled"></i>Add New</a>
                                                              <a href="#" className="flex items-center collapse-arrow" data-bs-toggle="collapse" data-bs-target="#primaryBorderFour" aria-expanded="true" aria-controls="primaryBorderFour">
                                                                  <i className="text-lg ti ti-chevron-down"></i>
                                                              </a>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div id="primaryBorderFour" className="border-t accordion-collapse collapse show" aria-labelledby="headingFour">
                                                  <div className="accordion-body">
                                                      <div className="files-carousel owl-carousel">
                                                          <div className="mb-0 card shadow-none">
                                                              <div className="card-body">
                                                                  <div className="mb-2 pb-2 flex items-center justify-between border-b">
                                                                      <div className="overflow-hidden flex items-center">
                                                                          <a href="#" className="me-2 bg-gray-100 avatar avatar-md">
                                                                              <img src="/assets/img/icons/file-02.svg" className="w-auto h-auto" alt="img" />
                                                                          </a>
                                                                          <div className="overflow-hidden">
                                                                              <h6 className="mb-1 truncate">Project_1.docx</h6>
                                                                              <span>7.6 MB</span>
                                                                          </div>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="#" className="btn btn-sm btn-icon"><i className="ti ti-download"></i></a>
                                                                          <a href="#" className="btn btn-sm btn-icon"><i className="ti ti-trash"></i></a>
                                                                      </div>
                                                                  </div>
                                                                  <div className="flex items-center justify-between">
                                                                      <p className="mb-0 font-medium">15 May 2024, 6:53 PM</p>
                                                                      <span className="avatar avatar-sm avatar-rounded"><img src="/assets/img/profiles/avatar-02.jpg" alt="Img" /></span>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                          <div className="mb-0 card shadow-none">
                                                              <div className="card-body">
                                                                  <div className="mb-2 pb-2 flex items-center justify-between border-b">
                                                                      <div className="overflow-hidden flex items-center">
                                                                          <a href="#" className="me-2 bg-gray-100 avatar avatar-md">
                                                                              <img src="/assets/img/icons/file-01.svg" className="w-auto h-auto" alt="img" />
                                                                          </a>
                                                                          <div className="overflow-hidden">
                                                                              <h6 className="mb-1 truncate">Proposal.pdf</h6>
                                                                              <span>12.6 MB</span>
                                                                          </div>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="#" className="btn btn-sm btn-icon"><i className="ti ti-download"></i></a>
                                                                          <a href="#" className="btn btn-sm btn-icon"><i className="ti ti-trash"></i></a>
                                                                      </div>
                                                                  </div>
                                                                  <div className="flex items-center justify-between">
                                                                      <p className="mb-0 font-medium">16 Jan 2025, 7:25 PM</p>
                                                                      <span className="avatar avatar-sm avatar-rounded"><img src="/assets/img/users/user-19.jpg" alt="Img" /></span>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                          <div className="mb-0 card shadow-none">
                                                              <div className="card-body">
                                                                  <div className="mb-2 pb-2 flex items-center justify-between border-b">
                                                                      <div className="overflow-hidden flex items-center">
                                                                          <a href="#" className="me-2 bg-gray-100 avatar avatar-md">
                                                                              <img src="/assets/img/icons/file-04.svg" className="w-auto h-auto" alt="img" />
                                                                          </a>
                                                                          <div className="overflow-hidden">
                                                                              <h6 className="mb-1 truncate">Logo-Img.zip</h6>
                                                                              <span>6.2 MB</span>
                                                                          </div>
                                                                      </div>
                                                                      <div className="flex items-center">
                                                                          <a href="#" className="btn btn-sm btn-icon"><i className="ti ti-download"></i></a>
                                                                          <a href="#" className="btn btn-sm btn-icon"><i className="ti ti-trash"></i></a>
                                                                      </div>
                                                                  </div>
                                                                  <div className="flex items-center justify-between">
                                                                      <p className="mb-0 font-medium">31 July 2025, 8:40 AM</p>
                                                                      <span className="avatar avatar-sm avatar-rounded"><img src="/assets/img/users/user-20.jpg" alt="Img" /></span>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
          
                              </div>
                              <div className="col-xl-4">
                                  <div className="card">
                                      <div className="p-0 card-body">
                                          <div className="flex flex-col">
                                              <div className="p-3 flex items-center justify-between border-b">
                                                  <p className="mb-0">Project</p>
                                                  <h6 className="font-normal">Hospital Administration</h6>
                                              </div>
                                              <div className="p-3 flex items-center justify-between border-b">
                                                  <p className="mb-0">Created on</p>
                                                  <h6 className="font-normal">14 Nov 2026</h6>
                                              </div>
                                              <div className="p-3 flex items-center justify-between border-b">
                                                  <p className="mb-0">Started on</p>
                                                  <h6 className="font-normal">15 Jan 2026</h6>
                                              </div>
                                              <div className="p-3 flex items-center justify-between">
                                                  <p className="mb-0">Due Date</p>
                                                  <h6 className="font-normal">15 Nov 2026</h6>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                                  <div className="custom-accordion-items">
                                      <div className="accordion accordions-items-seperate">
                                          <div className="flex-1 accordion-item">
                                              <div className="accordion-header" id="headingSix">
                                                  <div className="accordion-button">
                                                      <div className="flex items-center flex-1">
                                                          <h5>Activity</h5>
                                                          <div className="flex items-center ms-auto">
                                                              <a href="#" className="me-3 inline-flex items-center btn btn-primary btn-xs"><i className="me-1 ti ti-square-rounded-plus-filled"></i>Add New</a>
                                                              <a href="#" className="flex items-center collapse-arrow" data-bs-toggle="collapse" data-bs-target="#primaryBorderSix" aria-expanded="true" aria-controls="primaryBorderSix">
                                                                  <i className="text-lg ti ti-chevron-down"></i>
                                                              </a>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div id="primaryBorderSix" className="border-t accordion-collapse collapse show" aria-labelledby="headingSix">
                                                  <div className="accordion-body">
                                                      <div className="notice-widget">
                                                          <div className="mb-4 flex items-center justify-between">
                                                              <div className="overflow-hidden flex">
                                                                  <span className="me-3 flex-shrink-0 bg-blue-600 rounded-full avatar avatar-md">
          															<i className="text-base ti ti-checkup-list"></i>
          														</span>
                                                                  <div className="overflow-hidden">
                                                                      <p className="mb-1 truncate"><span className="font-medium text-gray-9">Andrew  </span>added a New Task</p>
                                                                      <p className="mb-1">15 May 2024, 6:53 PM</p>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                          <div className="mb-4 flex items-center justify-between">
                                                              <div className="overflow-hidden me-2 flex">
                                                                  <span className="me-3 flex-shrink-0 bg-yellow-600 rounded-full avatar avatar-md">
          															<i className="text-base ti ti-circle-dot"></i>
          														</span>
                                                                  <div className="overflow-hidden">
                                                                      <p className="mb-1 truncate"><span className="font-medium text-gray-9">Jermai </span>Moved task <span className="font-medium text-gray-9"> “Private chat module”</span></p>
                                                                      <p className="mb-1">15 May 2024, 6:53 PM</p>
                                                                      <div className="flex items-center">
                                                                          <span className="me-2 badge badge-success"><i className="me-1 ti ti-point-filled"></i>Completed</span>
                                                                          <span><i className="me-2 ti ti-arrows-left-right"></i></span>
                                                                          <span className="badge badge-purple"><i className="me-1 ti ti-point-filled"></i>Inprogress</span>
                                                                      </div>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                          <div className="mb-4 flex items-center justify-between">
                                                              <div className="overflow-hidden me-2 flex">
                                                                  <span className="me-3 flex-shrink-0 rounded-full bg-purple avatar avatar-md">
          															<i className="text-base ti ti-checkup-list"></i>
          														</span>
                                                                  <div className="overflow-hidden">
                                                                      <p className="mb-1 truncate"><span className="font-medium text-gray-9">Jermai </span>Created task <span className="font-medium text-gray-9"> “Private chat module”</span></p>
                                                                      <p className="mb-1">15 May 2024, 6:53 PM</p>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                          <div className="flex items-center justify-between">
                                                              <div className="overflow-hidden flex">
                                                                  <span className="me-3 flex-shrink-0 bg-secondary rounded-full avatar avatar-md">
          															<i className="text-base ti ti-photo"></i>
          														</span>
                                                                  <div className="overflow-hidden">
                                                                      <p className="mb-1 truncate"><span className="font-medium text-gray-9">Hendry  </span> Updated Image <span className="font-medium text-gray-9"> “logo.jpg” </span></p>
                                                                      <p className="mb-1">15 May 2024, 6:53 PM</p>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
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
