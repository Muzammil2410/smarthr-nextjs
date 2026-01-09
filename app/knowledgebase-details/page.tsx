import { MainWrapper } from "@/components/layout/main-wrapper";

export default function KnowledgebaseDetailsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Knowledgebase</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Administration
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Knowledgebase</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="mb-2">
                                  <div className="flex items-center">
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
          							<div className="ms-2 mb-0 head-icons">
          								<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          									<i className="ti ti-chevrons-up"></i>
          								</a>
          							</div>
          						</div>
                              </div>
          				</div>
          				
          
          				<div className="card">
          					<div className="p-3 card-body">
          						<div className="flex items-center justify-between">
          							<h5>Knowledgebase</h5>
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
          					<div className="col-xl-8">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 flex items-center">
                                              <i className="me-1 text-primary ti ti-folder fs-24"></i>
                                              <a href="#" className="text-base font-medium text-gray-900 truncate">What is an HRMS and Why is it Important?</a>
                                          </div>
                                          <div className="mb-3 ps-4 flex items-center">
                                              <span className="me-2 badge badge-primary"> Introduction to HRMS </span>
                                              <a href="javascript:void(0);" className="me-2 text-sm font-normal ps-2 border-l text-gray"><img src="/assets/img/users/user-38.jpg" className="me-2 flex-shrink-0 avatar avatar-xs" alt="Profile" />Gertrude Bowie</a>
                                              <a href="javascript:void(0);" className="text-sm font-normal ps-2 border-l text-gray"><i className="ti ti-calendar"></i> 05 Oct 2024 </a>
                                          </div>
                                          <div className="mb-3 pb-4 border-b col-xl-12">
                                              <p className="mb-1 pb-3 text-sm font-normal">A Human Resource Management System (HRMS) is a software solution designed to manage and streamline various HR functions within an organization. From employee data management to payroll, attendance tracking, and performance reviews, HRMS centralizes all human resources tasks into a single platform, improving efficiency and reducing manual administrative work.</p>
                                              <div className="mb-4">
                                                  <h6 className="pb-3 text-sm font-medium">Why is an HRMS Important?</h6>
                                                  <p className="text-sm font-normal">An HRMS plays a vital role in modern businesses by automating many HR processes. Key reasons for using an HRMS include:</p>
                                                  <div className="ps-3 knowledgebase">
                                                      <p className="items-baseline flex"> <i className="me-1 ti ti-point-filled"></i> Efficiency: It automates repetitive tasks such as payroll calculations, attendance tracking, and benefits management, freeing up HR teams to focus on more strategic tasks.</p>
                                                      <p className="items-baseline flex"> <i className="me-1 ti ti-point-filled"></i> Data Accuracy: By using automated systems, HRMS minimizes human errors in processes like payroll and data entry.</p>
                                                      <p className="items-baseline flex"> <i className="me-1 ti ti-point-filled"></i> Compliance: Ensures adherence to labor laws and regulations by tracking key metrics such as overtime, leave, and employee benefits.</p>
                                                      <p className="items-baseline flex"> <i className="me-1 ti ti-point-filled"></i> Employee Self-Service: Employees can access their personal information, request leave, download payslips, and more, directly from the system without needing HR intervention.</p>
                                                  </div>
                                              </div>
                                              <div >
                                                  <h6 className="pb-3 text-sm font-medium">Benefits of Implementing an HRMS</h6>
                                                  <p className="text-sm font-normal">An HRMS brings several advantages to organizations of all sizes:</p>
                                                  <div className="ps-3 knowledgebase">
                                                      <p className="items-baseline flex"> <i className="me-1 ti ti-point-filled"></i> Centralized Data: All employee and HR-related data are stored in one place, making it easy to retrieve information and generate reports.</p>
                                                      <p className="items-baseline flex"> <i className="me-1 ti ti-point-filled"></i> Cost Savings: By automating tasks like payroll and attendance, companies save time and reduce the cost of manual HR processes.</p>
                                                      <p className="items-baseline flex"> <i className="me-1 ti ti-point-filled"></i> Enhanced Productivity: HR professionals can focus on strategic initiatives rather than day-to-day administrative tasks.</p>
                                                      <p className="items-baseline flex"> <i className="me-1 ti ti-point-filled"></i> Improved Decision-Making: With real-time access to HR analytics, organizations can make data-driven decisions regarding workforce planning, performance, and compensation.</p>
                                                      <p className="items-baseline flex"> <i className="me-1 ti ti-point-filled"></i> Employee Engagement: Employee self-service features empower staff to manage their own HR tasks, leading to higher satisfaction and reduced HR workload.</p>
                                                  </div>
                                              </div>                                    
                                          </div>
                                          <div className="mb-3 border-b col-lx-12">
                                              <div className="card">
                                                  <div className="card-body">
                                                      <div className="flex items-center justify-between">
                                                          <div>
                                                              <h6 className="mb-1 text-base font-medium">Was this helpful to you</h6>
                                                              <p className="text-xs font-normal text-gray">30 found this helpful</p>
                                                          </div>
                                                          <div className="flex">
                                                              <a href="javascript:void(0);" className="p-2 me-1 bg-green-600 badge"><i className="text-base ti ti-thumb-up"></i></a>
                                                              <a href="javascript:void(0);" className="p-2 bg-red-600 badge"><i className="text-base ti ti-thumb-down"></i></a>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                          <div className="mb-3 border-b col-lx-12">
                                              <h6 className="pb-3 text-base font-medium">Comments</h6>
                                              <div className="mb-3 card">
                                                  <div className="card-body">
                                                      <div className="mb-3 flex items-center">
                                                          <span className="me-2 flex-shrink-0 avatar avatar-lg">
                                                              <img src="/assets/img/users/user-49.jpg" className="rounded-full" alt="Profile" />
                                                          </span>         
                                                          <div>
                                                              <h6 className="text-base font-medium text-gray-900">Adrian Hendriques</h6>
                                                              <span className="text-sm font-normal text-gray">2 days ago</span>
                                                          </div>                                       
                                                      </div>
                                                      <div className="mb-3">
                                                          <p className="text-sm font-normal text-gray">This article effectively outlines how an HRMS enhances efficiency by automating HR tasks and improving data accuracy. Its focus on employee self-service and data-driven insights shows how it benefits both HR teams and organizational productivity.</p>
                                                      </div>
                                                      <div className="flex items-center justify-between">
                                                          <div>
                                                              <a href="javascript:void(0);" className="me-3 text-sm font-normal text-gray"> <i className="me-1 text-sm font-normal ti ti-arrow-back-up text-gray"></i> Reply </a>
                                                              <a href="javascript:void(0);" className="me-3 text-sm font-normal text-gray"> <i className="me-1 text-sm font-normal ti ti-thumb-up text-gray"></i> Like </a>
                                                              <a href="javascript:void(0);" className="text-sm font-normal text-gray"> <i className="me-1 text-sm font-normal ti ti-thumb-down text-gray"></i> Dislike </a>
                                                          </div>
                                                          <div>
                                                              <a href="javascript:void(0);" className="me-3 text-sm font-normal text-gray"> <i className="me-1 text-sm font-normal ti ti-thumb-up text-gray"></i> 45 </a>
                                                              <a href="javascript:void(0);" className="text-sm font-normal text-gray"> <i className="me-1 text-sm font-normal ti ti-thumb-down text-gray"></i> 21 </a>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="card">
                                                  <div className="card-body">
                                                      <div className="mb-3 flex items-center">
                                                          <span className="me-2 flex-shrink-0 avatar avatar-lg">
                                                              <img src="/assets/img/users/user-55.jpg" className="rounded-full" alt="Profile" />
                                                          </span>         
                                                          <div>
                                                              <h6 className="text-base font-medium text-gray-900">Anthony Lewis</h6>
                                                              <span className="text-sm font-normal text-gray">2 days ago</span>
                                                          </div>                                       
                                                      </div>
                                                      <div className="mb-3">
                                                          <p className="text-sm font-normal text-gray">This article thoroughly explains how an HRMS boosts organizational efficiency by automating HR processes and ensuring accurate data management. The emphasis on employee self-service and real-time analytics illustrates its significant impact on productivity and decision-making.</p>
                                                      </div>
                                                      <div className="flex items-center justify-between">
                                                          <div>
                                                              <a href="javascript:void(0);" className="me-3 text-sm font-normal text-gray"> <i className="me-1 text-sm font-normal ti ti-arrow-back-up text-gray"></i> Reply </a>
                                                              <a href="javascript:void(0);" className="me-3 text-sm font-normal text-gray"> <i className="me-1 text-sm font-normal ti ti-thumb-up text-gray"></i> Like </a>
                                                              <a href="javascript:void(0);" className="text-sm font-normal text-gray"> <i className="me-1 text-sm font-normal ti ti-thumb-down text-gray"></i> Dislike </a>
                                                          </div>
                                                          <div>
                                                              <a href="javascript:void(0);" className="me-3 text-sm font-normal text-gray"> <i className="me-1 text-sm font-normal ti ti-thumb-up text-gray"></i> 45 </a>
                                                              <a href="javascript:void(0);" className="text-sm font-normal text-gray"> <i className="me-1 text-sm font-normal ti ti-thumb-down text-gray"></i> 21 </a>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                          <div className="mb-3 row">
                                              <h6 className="pb-3 text-base font-medium">Leave A Reply</h6>
                                              <div className="col-md-6">
                                                  <div className="mb-3">
                                                      <label className="form-label">Name</label>
                                                      <input type="text" className="form-control" />
                                                  </div>
                                              </div>
                                              <div className="col-md-6">
                                                  <div className="mb-3">
                                                      <label className="form-label">Email</label>
                                                      <input type="email" className="form-control" />
                                                  </div>
                                              </div>
                                              <div className="col-md-12">
                                                  <div className="mb-3">
                                                      <label className="form-label">Website</label>
                                                      <input type="text" className="form-control" />
                                                  </div>
                                              </div>
                                              <div className="col-md-12">
                                                  <div className="mb-3">
                                                      <label className="form-label">Comment</label>
                                                      <textarea className="form-control" rows="3"></textarea>
                                                  </div>
                                              </div>
                                              <div>
                                                  <button type="submit" className="btn btn-primary">Post Comment</button>
                                              </div>
                                          </div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-4 theiaStickySidebar">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 pb-3 flex items-center border-b">
                                              <a href="javascript:void(0);" className="text-base font-semibold text-gray-900 truncate">Categories</a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 text-primary text-base ti ti-folder"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Employee Self-Service (ESS) <span className="text-primary">( 10 )</span> </a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 text-primary text-base ti ti-folder"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Manager Self-Service (MSS) <span className="text-primary">( 12 )</span> </a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 text-primary text-base ti ti-folder"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Payroll Management <span className="text-primary">( 08 )</span> </a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 text-primary text-base ti ti-folder"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Attendance & Time Tracking <span className="text-primary">( 07 )</span> </a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 text-primary text-base ti ti-folder"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Leave Management <span className="text-primary">( 06 )</span> </a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 text-primary text-base ti ti-folder"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Performance Management <span className="text-primary">( 13 )</span> </a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 text-primary text-base ti ti-folder"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Reports & Analytics <span className="text-primary">( 15 )</span> </a>
                                          </div>
          							</div>
          						</div>
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 pb-3 flex items-center border-b">
                                              <a href="javascript:void(0);" className="text-base font-semibold text-gray-900 truncate">Popular Articles</a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">What is an HRMS and Why is it Important? </a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How to view & update your personal information </a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Viewing and managing team attendance </a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How Payroll is Processed : A Step-by-Step Guide </a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How to clock in/out using the hrms portal </a>
                                          </div>
          							</div>
          						</div>
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 pb-3 flex items-center border-b">
                                              <a href="javascript:void(0);" className="text-base font-semibold text-gray-900 truncate">Latest Articles</a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How to update & view team’s work schedules </a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How to clock in/out using the hrms portal </a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How to Apply for Internal Job Postings in Hrms </a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How to track your attendance and work hours </a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How to conduct performance reviews </a>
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
