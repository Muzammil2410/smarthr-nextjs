import { MainWrapper } from "@/components/layout/main-wrapper";

export default function CompaniesGridPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Companies</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									CRM
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Companies Grid</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="me-2 mb-2">
          							<div className="border bg-white rounded p-1 me-2 flex items-center icon-list">
          								<a href="/companies-crm" className="me-1 btn btn-icon btn-sm"><i className="ti ti-list-tree"></i></a>
          								<a href="/companies-grid" className="text-white bg-primary btn btn-icon btn-sm active"><i className="ti ti-layout-grid"></i></a>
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
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_company" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Company</a>
          						</div>
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				
          
          				<div className="card">
          					<div className="p-3 card-body">
          						<div className="flex items-center justify-between">
          							<h5>Companies Grid</h5>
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
          
          				<div className="row">
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/company-details" className="border rounded-full avatar avatar-xl avatar-rounded online">
          											<img src="/assets/img/company/company-12.svg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="me-1 ti ti-edit"></i>Edit</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/company-details">BrightWave Innovations</a></h6>
          									<div className="avatar-list-stacked avatar-group-sm">
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-06.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-07.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-08.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-09.jpg" alt="img" />
          										</span>
          										<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          											+1
          										</a>
          									</div>
          								</div>
          								<div className="flex flex-col">
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-mail-forward text-gray-5"></i>
          										darlee@example.com
          									</p>
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-phone text-gray-5"></i>
          										(163) 2459 315
          									</p>
          									<p className="text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-map-pin text-gray-5"></i>
          										Germany
          									</p>
          								</div>
          								<div className="pt-3 mt-3 flex items-center justify-between border-t">
          									<div className="flex items-center icons-social">
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-mail"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-phone-call"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-message-2"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-brand-skype"></i></a>
          										<a href="#" className="avatar avatar-rounded avatar-sm"><i className="ti ti-brand-facebook"></i></a>
          									</div>
          									<span className="inline-flex items-center"><i className="me-1 text-yellow-600 ti ti-star-filled"></i>4.2</span>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/company-details" className="border rounded-full avatar avatar-xl avatar-rounded online">
          											<img src="/assets/img/company/company-13.svg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="me-1 ti ti-edit"></i>Edit</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/company-details">Stellar Dynamics</a></h6>
          									<div className="avatar-list-stacked avatar-group-sm">
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-04.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          										</span>
          										<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          											+1
          										</a>
          									</div>
          								</div>
          								<div className="flex flex-col">
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-mail-forward text-gray-5"></i>
          										sharon@example.com
          									</p>
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-phone text-gray-5"></i>
          										(146) 1249 296
          									</p>
          									<p className="text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-map-pin text-gray-5"></i>
          										USA
          									</p>
          								</div>
          								<div className="pt-3 mt-3 flex items-center justify-between border-t">
          									<div className="flex items-center icons-social">
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-mail"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-phone-call"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-message-2"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-brand-skype"></i></a>
          										<a href="#" className="avatar avatar-rounded avatar-sm"><i className="ti ti-brand-facebook"></i></a>
          									</div>
          									<span className="inline-flex items-center"><i className="me-1 text-yellow-600 ti ti-star-filled"></i>5.0</span>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/company-details" className="border rounded-full avatar avatar-xl avatar-rounded online">
          											<img src="/assets/img/company/company-14.svg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="me-1 ti ti-edit"></i>Edit</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/company-details">Quantum Nexus</a></h6>
          									<div className="avatar-list-stacked avatar-group-sm">
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-06.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-07.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-04.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          										</span>
          										<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          											+1
          										</a>
          									</div>
          								</div>
          								<div className="flex flex-col">
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-mail-forward text-gray-5"></i>
          										vaughan@example.com
          									</p>
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-phone text-gray-5"></i>
          										(158) 3459 596
          									</p>
          									<p className="text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-map-pin text-gray-5"></i>
          										India
          									</p>
          								</div>
          								<div className="pt-3 mt-3 flex items-center justify-between border-t">
          									<div className="flex items-center icons-social">
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-mail"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-phone-call"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-message-2"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-brand-skype"></i></a>
          										<a href="#" className="avatar avatar-rounded avatar-sm"><i className="ti ti-brand-facebook"></i></a>
          									</div>
          									<span className="inline-flex items-center"><i className="me-1 text-yellow-600 ti ti-star-filled"></i>4.5</span>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/company-details" className="border rounded-full avatar avatar-xl avatar-rounded online">
          											<img src="/assets/img/company/company-15.svg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="me-1 ti ti-edit"></i>Edit</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/company-details">EcoVision Enterprises</a></h6>
          									<div className="avatar-list-stacked avatar-group-sm">
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-08.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-09.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-10.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-11.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-12.jpg" alt="img" />
          										</span>
          										<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          											+1
          										</a>
          									</div>
          								</div>
          								<div className="flex flex-col">
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-mail-forward text-gray-5"></i>
          										jessica@example.com
          									</p>
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-phone text-gray-5"></i>
          										(135) 3489 516
          									</p>
          									<p className="text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-map-pin text-gray-5"></i>
          										Canada
          									</p>
          								</div>
          								<div className="pt-3 mt-3 flex items-center justify-between border-t">
          									<div className="flex items-center icons-social">
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-mail"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-phone-call"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-message-2"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-brand-skype"></i></a>
          										<a href="#" className="avatar avatar-rounded avatar-sm"><i className="ti ti-brand-facebook"></i></a>
          									</div>
          									<span className="inline-flex items-center"><i className="me-1 text-yellow-600 ti ti-star-filled"></i>4.5</span>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/company-details" className="border rounded-full avatar avatar-xl avatar-rounded online">
          											<img src="/assets/img/company/company-16.svg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="me-1 ti ti-edit"></i>Edit</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/company-details">Aurora Technologies</a></h6>
          									<div className="avatar-list-stacked avatar-group-sm">
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-13.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-14.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-15.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-17.jpg" alt="img" />
          										</span>
          										<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          											+1
          										</a>
          									</div>
          								</div>
          								<div className="flex flex-col">
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-mail-forward text-gray-5"></i>
          										carol@example.com
          									</p>
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-phone text-gray-5"></i>
          										(196) 4862 196
          									</p>
          									<p className="text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-map-pin text-gray-5"></i>
          										China
          									</p>
          								</div>
          								<div className="pt-3 mt-3 flex items-center justify-between border-t">
          									<div className="flex items-center icons-social">
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-mail"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-phone-call"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-message-2"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-brand-skype"></i></a>
          										<a href="#" className="avatar avatar-rounded avatar-sm"><i className="ti ti-brand-facebook"></i></a>
          									</div>
          									<span className="inline-flex items-center"><i className="me-1 text-yellow-600 ti ti-star-filled"></i>3.0</span>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/company-details" className="border rounded-full avatar avatar-xl avatar-rounded online">
          											<img src="/assets/img/company/company-17.svg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="me-1 ti ti-edit"></i>Edit</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/company-details">BlueSky Ventures</a></h6>
          									<div className="avatar-list-stacked avatar-group-sm">
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-18.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-20.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-21.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-22.jpg" alt="img" />
          										</span>
          										<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          											+1
          										</a>
          									</div>
          								</div>
          								<div className="flex flex-col">
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-mail-forward text-gray-5"></i>
          										dawn@example.com
          									</p>
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-phone text-gray-5"></i>
          										(163) 6498 256
          									</p>
          									<p className="text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-map-pin text-gray-5"></i>
          										Japan
          									</p>
          								</div>
          								<div className="pt-3 mt-3 flex items-center justify-between border-t">
          									<div className="flex items-center icons-social">
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-mail"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-phone-call"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-message-2"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-brand-skype"></i></a>
          										<a href="#" className="avatar avatar-rounded avatar-sm"><i className="ti ti-brand-facebook"></i></a>
          									</div>
          									<span className="inline-flex items-center"><i className="me-1 text-yellow-600 ti ti-star-filled"></i>5.0</span>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/company-details" className="border rounded-full avatar avatar-xl avatar-rounded online">
          											<img src="/assets/img/company/company-18.svg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="me-1 ti ti-edit"></i>Edit</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/company-details">TerraFusion Energy</a></h6>
          									<div className="avatar-list-stacked avatar-group-sm">
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-23.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-24.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-25.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-26.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-27.jpg" alt="img" />
          										</span>
          										<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          											+1
          										</a>
          									</div>
          								</div>
          								<div className="flex flex-col">
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-mail-forward text-gray-5"></i>
          										rachel@example.com
          									</p>
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-phone text-gray-5"></i>
          										(154) 6481 075
          									</p>
          									<p className="text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-map-pin text-gray-5"></i>
          										Indonesia
          									</p>
          								</div>
          								<div className="pt-3 mt-3 flex items-center justify-between border-t">
          									<div className="flex items-center icons-social">
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-mail"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-phone-call"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-message-2"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-brand-skype"></i></a>
          										<a href="#" className="avatar avatar-rounded avatar-sm"><i className="ti ti-brand-facebook"></i></a>
          									</div>
          									<span className="inline-flex items-center"><i className="me-1 text-yellow-600 ti ti-star-filled"></i>3.5</span>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/company-details" className="border rounded-full avatar avatar-xl avatar-rounded online">
          											<img src="/assets/img/company/company-19.svg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="me-1 ti ti-edit"></i>Edit</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/company-details">UrbanPulse Design</a></h6>
          									<div className="avatar-list-stacked avatar-group-sm">
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-28.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-30.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-01.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          										</span>
          										<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          											+1
          										</a>
          									</div>
          								</div>
          								<div className="flex flex-col">
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-mail-forward text-gray-5"></i>
          										jonella@example.com
          									</p>
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-phone text-gray-5"></i>
          										(184) 6348 195
          									</p>
          									<p className="text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-map-pin text-gray-5"></i>
          										Cuba
          									</p>
          								</div>
          								<div className="pt-3 mt-3 flex items-center justify-between border-t">
          									<div className="flex items-center icons-social">
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-mail"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-phone-call"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-message-2"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-brand-skype"></i></a>
          										<a href="#" className="avatar avatar-rounded avatar-sm"><i className="ti ti-brand-facebook"></i></a>
          									</div>
          									<span className="inline-flex items-center"><i className="me-1 text-yellow-600 ti ti-star-filled"></i>4.5</span>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/company-details" className="border rounded-full avatar avatar-xl avatar-rounded online">
          											<img src="/assets/img/company/company-20.svg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="me-1 ti ti-edit"></i>Edit</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/company-details">Nimbus Networks</a></h6>
          									<div className="avatar-list-stacked avatar-group-sm">
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-10.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-11.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-12.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-13.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-14.jpg" alt="img" />
          										</span>
          										<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          											+1
          										</a>
          									</div>
          								</div>
          								<div className="flex flex-col">
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-mail-forward text-gray-5"></i>
          										jonathan@example.com
          									</p>
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-phone text-gray-5"></i>
          										(175) 2496 125
          									</p>
          									<p className="text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-map-pin text-gray-5"></i>
          										Israel
          									</p>
          								</div>
          								<div className="pt-3 mt-3 flex items-center justify-between border-t">
          									<div className="flex items-center icons-social">
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-mail"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-phone-call"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-message-2"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-brand-skype"></i></a>
          										<a href="#" className="avatar avatar-rounded avatar-sm"><i className="ti ti-brand-facebook"></i></a>
          									</div>
          									<span className="inline-flex items-center"><i className="me-1 text-yellow-600 ti ti-star-filled"></i>4.4</span>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/company-details" className="border rounded-full avatar avatar-xl avatar-rounded online">
          											<img src="/assets/img/company/company-21.svg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="me-1 ti ti-edit"></i>Edit</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/company-details">Epicurean Delights</a></h6>
          									<div className="avatar-list-stacked avatar-group-sm">
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-15.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-17.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-18.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          										</span>
          										<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          											+1
          										</a>
          									</div>
          								</div>
          								<div className="flex flex-col">
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-mail-forward text-gray-5"></i>
          										patricia@example.com	
          									</p>
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-phone text-gray-5"></i>
          										(132) 3145 977
          									</p>
          									<p className="text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-map-pin text-gray-5"></i>
          										Colombia
          									</p>
          								</div>
          								<div className="pt-3 mt-3 flex items-center justify-between border-t">
          									<div className="flex items-center icons-social">
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-mail"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-phone-call"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-message-2"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-brand-skype"></i></a>
          										<a href="#" className="avatar avatar-rounded avatar-sm"><i className="ti ti-brand-facebook"></i></a>
          									</div>
          									<span className="inline-flex items-center"><i className="me-1 text-yellow-600 ti ti-star-filled"></i>2.7</span>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/company-details" className="border rounded-full avatar avatar-xl avatar-rounded online">
          											<img src="/assets/img/company/company-22.svg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="me-1 ti ti-edit"></i>Edit</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/company-details">Hermann Groups</a></h6>
          									<div className="avatar-list-stacked avatar-group-sm">
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-20.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-21.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-22.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-23.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-24.jpg" alt="img" />
          										</span>
          										<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          											+1
          										</a>
          									</div>
          								</div>
          								<div className="flex flex-col">
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-mail-forward text-gray-5"></i>
          										patricia@example.com	
          									</p>
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-phone text-gray-5"></i>
          										(132) 3145 977
          									</p>
          									<p className="text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-map-pin text-gray-5"></i>
          										Colombia
          									</p>
          								</div>
          								<div className="pt-3 mt-3 flex items-center justify-between border-t">
          									<div className="flex items-center icons-social">
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-mail"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-phone-call"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-message-2"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-brand-skype"></i></a>
          										<a href="#" className="avatar avatar-rounded avatar-sm"><i className="ti ti-brand-facebook"></i></a>
          									</div>
          									<span className="inline-flex items-center"><i className="me-1 text-yellow-600 ti ti-star-filled"></i>4.6</span>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 col-lg-4 col-md-6">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-2 flex justify-between items-start">
          									<div className="form-check form-check-md">
          										<input className="form-check-input" type="checkbox" />
          									</div>
          									<div>
          										<a href="/company-details" className="border rounded-full avatar avatar-xl avatar-rounded online">
          											<img src="/assets/img/company/company-23.svg" className="img-fluid h-auto w-auto" alt="img" />
          										</a>
          									</div>
          									<div className="dropdown">
          										<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<i className="ti ti-dots-vertical"></i>
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#edit_company"><i className="me-1 ti ti-edit"></i>Edit</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="me-1 ti ti-trash"></i>Delete</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="text-center mb-3">
          									<h6 className="mb-1"><a href="/company-details">Beacon Softwares</a></h6>
          									<div className="avatar-list-stacked avatar-group-sm">
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-25.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-26.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-27.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-28.jpg" alt="img" />
          										</span>
          										<span className="avatar avatar-rounded">
          											<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          										</span>
          										<a className="bg-primary text-xs avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          											+1
          										</a>
          									</div>
          								</div>
          								<div className="flex flex-col">
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-mail-forward text-gray-5"></i>
          										gloria@example.com	
          									</p>
          									<p className="mb-2 text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-phone text-gray-5"></i>
          										(134) 7589 6348
          									</p>
          									<p className="text-gray-900 inline-flex items-center">
          										<i className="me-2 ti ti-map-pin text-gray-5"></i>
          										Brazil
          									</p>
          								</div>
          								<div className="pt-3 mt-3 flex items-center justify-between border-t">
          									<div className="flex items-center icons-social">
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-mail"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-phone-call"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-message-2"></i></a>
          										<a href="#" className="me-1 avatar avatar-rounded avatar-sm"><i className="ti ti-brand-skype"></i></a>
          										<a href="#" className="avatar avatar-rounded avatar-sm"><i className="ti ti-brand-facebook"></i></a>
          									</div>
          									<span className="inline-flex items-center"><i className="me-1 text-yellow-600 ti ti-star-filled"></i>4.2</span>
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          				<div className="text-center mb-4">
          					<a href="#" className="border btn btn-white"><i className="me-2 text-primary ti ti-loader-3"></i>Load More</a>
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
