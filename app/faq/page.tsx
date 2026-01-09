import { MainWrapper } from "@/components/layout/main-wrapper";

export default function FaqPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Faq</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Content
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Faq</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="mb-2">
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_faq" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add New Faq</a>
          						</div>
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				
          
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5>FAQ List</h5>
          					</div>
          					<div className="p-0 card-body">
          						<div className="custom-datatable-filter table-responsive">
          							<table className="table datatable">
          								<thead className="thead-light">
          									<tr>
          										<th className="no-sort">
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" id="select-all" />
          											</div>
          										</th>
          										<th>Questions</th>
          										<th>Answers</th>
          										<th>Categories</th>
          										<th></th>
          									</tr>
          								</thead>
          								<tbody>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
                                                  <td>
                                                      <h6 className="font-medium"><a href="#">What is an HRMS?</a></h6>
                                                  </td>
                                                  <td>Software system that automates and manages various human resources tasks</td>
          										<td>General</td>										
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" data-bs-toggle="modal" data-bs-target="#edit_faq" className="me-2"><i className="ti ti-edit"></i></a>
          												<a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
                                              <tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
                                                  <td>
                                                      <h6 className="font-medium"><a href="#">How does an HRMS benefit organizations?</a></h6>
                                                  </td>
                                                  <td>It enhances operational efficiency, reduces manual errors, and centralizes HR tasks</td>
          										<td>General</td>										
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" data-bs-toggle="modal" data-bs-target="#edit_faq" className="me-2"><i className="ti ti-edit"></i></a>
          												<a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
                                              <tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
                                                  <td>
                                                      <h6 className="font-medium"><a href="#">Is the data stored in an SmartHR secure?</a></h6>
                                                  </td>
                                                  <td>Yes, SmartHR is design with advanced security measures, including data encryption</td>
          										<td>Feature</td>										
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" data-bs-toggle="modal" data-bs-target="#edit_faq" className="me-2"><i className="ti ti-edit"></i></a>
          												<a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
                                              <tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
                                                  <td>
                                                      <h6 className="font-medium"><a href="#">How do I add a new employee to the HRMS?</a></h6>
                                                  </td>
                                                  <td>Add new employees by  entering their personal details & setting up their profiles.</td>
          										<td>Employee</td>										
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" data-bs-toggle="modal" data-bs-target="#edit_faq" className="me-2"><i className="ti ti-edit"></i></a>
          												<a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
                                              <tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
                                                  <td>
                                                      <h6 className="font-medium"><a href="#">How do I generate custom reports in the SmartHR?</a></h6>
                                                  </td>
                                                  <td>Custom reports can be generated using the reporting module within the HRMS</td>
          										<td>Reports</td>										
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" data-bs-toggle="modal" data-bs-target="#edit_faq" className="me-2"><i className="ti ti-edit"></i></a>
          												<a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
                                              <tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
                                                  <td>
                                                      <h6 className="font-medium"><a href="#">How do I schedule training sessions in the HRMS?</a></h6>
                                                  </td>
                                                  <td>Creating training events, setting dates and times, and enrolling employees</td>
          										<td>Leaves</td>										
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" data-bs-toggle="modal" data-bs-target="#edit_faq" className="me-2"><i className="ti ti-edit"></i></a>
          												<a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
                                              <tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
                                                  <td>
                                                      <h6 className="font-medium"><a href="#">How do I process payroll in the SmartHR?</a></h6>
                                                  </td>
                                                  <td>Reviewing employee hours and deductions and executing payments.</td>
          										<td>Payroll</td>										
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" data-bs-toggle="modal" data-bs-target="#edit_faq" className="me-2"><i className="ti ti-edit"></i></a>
          												<a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
                                              <tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
                                                  <td>
                                                      <h6 className="font-medium"><a href="#">How do I export reports from the HRMS?</a></h6>
                                                  </td>
                                                  <td>Export reports by selecting the desired report format and using the export function</td>
          										<td>Reports</td>										
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" data-bs-toggle="modal" data-bs-target="#edit_faq" className="me-2"><i className="ti ti-edit"></i></a>
          												<a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
                                              <tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
                                                  <td>
                                                      <h6 className="font-medium"><a href="#">Can I track employee attendance and absences?</a></h6>
                                                  </td>
                                                  <td>Yes, track attendance and absences by using the attendance management</td>
          										<td>Employee</td>										
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" data-bs-toggle="modal" data-bs-target="#edit_faq" className="me-2"><i className="ti ti-edit"></i></a>
          												<a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
                                              <tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
                                                  <td>
                                                      <h6 className="font-medium"><a href="#">Can I track employee attendance and absences?</a></h6>
                                                  </td>
                                                  <td>Yes, track attendance and absences by using the attendance management</td>
          										<td>Employee</td>										
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" data-bs-toggle="modal" data-bs-target="#edit_faq" className="me-2"><i className="ti ti-edit"></i></a>
          												<a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
                                              <tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
                                                  <td>
                                                      <h6 className="font-medium"><a href="#">How can I assign a ticket to a specific team member?</a></h6>
                                                  </td>
                                                  <td>Assign a ticket by selecting the ticket from the queue, choosing the team member</td>
          										<td>Tickets</td>										
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" data-bs-toggle="modal" data-bs-target="#edit_faq" className="me-2"><i className="ti ti-edit"></i></a>
          												<a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
          									</tr>
          								</tbody>
          							</table>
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
