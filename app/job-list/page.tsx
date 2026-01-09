import { MainWrapper } from "@/components/layout/main-wrapper";

export default function JobListPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Jobs</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Administration
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Jobs</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          
          						<div className="me-2 mb-2">
          							<div className="border bg-white rounded p-1 me-2 flex items-center icon-list">
          								<a href="/job-list" className="text-white me-1 bg-primary btn btn-icon btn-sm active"><i className="ti ti-list-tree"></i></a>
          								<a href="/job-grid" className="btn btn-icon btn-sm"><i className="ti ti-layout-grid"></i></a>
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
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_post" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Post job</a>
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
          						<h5>Job List</h5>
          						<div className="flex-wrap flex items-center my-xl-auto right-content row-gap-3">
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
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Senior IOS Developer</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Junior PHP Developer</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Network Engineer</a>
          									</li>
          								</ul>
          							</div>
          							<div className="me-3 dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									Select Status
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Accepted</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">sent</a>
          									</li>
                                              <li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Expired</a>
          									</li>
                                              <li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Declined</a>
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
          										<th>Job ID</th>
                                                  <th>Job Title</th>
          										<th>Category</th>
          										<th>Location</th>
                                                  <th>Salary Range</th>
                                                  <th>Posted  Date</th>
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
                                                  <td >Job-001</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="rounded bg-gray-100 avatar avatar-md">
          													<img src="/assets/img/icons/apple.svg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Senior IOS Developer</a></h6>
                                                              <span className="mt-1 block">25 Applicants</span>
          												</div>
          											</div>
          										</td>
          										<td>Software</td>
          										<td>New York , USA</td>
          										<td>30, 000 - 35, 000 / month</td>
                                                  <td>12 Sep 2024 </td>
                                                 
                                                  <td>
          											<div className="inline-flex action-icon">
          											       <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_post"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
                                              </tr>
                                              <tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
                                                  <td >Job-002</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="rounded bg-gray-100 avatar avatar-md">
          													<img src="/assets/img/icons/php.svg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Junior PHP Developer</a></h6>
                                                              <span className="mt-1 block">20 Applicants</span>
          												</div>
          											</div>
          										</td>
          										<td>Software</td>
          										<td>Los Angeles, USA</td>
          										<td>20, 000 - 25, 000 / month</td>
                                                  <td>24 Oct 2024 </td>
                                                 
                                                  <td>
          											<div className="inline-flex action-icon">
          											       <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_post"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
                                              </tr>
                                              <tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
                                                  <td >Job-003</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="rounded bg-gray-100 avatar avatar-md">
          													<img src="/assets/img/icons/black.svg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Junior PHP Developer</a></h6>
                                                              <span className="mt-1 block">20 Applicants</span>
          												</div>
          											</div>
          										</td>
          										<td>Software</td>
          										<td>Los Angeles, USA</td>
          										<td>20, 000 - 25, 000 / month</td>
                                                  <td>24 Oct 2024 </td>
                                                 
                                                  <td>
          											<div className="inline-flex action-icon">
          											       <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_post"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
                                              </tr>
                                              <tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
                                                  <td >Job-004</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="rounded bg-gray-100 avatar avatar-md">
          													<img src="/assets/img/icons/react.svg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Junior React Developer </a></h6>
                                                              <span className="mt-1 block">35 Applicants</span>
          												</div>
          											</div>
          										</td>
          										<td>Software</td>
          										<td>Bristol, UK</td>
          										<td>30, 000 - 35, 000 / month</td>
                                                  <td>18 Feb 2024 </td>
                                                 
                                                  <td>
          											<div className="inline-flex action-icon">
          											       <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_post"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
                                              </tr>
                                              <tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
                                                  <td >Job-005</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="rounded bg-gray-100 avatar avatar-md">
          													<img src="/assets/img/icons/laravel.svg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Senior Laravel Developer </a></h6>
                                                              <span className="mt-1 block">40 Applicants</span>
          												</div>
          											</div>
          										</td>
          										<td>Software</td>
          										<td>Washington, USA</td>
          										<td>32, 000 - 36, 000 / month</td>
                                                  <td>20 Jul 2024</td>
                                                 
                                                  <td>
          											<div className="inline-flex action-icon">
          											       <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_post"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
                                              </tr>
                                              <tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
                                                  <td >Job-006</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="rounded bg-gray-100 avatar avatar-md">
          													<img src="/assets/img/icons/devops.svg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">DevOps Engineer</a></h6>
                                                              <span className="mt-1 block">20 Applicants</span>
          												</div>
          											</div>
          										</td>
          										<td>Software</td>
          										<td>Coventry, UK</td>
          										<td>25, 000 - 35, 000 / month</td>
                                                  <td>10 Apr 2024</td>
                                                 
                                                  <td>
          											<div className="inline-flex action-icon">
          											       <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_post"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
                                              </tr>
                                              <tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
                                                  <td >Job-007</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="rounded bg-gray-100 avatar avatar-md">
          													<img src="/assets/img/icons/android.svg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Junior Android Developer</a></h6>
                                                              <span className="mt-1 block">25 Applicants</span>
          												</div>
          											</div>
          										</td>
          										<td>Software</td>
          										<td>Chicago, USA</td>
          										<td>28, 000 - 32, 000 / month</td>
                                                  <td>29 Aug 2024</td>
                                                 
                                                  <td>
          											<div className="inline-flex action-icon">
          											       <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_post"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
                                              </tr>
                                              <tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
                                                  <td >Job-008</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="rounded bg-gray-100 avatar avatar-md">
          													<img src="/assets/img/icons/html.svg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Senior HTML Developer</a></h6>
                                                              <span className="mt-1 block">35 Applicants</span>
          												</div>
          											</div>
          										</td>
          										<td>Software</td>
          										<td>Carlisle, UK</td>
          										<td>25, 000 - 28, 000 / month</td>
                                                  <td>22 Feb 2024</td>
                                                 
                                                  <td>
          											<div className="inline-flex action-icon">
          											       <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_post"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
                                              </tr>
                                              <tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
                                                  <td >Job-009</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="rounded bg-gray-100 avatar avatar-md">
          													<img src="/assets/img/icons/ui.svg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Junior UI/UX Designer</a></h6>
                                                              <span className="mt-1 block">20 Applicants</span>
          												</div>
          											</div>
          										</td>
          										<td>Software</td>
          										<td>Lancaster, UK</td>
          										<td>20, 000 - 25, 000 / month</td>
                                                  <td>03 Nov 2024</td>
                                                 
                                                  <td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_post"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          											</div>
          										</td>
                                              </tr>
                                              <tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
                                                  <td >Job-010</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="rounded bg-gray-100 avatar avatar-md">
          													<img src="/assets/img/icons/grafic.svg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Senior Graphic Designer</a></h6>
                                                              <span className="mt-1 block">25 Applicants</span>
          												</div>
          											</div>
          										</td>
          										<td>Software</td>
          										<td>San Diego, USA</td>
          										<td>22, 000 - 28, 000 / month</td>
                                                  <td>17 Dec 2024</td>
                                                 
                                                  <td>
          											<div className="inline-flex action-icon">
          											       <a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_post"><i className="ti ti-edit"></i></a>
          												<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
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
