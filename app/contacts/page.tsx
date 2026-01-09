import { MainWrapper } from "@/components/layout/main-wrapper";

export default function ContactsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Contacts</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									CRM
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Contacts List</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="me-2 mb-2">
          							<div className="border bg-white rounded p-1 me-2 flex items-center icon-list">
          								<a href="contacts.hmtl" className="text-white me-1 bg-primary btn btn-icon btn-sm active"><i className="ti ti-list-tree"></i></a>
          								<a href="/contacts-grid" className="btn btn-icon btn-sm"><i className="ti ti-layout-grid"></i></a>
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
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_contact" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Contact</a>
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
          						<h5>Contact List</h5>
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
          									Select Status
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Active</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Inactive</a>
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
          										<th>Name</th>
          										<th>Email</th>
          										<th>Phone</th>
          										<th>Location</th>
          										<th>Rating</th>
          										<th>Owner</th>
          										<th>Contact</th>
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
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="/contact-details" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-49.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="/contact-details">Darlee Robertson</a></h6>
          													<span className="text-xs font-normal">Facility Manager</span>
          												</div>
          											</div>
          										</td>
          										<td>darlee@example.com</td>
          										<td>(163) 2459 315</td>
          										<td>
          											Germany
          										</td>
          										<td><span className="flex items-center"><i className="me-2 text-yellow-600 ti ti-star-filled"></i>4.2</span></td>
          										<td>Hendry Milner</td>
          										<td>
          											<ul className="flex items-center contact-icon">
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-mail"><span className="flex items-center justify-center"><i className="ti ti-mail text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-call"><span className="flex items-center justify-center"><i className="ti ti-phone-call text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-msg"><span className="flex items-center justify-center"><i className="ti ti-message-2 text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-skype"><span className="flex items-center justify-center"><i className="ti ti-brand-skype text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-facebook"><span className="flex items-center justify-center"><i className="ti ti-brand-facebook text-gray-5"></i></span></a></li>
          											</ul>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_contact"><i className="ti ti-edit"></i></a>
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
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="/contact-details" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-50.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="/contact-details">Sharon Roy</a></h6>
          													<span className="text-xs font-normal">Installer</span>
          												</div>
          											</div>
          										</td>
          										<td>sharon@example.com</td>
          										<td>(146) 1249 296</td>
          										<td>
          											USA
          										</td>
          										<td><span className="flex items-center"><i className="me-2 text-yellow-600 ti ti-star-filled"></i>5.0</span></td>
          										<td>Guilory Berggren</td>
          										<td>
          											<ul className="flex items-center contact-icon">
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-mail"><span className="flex items-center justify-center"><i className="ti ti-mail text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-call"><span className="flex items-center justify-center"><i className="ti ti-phone-call text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-msg"><span className="flex items-center justify-center"><i className="ti ti-message-2 text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-skype"><span className="flex items-center justify-center"><i className="ti ti-brand-skype text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-facebook"><span className="flex items-center justify-center"><i className="ti ti-brand-facebook text-gray-5"></i></span></a></li>
          											</ul>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_contact"><i className="ti ti-edit"></i></a>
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
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="/contact-details" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-51.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="/contact-details">Vaughan Lewis</a></h6>
          													<span className="text-xs font-normal">Senior  Manager</span>
          												</div>
          											</div>
          										</td>
          										<td>vaughan@example.com</td>
          										<td>(135) 3489 516</td>
          										<td>
          											Canada
          										</td>
          										<td><span className="flex items-center"><i className="me-2 text-yellow-600 ti ti-star-filled"></i>3.5</span></td>
          										<td>Jami Carlile</td>
          										<td>
          											<ul className="flex items-center contact-icon">
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-mail"><span className="flex items-center justify-center"><i className="ti ti-mail text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-call"><span className="flex items-center justify-center"><i className="ti ti-phone-call text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-msg"><span className="flex items-center justify-center"><i className="ti ti-message-2 text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-skype"><span className="flex items-center justify-center"><i className="ti ti-brand-skype text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-facebook"><span className="flex items-center justify-center"><i className="ti ti-brand-facebook text-gray-5"></i></span></a></li>
          											</ul>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_contact"><i className="ti ti-edit"></i></a>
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
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="/contact-details" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-02.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="/contact-details">Jessica Louise</a></h6>
          													<span className="text-xs font-normal">Test Engineer</span>
          												</div>
          											</div>
          										</td>
          										<td>jessica@example.com</td>
          										<td>(158) 3459 596</td>
          										<td>
          											India
          										</td>
          										<td><span className="flex items-center"><i className="me-2 text-yellow-600 ti ti-star-filled"></i>4.5</span></td>
          										<td>Theresa Nelson</td>
          										<td>
          											<ul className="flex items-center contact-icon">
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-mail"><span className="flex items-center justify-center"><i className="ti ti-mail text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-call"><span className="flex items-center justify-center"><i className="ti ti-phone-call text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-msg"><span className="flex items-center justify-center"><i className="ti ti-message-2 text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-skype"><span className="flex items-center justify-center"><i className="ti ti-brand-skype text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-facebook"><span className="flex items-center justify-center"><i className="ti ti-brand-facebook text-gray-5"></i></span></a></li>
          											</ul>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_contact"><i className="ti ti-edit"></i></a>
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
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="/contact-details" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-52.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="/contact-details">Carol Thomas</a></h6>
          													<span className="text-xs font-normal">UI /UX Designer</span>
          												</div>
          											</div>
          										</td>
          										<td>carol@example.com</td>
          										<td>(196) 4862 196</td>
          										<td>
          											China
          										</td>
          										<td><span className="flex items-center"><i className="me-2 text-yellow-600 ti ti-star-filled"></i>4.7</span></td>
          										<td>Smith Cooper</td>
          										<td>
          											<ul className="flex items-center contact-icon">
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-mail"><span className="flex items-center justify-center"><i className="ti ti-mail text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-call"><span className="flex items-center justify-center"><i className="ti ti-phone-call text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-msg"><span className="flex items-center justify-center"><i className="ti ti-message-2 text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-skype"><span className="flex items-center justify-center"><i className="ti ti-brand-skype text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-facebook"><span className="flex items-center justify-center"><i className="ti ti-brand-facebook text-gray-5"></i></span></a></li>
          											</ul>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_contact"><i className="ti ti-edit"></i></a>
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
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="/contact-details" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-57.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="/contact-details">Dawn Mercha</a></h6>
          													<span className="text-xs font-normal">Technician</span>
          												</div>
          											</div>
          										</td>
          										<td>dawn@example.com</td>
          										<td>(163) 6498 256</td>
          										<td>
          											Japan
          										</td>
          										<td><span className="flex items-center"><i className="me-2 text-yellow-600 ti ti-star-filled"></i>5.0</span></td>
          										<td>Martin Lewis</td>
          										<td>
          											<ul className="flex items-center contact-icon">
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-mail"><span className="flex items-center justify-center"><i className="ti ti-mail text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-call"><span className="flex items-center justify-center"><i className="ti ti-phone-call text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-msg"><span className="flex items-center justify-center"><i className="ti ti-message-2 text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-skype"><span className="flex items-center justify-center"><i className="ti ti-brand-skype text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-facebook"><span className="flex items-center justify-center"><i className="ti ti-brand-facebook text-gray-5"></i></span></a></li>
          											</ul>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_contact"><i className="ti ti-edit"></i></a>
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
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="/contact-details" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-54.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="/contact-details">Rachel Hampton</a></h6>
          													<span className="text-xs font-normal">Software Developer</span>
          												</div>
          											</div>
          										</td>
          										<td>rachel@example.com</td>
          										<td>(154) 6481 075</td>
          										<td>
          											Indonesia
          										</td>
          										<td><span className="flex items-center"><i className="me-2 text-yellow-600 ti ti-star-filled"></i>3.1</span></td>
          										<td>Newell Egan</td>
          										<td>
          											<ul className="flex items-center contact-icon">
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-mail"><span className="flex items-center justify-center"><i className="ti ti-mail text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-call"><span className="flex items-center justify-center"><i className="ti ti-phone-call text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-msg"><span className="flex items-center justify-center"><i className="ti ti-message-2 text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-skype"><span className="flex items-center justify-center"><i className="ti ti-brand-skype text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-facebook"><span className="flex items-center justify-center"><i className="ti ti-brand-facebook text-gray-5"></i></span></a></li>
          											</ul>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_contact"><i className="ti ti-edit"></i></a>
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
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="/contact-details" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-56.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="/contact-details">Jonelle Curtiss</a></h6>
          													<span className="text-xs font-normal">Supervisor</span>
          												</div>
          											</div>
          										</td>
          										<td>jonella@example.com</td>
          										<td>(184) 6348 195</td>
          										<td>
          											Cuba
          										</td>
          										<td><span className="flex items-center"><i className="me-2 text-yellow-600 ti ti-star-filled"></i>5.0</span></td>
          										<td>Janet Carlson</td>
          										<td>
          											<ul className="flex items-center contact-icon">
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-mail"><span className="flex items-center justify-center"><i className="ti ti-mail text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-call"><span className="flex items-center justify-center"><i className="ti ti-phone-call text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-msg"><span className="flex items-center justify-center"><i className="ti ti-message-2 text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-skype"><span className="flex items-center justify-center"><i className="ti ti-brand-skype text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-facebook"><span className="flex items-center justify-center"><i className="ti ti-brand-facebook text-gray-5"></i></span></a></li>
          											</ul>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_contact"><i className="ti ti-edit"></i></a>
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
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="/contact-details" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-26.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="/contact-details">Jonathan Smith</a></h6>
          													<span className="text-xs font-normal">Team Lead Dev</span>
          												</div>
          											</div>
          										</td>
          										<td>jonathan@example.com</td>
          										<td>(175) 2496 125</td>
          										<td>
          											Israel
          										</td>
          										<td><span className="flex items-center"><i className="me-2 text-yellow-600 ti ti-star-filled"></i>2.7</span></td>
          										<td>Craig Brown</td>
          										<td>
          											<ul className="flex items-center contact-icon">
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-mail"><span className="flex items-center justify-center"><i className="ti ti-mail text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-call"><span className="flex items-center justify-center"><i className="ti ti-phone-call text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-msg"><span className="flex items-center justify-center"><i className="ti ti-message-2 text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-skype"><span className="flex items-center justify-center"><i className="ti ti-brand-skype text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-facebook"><span className="flex items-center justify-center"><i className="ti ti-brand-facebook text-gray-5"></i></span></a></li>
          											</ul>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_contact"><i className="ti ti-edit"></i></a>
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
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="/contact-details" className="border avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-36.jpg" className="img-fluid" alt="img" />
          												</a>
          												<div className="ms-2">
          													<h6 className="font-medium"><a href="/contact-details">Patricia Carter</a></h6>
          													<span className="text-xs font-normal">Team Lead Dev</span>
          												</div>
          											</div>
          										</td>
          										<td>patricia@example.com</td>
          										<td>(132) 3145 977</td>
          										<td>
          											Colombia
          										</td>
          										<td><span className="flex items-center"><i className="me-2 text-yellow-600 ti ti-star-filled"></i>3.0</span></td>
          										<td>Daniel Byrne</td>
          										<td>
          											<ul className="flex items-center contact-icon">
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-mail"><span className="flex items-center justify-center"><i className="ti ti-mail text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-call"><span className="flex items-center justify-center"><i className="ti ti-phone-call text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-msg"><span className="flex items-center justify-center"><i className="ti ti-message-2 text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-skype"><span className="flex items-center justify-center"><i className="ti ti-brand-skype text-gray-5"></i></span></a></li>
          												<li><a href="#" className="p-1 rounded-full flex items-center justify-center contact-icon-facebook"><span className="flex items-center justify-center"><i className="ti ti-brand-facebook text-gray-5"></i></span></a></li>
          											</ul>
          										</td>
          										<td>
          											<span className="inline-flex items-center badge badge-success badge-xs">
          												<i className="me-1 ti ti-point-filled"></i>Active
          											</span>
          										</td>
          										<td>
          											<div className="inline-flex action-icon">
          												<a href="#" className="me-2" data-bs-toggle="modal" data-bs-target="#edit_contact"><i className="ti ti-edit"></i></a>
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
