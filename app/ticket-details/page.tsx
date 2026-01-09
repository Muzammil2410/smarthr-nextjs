import { MainWrapper } from "@/components/layout/main-wrapper";

export default function TicketDetailsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
                          
                          <div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
                              <div className="mb-2">
                                  <h6 className="font-medium flex items-center"><a href="/tickets"><i className="me-2 ti ti-arrow-left"></i>Ticket Details</a></h6>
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
                                      <a href="#" data-bs-toggle="modal" data-bs-target="#add_ticket" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Ticket</a>
                                  </div>
                                  <div className="ms-2 head-icons">
                                      <a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
                                          <i className="ti ti-chevrons-up"></i>
                                      </a>
                                  </div>
                              </div>
                          </div>
                          
          
                          <div className="row">
                              <div className="col-xl-9 col-md-8">
                                  <div className="card">
                                      <div className="flex-wrap flex items-center justify-between card-header row-gap-3">
                                          <h5 className="text-blue-600 font-medium">IT Support</h5>
                                          <div className="flex items-center">
                                              <span className="me-3 bg-red-600 badge"><i className="me-1 ti ti-circle-filled fs-5"></i>High</span>
                                              <div className="dropdown">
                                                  <a href="javascript:void(0);" className="px-2 py-1 inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
                                                      Mark as Private
                                                  </a>
                                                  <ul className="p-2 dropdown-menu dropdown-menu-end">
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Mark as Private</a>
                                                      </li>
                                                      <li>
                                                          <a href="javascript:void(0);" className="rounded-sm dropdown-item">Mark as Public </a>
                                                      </li>
                                                  </ul>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="card-body">
                                          <div>
                                              <div className="flex-wrap mb-3 flex items-center justify-between border-b">
                                                  <div className="flex-wrap flex items-center">
                                                      <div className="mb-3">
                                                          <span className="mb-2 badge badge-info rounded-pill">Tic - 001</span>
                                                          <div className="mb-2 flex items-center">
                                                              <h5 className="me-2 font-semibold">Laptop Issue</h5>
                                                              <span className="ms-1 flex items-center badge bg-outline-pink"><i className="me-1 ti ti-circle-filled fs-5"></i>Open</span>
                                                          </div>
                                                          <div className="flex-wrap flex items-center row-gap-2">
                                                              <p className="mb-0 me-2 flex items-center">
                                                                  <img src="/assets/img/profiles/avatar-06.jpg" className="me-2 rounded-full avatar avatar-xs" alt="img" /> Assigned to <span className="ms-1 text-gray-900">Juan Hermann</span>
                                                              </p>
                                                              <p className="mb-0 me-2 flex items-center"><i className="me-1 ti ti-calendar-bolt"></i>Updated 20 hours ago</p>
                                                              <p className="mb-0 flex items-center"><i className="me-1 ti ti-message-circle-share"></i>9 Comments</p>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="mb-3">
                                                      <a href="#" className="btn btn-primary"><i className="me-1 ti ti-arrow-forward-up"></i>Post a Reply</a>
                                                  </div>
                                              </div>
                                              <div className="mb-3 pb-3 border-b">
                                                  <div>
                                                      <p className="mb-3">For the past week, my laptop has been experiencing intermittent freezing issues. The freezes occur randomly, approximately 3-4 times a day, and last about 30-60 seconds each time. During these freezes, the cursor
                                                          becomes unresponsive, and I am unable to click on anything or use keyboard shortcuts. The issue usually resolves itself, but it significantly disrupts my work.
                                                      </p>
                                                      <ul className="pb-3 border-b list-styled-dotted">
                                                          <li className="mb-3 ms-4">I first noticed the problem on February 1, 2024, while using Google Meet for a video conference. Since then, the issue has occurred during various tasks, including browsing with Chrome, using Microsoft Office
                                                              applications, and even when the laptop is idle.</li>
                                                          <li className="ms-4">Error messages: No specific error messages have appeared, but the Task Manager (when accessible) shows a spike in CPU usage to 100% during these freezes.</li>
                                                      </ul>
                                                  </div>
                                                  <div className="mt-4">
                                                      <div className="mb-3 flex items-center">
                                                          <span className="me-2 flex-shrink-0 avatar avatar-lg avatar-rounded"><img src="/assets/img/users/user-09.jpg" alt="Img" /></span>
                                                          <div>
                                                              <h6 className="mb-1 font-medium">James Hendriques</h6>
                                                              <p><i className="me-1 ti ti-calendar-bolt"></i>Updated 5 hours ago</p>
                                                          </div>
                                                      </div>
                                                      <div>
                                                          <div className="mb-3">
                                                              <p>This issue disrupts meetings, delays task completion, and affects my overall productivity.</p>
                                                          </div>
                                                          <span className="font-normal bg-gray-100 badge">Screenshot.png<i className="ms-1 ti ti-download"></i></span>
                                                          <div className="mt-3 flex items-center">
                                                              <a href="#" className="me-3 text-primary font-medium inline-flex items-center"><i className="me-1 ti ti-arrow-forward-up"></i>Reply</a>
                                                              <p><a href="#" className="flex items-center"><i className="me-1 ti ti-message-circle-share"></i>1 Comments</a></p>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="mb-3 pb-3 border-b">
                                                  <div>
                                                      <div className="mb-3 flex items-center">
                                                          <span className="me-2 flex-shrink-0 avatar avatar-ld avatar-rounded"><img src="/assets/img/users/user-02.jpg" alt="Img" /></span>
                                                          <div>
                                                              <h6 className="mb-1">Marilyn Siegle</h6>
                                                              <p><i className="me-1 ti ti-calendar-bolt"></i>Updated 6 hours ago</p>
                                                          </div>
                                                      </div>
                                                      <div>
                                                          <div className="mb-3">
                                                              <p>Check the System and Application logs in the Event Viewer for warnings or errors that coincide with the times the freezes occur.</p>
                                                          </div>
                                                          <div className="flex items-center">
                                                              <span className="me-2 font-normal bg-gray-100 badge">Screenshot.png<i className="ms-1 ti ti-download"></i></span>
                                                              <span className="me-2 font-normal bg-gray-100 badge">Screenshot.png<i className="ms-1 ti ti-download"></i></span>
                                                              <span className="me-2 font-normal bg-gray-100 badge">Screenshot.png<i className="ms-1 ti ti-download"></i></span>
                                                              <span className="font-normal bg-gray-100 badge">Screenshot.png<i className="ms-1 ti ti-download"></i></span>
                                                          </div>
                                                          <div className="mt-3 flex items-center">
                                                              <a href="#" className="me-3 text-primary font-medium inline-flex items-center"><i className="me-1 ti ti-arrow-forward-up"></i>Reply</a>
                                                              <p><a href="#" className="flex items-center"><i className="me-1 ti ti-message-circle-share"></i>1 Comments</a></p>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div>
                                                  <div>
                                                      <div className="mb-3 flex items-center">
                                                          <span className="me-2 flex-shrink-0 avatar avatar-lg avatar-rounded"><img src="/assets/img/profiles/avatar-22.jpg" alt="Img" /></span>
                                                          <div>
                                                              <h6 className="mb-1">Marilyn Siegle</h6>
                                                              <p><i className="me-1 ti ti-calendar-bolt"></i>Updated 8 hours ago</p>
                                                          </div>
                                                      </div>
                                                      <div>
                                                          <div className="mb-3">
                                                              <p>Check for any pending updates and installing them to see if it resolves the issue</p>
                                                          </div>
                                                          <div className="mt-3 flex items-center">
                                                              <a href="#" className="me-3 text-primary font-medium inline-flex items-center"><i className="me-1 ti ti-arrow-forward-up"></i>Reply</a>
                                                              <p><a href="#" className="flex items-center"><i className="me-1 ti ti-message-circle-share"></i>1 Comments</a></p>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-xl-3 col-md-4">
                                  <div className="card">
                                      <div className="p-3 card-header">
                                          <h4>Ticket Details</h4>
                                      </div>
                                      <div className="p-0 card-body">
                                          <div className="p-3 border-b">
                                              <div className="mb-3">
                                                  <label className="form-label">Change Priority</label>
                                                  <select className="select">
                                                      <option>High</option>
                                                      <option>Medium</option>
                                                      <option>Low</option>
                                                  </select>
                                              </div>
                                              <div className="mb-3">
                                                  <label className="form-label">Assign To</label>
                                                  <select className="select">
                                                      <option>Edgar Hansel</option>
                                                      <option>Juan Hermann</option>
                                                  </select>
                                              </div>
                                              <div>
                                                  <label className="form-label">Ticket Status</label>
                                                  <select className="select">
                                                      <option>Open</option>
                                                      <option>On Hold</option>
                                                      <option>Reopened</option>
                                                  </select>
                                              </div>
                                          </div>
                                          <div className="p-3 flex items-center border-b">
                                              <span className="me-2 flex-shrink-0 avatar avatar-md"><img src="/assets/img/users/user-01.jpg" className="rounded-full" alt="Img" /></span>
                                              <div>
                                                  <span className="text-xs">User</span>
                                                  <p className="text-gray-900">Anthony Lewis</p>
                                              </div>
                                          </div>
                                          <div className="p-3 flex items-center border-b">
                                              <span className="me-2 flex-shrink-0 avatar avatar-md"><img src="/assets/img/users/user-05.jpg" className="rounded-full" alt="Img" /></span>
                                              <div>
                                                  <span className="text-xs">Support Agent</span>
                                                  <p className="text-gray-900">Edgar Hansel</p>
                                              </div>
                                          </div>
                                          <div className="p-3 border-b">
                                              <span className="text-xs">Category</span>
                                              <p className="text-gray-900">Repair &amp; Service</p>
                                          </div>
                                          <div className="p-3 border-b">
                                              <span className="text-xs">Email</span>
                                              <p className="text-gray-900">Hellana@example.com</p>
                                          </div>  
                                          <div className="p-3">
                                              <span className="text-xs">Last Updated / Closed On</span>
                                              <p className="text-gray-900">25 May 2024</p>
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
