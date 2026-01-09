import { MainWrapper } from "@/components/layout/main-wrapper";

export default function RefferalsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Refferals</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Administration
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Refferals</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="mb-2">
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
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				
          
          			
          
          				<div className="card">
          					<div className="flex-wrap flex items-center justify-between card-header row-gap-3">
          						<h5>Refferals List</h5>
          						<div className="flex-wrap flex items-center my-xl-auto right-content row-gap-3">
          							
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
          										<th>Refferals ID</th>
                                                  <th> Referrer Name</th>
          										<th>Job Reffered</th>
          										<th>Referee Name</th>
          										<th>Refferals Bonus</th>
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
                                                  <td>Reff-001</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-32.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Anthony Lewis</a></h6>
                                                              <span className="mt-1 block">Finance</span>
          												</div>
          											</div>
          										</td>
                                                  <td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="rounded bg-gray-100 avatar avatar-md">
          													<img src="/assets/img/icons/apple.svg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Senior IOS Developer</a></h6>
                                                             
          												</div>
          											</div>
          										</td>
                                                  <td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-11.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Harold Gaynor</a></h6>
                                                              <span className="mt-1 block">harold@example.com</span>
          												</div>
          											</div>
          										</td>
                                                  <td>$200</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" ><i className="ti ti-edit"></i></a>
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
                                                  <td>Reff-002</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-09.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Brian Villalobos</a></h6>
                                                              <span className="mt-1 block">Developer</span>
          												</div>
          											</div>
          										</td>
                                                  <td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="rounded bg-gray-100 avatar avatar-md">
          													<img src="/assets/img/icons/php.svg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Junior PHP Developer</a></h6>
                                                             
          												</div>
          											</div>
          										</td>
                                                  <td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-29.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Sandra Ornellas</a></h6>
                                                              <span className="mt-1 block">sandra@example.com</span>
          												</div>
          											</div>
          										</td>
                                                  <td>$100</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" ><i className="ti ti-edit"></i></a>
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
                                                  <td>Reff-003</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-01.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Harvey Smith</a></h6>
                                                              <span className="mt-1 block">Developer</span>
          												</div>
          											</div>
          										</td>
                                                  <td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="rounded bg-gray-100 avatar avatar-md">
          													<img src="/assets/img/icons/black.svg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Network Engineer</a></h6>
                                                             
          												</div>
          											</div>
          										</td>
                                                  <td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-16.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">John Harris</a></h6>
                                                              <span className="mt-1 block">john@example.com</span>
          												</div>
          											</div>
          										</td>
                                                  <td>$300</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" ><i className="ti ti-edit"></i></a>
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
                                                  <td>Reff-004</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-33.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Stephan Peralt</a></h6>
                                                              <span className="mt-1 block">Executive Officer</span>
          												</div>
          											</div>
          										</td>
                                                  <td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="rounded bg-gray-100 avatar avatar-md">
          													<img src="/assets/img/icons/react.svg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Junior React Developer </a></h6>
                                                             
          												</div>
          											</div>
          										</td>
                                                  <td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-57.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Whitney Barnette</a></h6>
                                                              <span className="mt-1 block">whitney@example.com</span>
          												</div>
          											</div>
          										</td>
                                                  <td>$150</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" ><i className="ti ti-edit"></i></a>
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
                                                  <td>Reff-005</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-56.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Doglas Martini</a></h6>
                                                              <span className="mt-1 block">Manager</span>
          												</div>
          											</div>
          										</td>
                                                  <td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="rounded bg-gray-100 avatar avatar-md">
          													<img src="/assets/img/icons/laravel.svg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Senior Laravel Developer </a></h6>
                                                             
          												</div>
          											</div>
          										</td>
                                                  <td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-55.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Richard Thompson</a></h6>
                                                              <span className="mt-1 block">richard@example.com</span>
          												</div>
          											</div>
          										</td>
                                                  <td>$250</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" ><i className="ti ti-edit"></i></a>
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
                                                  <td>Reff-006</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-34.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Linda Ray</a></h6>
                                                              <span className="mt-1 block">Finance</span>
          												</div>
          											</div>
          										</td>
                                                  <td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="rounded bg-gray-100 avatar avatar-md">
          													<img src="/assets/img/icons/devops.svg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">DevOps Engineer</a></h6>
                                                             
          												</div>
          											</div>
          										</td>
                                                  <td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-45.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Kerry Drake</a></h6>
                                                              <span className="mt-1 block">kerry@example.com</span>
          												</div>
          											</div>
          										</td>
                                                  <td>$400</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" ><i className="ti ti-edit"></i></a>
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
                                                  <td>Reff-007</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-42.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Elliot Murray</a></h6>
                                                              <span className="mt-1 block">Developer</span>
          												</div>
          											</div>
          										</td>
                                                  <td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="rounded bg-gray-100 avatar avatar-md">
          													<img src="/assets/img/icons/android.svg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Junior Android Developer</a></h6>
                                                             
          												</div>
          											</div>
          										</td>
                                                  <td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-30.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">David Carmona</a></h6>
                                                              <span className="mt-1 block">david@example.com</span>
          												</div>
          											</div>
          										</td>
                                                  <td>$450</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" ><i className="ti ti-edit"></i></a>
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
                                                  <td>Reff-008</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-38.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Rebecca Smtih</a></h6>
                                                              <span className="mt-1 block">Executive</span>
          												</div>
          											</div>
          										</td>
                                                  <td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="rounded bg-gray-100 avatar avatar-md">
          													<img src="/assets/img/icons/html.svg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Senior HTML Developer</a></h6>
                                                             
          												</div>
          											</div>
          										</td>
                                                  <td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-26.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Margaret Soto</a></h6>
                                                              <span className="mt-1 block">margaret@example.com</span>
          												</div>
          											</div>
          										</td>
                                                  <td>$220</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" ><i className="ti ti-edit"></i></a>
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
                                                  <td>Reff-009</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-52.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Connie Waters</a></h6>
                                                              <span className="mt-1 block">Developer</span>
          												</div>
          											</div>
          										</td>
                                                  <td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="rounded bg-gray-100 avatar avatar-md">
          													<img src="/assets/img/icons/ui.svg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Junior UI/UX Designer</a></h6>
                                                             
          												</div>
          											</div>
          										</td>
                                                  <td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-44.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Jeffrey Thaler</a></h6>
                                                              <span className="mt-1 block">jeffrey@example.com</span>
          												</div>
          											</div>
          										</td>
                                                  <td>$180</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" ><i className="ti ti-edit"></i></a>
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
                                                  <td>Reff-010</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-06.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Lori Broaddus</a></h6>
                                                              <span className="mt-1 block">Finance</span>
          												</div>
          											</div>
          										</td>
                                                  <td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="rounded bg-gray-100 avatar avatar-md">
          													<img src="/assets/img/icons/grafic.svg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Senior Graphic Designer</a></h6>
                                                             
          												</div>
          											</div>
          										</td>
                                                  <td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="avatar avatar-md">
          													<img src="/assets/img/users/user-10.jpg" className="rounded-full img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="#">Joyce Golston</a></h6>
                                                              <span className="mt-1 block">joyce@example.com</span>
          												</div>
          											</div>
          										</td>
                                                  <td>$250</td>
                                                  <td>
          											<div className="inline-flex action-icon">
          											<a href="#" className="me-2" ><i className="ti ti-edit"></i></a>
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
