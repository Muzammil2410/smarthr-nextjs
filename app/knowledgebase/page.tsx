import { MainWrapper } from "@/components/layout/main-wrapper";

export default function KnowledgebasePage() {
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
          					<div className="col-xl-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 flex items-center">
                                              <i className="me-1 text-primary ti ti-folder fs-24"></i>
                                              <a href="/knowledgebase-view" className="text-base font-medium text-gray-900 truncate">Introduction to HRMS <span className="text-primary">( 06 )</span></a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">What is an HRMS and Why is it Important? </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">The Key Features of an HRMS Explained </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How HRMS Helps Automate HR Tasks </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">HRMS Terminology : A Beginner’s Guide </a>
                                          </div> 
                                          <div className="flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Cloud vs On-Premise HRMS vs Hybrid </a>
                                          </div> 
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 flex items-center">
                                              <i className="me-1 text-primary ti ti-folder fs-24"></i>
                                              <a href="/knowledgebase-view" className="text-base font-medium text-gray-900 truncate">Employee Self-Service (ESS) <span className="text-primary">( 10 )</span></a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How to view & update your personal information </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Steps to Apply for Leave via the Employee Portal </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How to access and download your payslips </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Submitting & Tracking Expense Reimbursements </a>
                                          </div> 
                                          <div className="flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How to track your attendance and work hours </a>
                                          </div> 
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 flex items-center">
                                              <i className="me-1 text-primary ti ti-folder fs-24"></i>
                                              <a href="/knowledgebase-view" className="text-base font-medium text-gray-900 truncate">Manager Self-Service (MSS) <span className="text-primary">( 12 )</span></a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How to Approve or Reject Employee Requests </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Viewing and managing team attendance </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How to conduct performance reviews </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Approving expense claims for your team </a>
                                          </div> 
                                          <div className="flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How to update & view team’s work schedules </a>
                                          </div> 
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 flex items-center">
                                              <i className="me-1 text-primary ti ti-folder fs-24"></i>
                                              <a href="/knowledgebase-view" className="text-base font-medium text-gray-900 truncate">Payroll Management <span className="text-primary">( 08 )</span></a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How Payroll is Processed : A Step-by-Step Guide </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Deductions, Overtime, and Bonuses </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">What to Do if There’s a Payroll Discrepancy </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How to Access Historical Payroll Information </a>
                                          </div> 
                                          <div className="flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Managing Employee Tax Information and Filing </a>
                                          </div> 
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 flex items-center">
                                              <i className="me-1 text-primary ti ti-folder fs-24"></i>
                                              <a href="/knowledgebase-view" className="text-base font-medium text-gray-900 truncate">Attendance & Time Tracking <span className="text-primary">( 07 )</span></a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How to clock in/out using the hrms portal </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Submitting timesheets for approval </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Tracking overtime & managing work hours in hrms </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How to view and manage shifts and schedules </a>
                                          </div> 
                                          <div className="flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Generating attendance reports for your team </a>
                                          </div> 
          							</div>
          						</div>
          					</div>
                              <div className="col-xl-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 flex items-center">
                                              <i className="me-1 text-primary ti ti-folder fs-24"></i>
                                              <a href="/knowledgebase-view" className="text-base font-medium text-gray-900 truncate">Leave Management <span className="text-primary">( 06 )</span></a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How to Request Casual or Medical Leave </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How Leave Balances Are Calculated in Hrms </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Leave Approval Workflow : Guide for Managers </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Viewing Your Leave History & Pending Requests </a>
                                          </div> 
                                          <div className="flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Understanding Different Types of Leaves </a>
                                          </div> 
          							</div>
          						</div>
          					</div>
                              <div className="col-xl-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 flex items-center">
                                              <i className="me-1 text-primary ti ti-folder fs-24"></i>
                                              <a href="/knowledgebase-view" className="text-base font-medium text-gray-900 truncate">Recruitment & Onboarding <span className="text-primary">( 10 )</span></a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How to Apply for Internal Job Postings in Hrms </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Creating & Posting Job Openings as a Recruiter </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Tracking Applicants and Scheduling Interviews </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How to Complete New Hire Onboarding Process </a>
                                          </div> 
                                          <div className="flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Uploading & Verifying New Employee Documents </a>
                                          </div> 
          							</div>
          						</div>
          					</div>
                              <div className="col-xl-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 flex items-center">
                                              <i className="me-1 text-primary ti ti-folder fs-24"></i>
                                              <a href="/knowledgebase-view" className="text-base font-medium text-gray-900 truncate">Performance Management <span className="text-primary">( 13 )</span></a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Setting and Tracking Your Employee Goals </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Conducting 360-degree Feedback in Hrms </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How to Complete a Performance Review </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How to Update Employee Development Plans </a>
                                          </div> 
                                          <div className="flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Generating Performance Reports and Metrics </a>
                                          </div> 
          							</div>
          						</div>
          					</div>
                              <div className="col-xl-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 flex items-center">
                                              <i className="me-1 text-primary ti ti-folder fs-24"></i>
                                              <a href="/knowledgebase-view" className="text-base font-medium text-gray-900 truncate">Reports & Analytics <span className="text-primary">( 15 )</span></a>
                                          </div>
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How to Generate Employee Attendance Reports </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Creating Custom Payroll Reports </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Analyzing Workforce Metrics in Hrms </a>
                                          </div> 
                                          <div className="mb-2 pb-1 flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">How to Track Performance Metrics and KPIs </a>
                                          </div> 
                                          <div className="flex items-center">
                                              <i className="me-1 ti ti-file"></i>
                                              <a href="javascript:void(0);" className="text-sm font-normal truncate text-gray">Viewing and Analyzing Compensation </a>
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
