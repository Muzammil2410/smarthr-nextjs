import { MainWrapper } from "@/components/layout/main-wrapper";

export default function CandidatesPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Candidates List</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Administration
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Candidates List</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="me-2 mb-2">
          							<div className="border bg-white rounded p-1 me-2 flex items-center icon-list">
                                          <a href="/candidates-kanban" className="me-1 btn btn-icon btn-sm"><i className="ti ti-layout-kanban"></i></a>
          								<a href="/candidates" className="text-white me-1 bg-primary btn btn-icon btn-sm active"><i className="ti ti-list-tree"></i></a>                                
          								<a href="/candidates-grid" className="btn btn-icon btn-sm"><i className="ti ti-layout-grid"></i></a>
          							</div>
          						</div>
          						<div className="me-2 mb-2">
          							<div className="dropdown">
          								<a href="javascript:void(0);"
          									className="inline-flex items-center dropdown-toggle btn btn-white"
          									data-bs-toggle="dropdown">
          									<i className="me-1 ti ti-file-export"></i>Export
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i
          												className="me-1 ti ti-file-type-pdf"></i>Export as PDF</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i
          												className="me-1 ti ti-file-type-xls"></i>Export as Excel </a>
          									</li>
          								</ul>
          							</div>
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
          						<h5>Candidates List</h5>
          						<div className="flex-wrap flex items-center my-xl-auto right-content row-gap-3">
          							<div className="me-3">
          								<div className="relative input-icon-end">
          									<input type="text" className="form-control date-range bookingrange"
          										placeholder="dd/mm/yyyy - dd/mm/yyyy" />
          									<span className="input-icon-addon">
          										<i className="ti ti-chevron-down"></i>
          									</span>
          								</div>
          							</div>
          							<div className="me-3 dropdown">
          								<a href="javascript:void(0);"
          									className="inline-flex items-center dropdown-toggle btn btn-white"
          									data-bs-toggle="dropdown">
          									Role
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Accountant</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Accountant</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Technician</a>
          									</li>
          								</ul>
          							</div>
          							<div className="me-3 dropdown">
          								<a href="javascript:void(0);"
          									className="inline-flex items-center dropdown-toggle btn btn-white"
          									data-bs-toggle="dropdown">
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
          								<a href="javascript:void(0);"
          									className="inline-flex items-center dropdown-toggle btn btn-white"
          									data-bs-toggle="dropdown">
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
          										<th>Cand ID</th>
          										<th>Candidate</th>
          										<th>Applied Role</th>
          										<th>Phone</th>
          										<th>Applied Date</th>
          										<th>Resume</th>
          										<th>Status</th>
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
          										<td>Cand-001</td>
          										<td>
          
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-01.jpg"
          														className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Harold Gaynor</a></h6>
          													<span className="mt-1 block">harold@example.com</span>
          												</div>
          											</div>
          										</td>
          										<td>Accountant</td>
          										<td>(146) 8964 278</td>
          										<td>12 Sep 2024 </td>
          										<td>
          											<div className="inline-flex">
          												<a href="#" className="me-2 text-base text-gray"><i
          														className="ti ti-file-text"></i></a>
          												<a href="#" className="text-base text-gray"><i className="ti ti-download"></i></a>
          											</div>
          										</td>
          
          										<td><span className="border badge border-purple text-purple"><i
          													className="ti ti-point-filled"></i>Sent</span></td>
          										<td>
          											<div className="inline-flex action-icon">
          												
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
          										<td>Cand-002</td>
          										<td>
          
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-34.jpg"
          														className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Sandra Ornellas</a></h6>
          													<span className="mt-1 block">sandra@example.com</span>
          												</div>
          											</div>
          										</td>
          										<td>App Developer</td>
          										<td>(148) 9648 218</td>
          										<td>24 Oct 2024</td>
          										<td>
          											<div className="inline-flex">
          												<a href="#" className="me-2 text-base text-gray"><i
          														className="ti ti-file-text"></i></a>
          												<a href="#" className="text-base text-gray"><i className="ti ti-download"></i></a>
          											</div>
          										</td>
          
          										<td><span className="border badge border-pink text-pink"><i
          													className="ti ti-point-filled"></i>Scheduled</span></td>
          										<td>
          											<div className="inline-flex action-icon">
          												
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
          										<td>Cand-003</td>
          										<td>
          
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-09.jpg"
          														className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">John Harris</a></h6>
          													<span className="mt-1 block">john@example.com</span>
          												</div>
          											</div>
          										</td>
          										<td>Technician</td>
          										<td>(196) 2348 947</td>
          										<td>18 Feb 2024</td>
          										<td>
          											<div className="inline-flex">
          												<a href="#" className="me-2 text-base text-gray"><i
          														className="ti ti-file-text"></i></a>
          												<a href="#" className="text-base text-gray"><i className="ti ti-download"></i></a>
          											</div>
          										</td>
          
          										<td><span className="border text-blue-600 badge border-info"><i
          													className="ti ti-point-filled"></i>Interviewed</span></td>
          										<td>
          											<div className="inline-flex action-icon">
          												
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
          										<td>Cand-004</td>
          										<td>
          
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-26.jpg"
          														className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Carole Langan</a></h6>
          													<span className="mt-1 block">carole@example.com</span>
          												</div>
          											</div>
          										</td>
          										<td>Web Developer</td>
          										<td>(138) 6487 295</td>
          										<td>17 Oct 2024</td>
          										<td>
          											<div className="inline-flex">
          												<a href="#" className="me-2 text-base text-gray"><i
          														className="ti ti-file-text"></i></a>
          												<a href="#" className="text-base text-gray"><i className="ti ti-download"></i></a>
          											</div>
          										</td>
          
          										<td><span className="border text-yellow-600 badge border-warning"><i
          													className="ti ti-point-filled"></i>Offered</span></td>
          										<td>
          											<div className="inline-flex action-icon">
          												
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
          										<td>Cand-005</td>
          										<td>
          
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-39.jpg"
          														className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Charles Marks</a></h6>
          													<span className="mt-1 block">charles@example.com</span>
          												</div>
          											</div>
          										</td>
          										<td>Sales Executive Officer</td>
          										<td>(154) 6485 218</td>
          										<td>20 Jul 2024</td>
          										<td>
          											<div className="inline-flex">
          												<a href="#" className="me-2 text-base text-gray"><i
          														className="ti ti-file-text"></i></a>
          												<a href="#" className="text-base text-gray"><i className="ti ti-download"></i></a>
          											</div>
          										</td>
          
          										<td><span className="border text-green-600 badge border-success"><i
          													className="ti ti-point-filled"></i>Hired</span></td>
          										<td>
          											<div className="inline-flex action-icon">
          												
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
          										<td>Cand-006</td>
          										<td>
          
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-24.jpg"
          														className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Kerry Drake</a></h6>
          													<span className="mt-1 block">kerry@example.com</span>
          												</div>
          											</div>
          										</td>
          										<td>Designer</td>
          										<td>(185) 5947 097</td>
          										<td>20 Jul 2024</td>
          										<td>
          											<div className="inline-flex">
          												<a href="#" className="me-2 text-base text-gray"><i
          														className="ti ti-file-text"></i></a>
          												<a href="#" className="text-base text-gray"><i className="ti ti-download"></i></a>
          											</div>
          										</td>
          
          										<td><span className="border text-red-600 badge border-danger"><i
          													className="ti ti-point-filled"></i>Rejected</span></td>
          										<td>
          											<div className="inline-flex action-icon">
          												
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
          										<td>Cand-007</td>
          										<td>
          
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-33.jpg"
          														className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">David Carmona</a></h6>
          													<span className="mt-1 block">david@example.com</span>
          												</div>
          											</div>
          										</td>
          										<td>Account Manager</td>
          										<td>(106) 3485 978</td>
          										<td>29 Aug 2024</td>
          										<td>
          											<div className="inline-flex">
          												<a href="#" className="me-2 text-base text-gray"><i
          														className="ti ti-file-text"></i></a>
          												<a href="#" className="text-base text-gray"><i className="ti ti-download"></i></a>
          											</div>
          										</td>
          
          										<td><span className="border text-green-600 badge border-success"><i
          													className="ti ti-point-filled"></i>Hired</span></td>
          										<td>
          											<div className="inline-flex action-icon">
          												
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
          										<td>Cand-008</td>
          										<td>
          
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-10.jpg"
          														className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Margaret Soto</a></h6>
          													<span className="mt-1 block">margaret@example.com</span>
          												</div>
          											</div>
          										</td>
          										<td>SEO Analyst</td>
          										<td>(174) 3795 107</td>
          										<td>22 Feb 2024</td>
          										<td>
          											<div className="inline-flex">
          												<a href="#" className="me-2 text-base text-gray"><i
          														className="ti ti-file-text"></i></a>
          												<a href="#" className="text-base text-gray"><i className="ti ti-download"></i></a>
          											</div>
          										</td>
          
          										<td><span className="border badge border-pink text-pink"><i
          													className="ti ti-point-filled"></i>Scheduled</span></td>
          										<td>
          											<div className="inline-flex action-icon">
          												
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
          										<td>Cand-009</td>
          										<td>
          
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-11.jpg"
          														className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Jeffrey Thaler</a></h6>
          													<span className="mt-1 block">jeffrey@example.com</span>
          												</div>
          											</div>
          										</td>
          										<td>Admin</td>
          										<td>(128) 0975 348</td>
          										<td>03 Nov 2024</td>
          										<td>
          											<div className="inline-flex">
          												<a href="#" className="me-2 text-base text-gray"><i
          														className="ti ti-file-text"></i></a>
          												<a href="#" className="text-base text-gray"><i className="ti ti-download"></i></a>
          											</div>
          										</td>
          
          										<td><span className="border badge border-purple text-purple"><i
          													className="ti ti-point-filled"></i>App Received</span></td>
          										<td>
          											<div className="inline-flex action-icon">
          												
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
          										<td>Cand-010</td>
          										<td>
          
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-57.jpg"
          														className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Joyce Golston</a></h6>
          													<span className="mt-1 block">joyce@example.com</span>
          												</div>
          											</div>
          										</td>
          										<td>Business Analyst</td>
          										<td>(132) 1876 304</td>
          										<td>17 Dec 2024</td>
          										<td>
          											<div className="inline-flex">
          												<a href="#" className="me-2 text-base text-gray"><i
          														className="ti ti-file-text"></i></a>
          												<a href="#" className="text-base text-gray"><i className="ti ti-download"></i></a>
          											</div>
          										</td>
          
          										<td><span className="border text-green-600 badge border-success"><i
          													className="ti ti-point-filled"></i>Hired</span></td>
          										<td>
          											<div className="inline-flex action-icon">
          												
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
