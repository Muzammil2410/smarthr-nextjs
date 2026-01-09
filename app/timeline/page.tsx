import { MainWrapper } from "@/components/layout/main-wrapper";

export default function TimelinePage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
                          
                          <div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
                              <div className="my-auto mb-2">
                                  <h2 className="mb-1">Timeline</h2>
                                  <nav>
                                      <ol className="mb-0 breadcrumb">
                                          <li className="breadcrumb-item">
                                              <a href="/dashboard"><i className="ti ti-smart-home"></i></a>
                                          </li>
                                          <li className="breadcrumb-item">
                                              Pages
                                          </li>
                                          <li className="breadcrumb-item active" aria-current="page">Timeline</li>
                                      </ol>
                                  </nav>
                              </div>
                              <div className="ms-2 head-icons">
                                  <a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
                                      <i className="ti ti-chevrons-up"></i>
                                  </a>
                              </div>
                          </div>
                          
          
          
                          <div className="card">
                              <div className="card-body schedule-timeline">
                                  <div className="flex items-center">
                                      <div className="flex items-center active-time">
                                          <span className="text-gray-900 timeline-date">24 Sep 2024</span>
                                          <span className="bg-white flex items-center justify-center timeline-border">
                                              <i className="text-lg ti ti-point-filled text-gray-2"></i>
                                          </span>
                                      </div>
                                      <div className="pb-4 ps-3 flex-1 timeline-hrline">
                                          <div className="mt-4">
                                              <p className="mb-1 font-medium text-gray-9">Documentation</p>
                                              <span>Document system processes, policies, and procedures.</span>
                                          </div>
                                      </div>
                                  </div>
                                  <div className="flex items-center">
                                      <div className="flex items-center active-time">
                                          <span className="text-gray-900 timeline-date">20 Sep 2024</span>
                                          <span className="bg-white flex items-center justify-center timeline-border">
                                              <i className="text-lg ti ti-point-filled text-gray-2"></i>
                                          </span>
                                      </div>
                                      <div className="pb-4 ps-3 flex-1 timeline-hrline">
                                          <div className="mt-4">
                                              <p className="mb-1 font-medium text-gray-9">Testing and Quality Assurance</p>
                                              <span> Perform unit testing, integration testing, and user acceptance testing</span>
                                          </div>
                                      </div>
                                  </div>
                                  <div className="flex items-center">
                                      <div className="flex items-center active-time">
                                          <span className="text-gray-900 timeline-date">10 Sep 2024</span>
                                          <span className="bg-white flex items-center justify-center timeline-border">
                                              <i className="text-lg ti ti-point-filled text-gray-2"></i>
                                          </span>
                                      </div>
                                      <div className="pb-4 ps-3 flex-1 timeline-hrline">
                                          <div className="mt-4">
                                              <p className="mb-1 font-medium text-gray-9"> System Design and Configuration</p>
                                              <span>Set up modules, workflows, and user roles</span>
                                          </div>
                                      </div>
                                  </div>
                                  <div className="flex items-center">
                                      <div className="flex items-center active-time">
                                          <span className="text-gray-900 timeline-date">02 Sep 2024</span>
                                          <span className="bg-white flex items-center justify-center timeline-border">
                                              <i className="text-lg ti ti-point-filled text-gray-2"></i>
                                          </span>
                                      </div>
                                      <div className="pb-4 ps-3 flex-1 timeline-hrline">
                                          <div className="mt-4">
                                              <p className="mb-1 font-medium text-gray-9">Requirements Gathering</p>
                                              <span> Collect requirements from HR, IT, and end-users.</span>
                                          </div>
                                      </div>
                                  </div>
                                  <div className="flex items-center">
                                      <div className="flex items-center active-time">
                                          <span className="text-gray-900 timeline-date">01 Sep 2024</span>
                                          <span className="bg-white flex items-center justify-center timeline-border">
                                              <i className="text-lg ti ti-point-filled text-gray-2"></i>
                                          </span>
                                      </div>
                                      <div className="pb-4 ps-3 flex-1 timeline-hrline">
                                          <div className="mt-4">
                                              <p className="mb-1 font-medium text-gray-9">Planning and Preparation</p>
                                              <span>Identify objectives, deliverables, and stakeholders.</span>
                                          </div>
                                      </div>
                                  </div>
                                  <div className="flex items-center">
                                      <div className="pb-0 ps-3 flex-1 timeline-hrline"></div>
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
