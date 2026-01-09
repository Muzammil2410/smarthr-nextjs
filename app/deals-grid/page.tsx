import { MainWrapper } from "@/components/layout/main-wrapper";

export default function DealsGridPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Deals</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									CRM
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Deals Grid</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="me-2 mb-2">
          							<div className="border bg-white rounded p-1 me-2 flex items-center icon-list">
          								<a href="/deals" className="me-1 btn btn-icon btn-sm"><i className="ti ti-list-tree"></i></a>
          								<a href="/deals-grid" className="text-white bg-primary btn btn-icon btn-sm active"><i className="ti ti-layout-grid"></i></a>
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
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_deals" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Deal</a>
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
          							<h5>Deals Grid</h5>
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
          	
          				<div className="mb-4 flex items-start overflow-x-auto">
          					<div className="bg-white kanban-list-items">
          						<div className="mb-0 card">
          							<div className="card-body">
          								<div className="flex justify-between items-center">
          									<div>
          										<h4 className="mb-1 font-medium flex items-center"><i className="me-2 ti ti-circle-filled fs-8 text-purple"></i>
          											New
          										</h4>
          										<span className="font-normal text-default">03 Deals - $16,90,000</span>
          									</div>
          									<div className="flex items-center">
          										<div className="inline-flex action-icon">
          											<a href="javascript:void(0);"><i
          												className="ti ti-circle-plus"></i></a>
          											<a href="#" className="" data-bs-toggle="modal" data-bs-target="#edit_deals"><i className="ti ti-edit"></i></a>
          											<a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          						<div className="pt-4 kanban-drag-wrap">
          							<div>
          								<div className="card kanban-card">
          									<div className="card-body">
          										<div className="block">
          											<div className="border mb-3 border-purple border-2"></div>
          											<div className="mb-3 flex items-center">
          												<a href="/deals-details"
          													className="flex-shrink-0 me-2 avatar avatar-lg bg-gray"><span
          														className="text-gray-900 avatar-title">WR</span></a>
          												<h6 className="font-medium"><a href="/deals-details">Website Redesign</a></h6>
          											</div>
          										</div>
          										<div className="mb-3 flex flex-col">
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-currency-dollar"></i>
          												$4,50,000
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-mail"></i>
          												darleeo@gmail.com
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-phone"></i>
          												(163) 2459 315
          											</p>
          											<p className="inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-map-pin-2"></i>
          												Newyork, United States
          											</p>
          										</div>
          										<div className="flex justify-between items-center">
          											<div className="flex items-center">
          												<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded"><img src="/assets/img/profiles/avatar-20.jpg" alt="image" /></a>
          												<a href="javascript:void(0);" className="text-gray-900">Sharon Roy</a>
          											</div>
          											<span className="badge badge-sm badge-info-transparent"><i
          													className="me-1 ti ti-progress"></i>85%</span>
          										</div>
          										<div
          											className="pt-3 mt-3 flex items-center justify-between border-t">
          											<span className="text-gray-900"><i className="ti ti-calendar-due text-gray-5"></i> 10 Jan 2024</span>
          											<div className="flex items-center">
          												<a href="#"	className="me-2 flex items-center justify-center"><i className="ti ti-phone-check"></i></a>
          												<a href="#"	className="me-2 flex items-center justify-center"><i className="ti ti-message-circle-2"></i></a>
          												<a href="#"	className="flex items-center justify-center"><i	className="ti ti-color-swatch"></i></a>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div>
          								<div className="card kanban-card">
          									<div className="card-body">
          										<div className="block">
          											<div className="border mb-3 border-purple border-2"></div>
          											<div className="mb-3 flex items-center">
          												<a href="/deals-details"
          													className="flex-shrink-0 me-2 avatar avatar-lg bg-gray"><span
          														className="text-gray-900 avatar-title">CB</span></a>
          												<h6 className="font-medium"><a href="/deals-details">Cloud Backup</a></h6>
          											</div>
          										</div>
          										<div className="mb-3 flex flex-col">
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-currency-dollar"></i>
          												$5,00,000
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-mail"></i>
          												sheron@example.com
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-phone"></i>
          												(146) 1249 296
          											</p>
          											<p className="inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-map-pin-2"></i>
          												Exeter, United States
          											</p>
          										</div>
          										<div className="flex justify-between items-center">
          											<div className="flex items-center">
          												<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded"><img src="/assets/img/profiles/avatar-20.jpg" alt="image" /></a>
          												<a href="javascript:void(0);" className="text-gray-900">Darlee Robertson</a>
          											</div>
          											<span className="badge badge-sm badge-info-transparent"><i
          													className="me-1 ti ti-progress"></i>15%</span>
          										</div>
          										<div
          											className="pt-3 mt-3 flex items-center justify-between border-t">
          											<span className="text-gray-900"><i className="ti ti-calendar-due text-gray-5"></i> 12 Jan 2024</span>
          											<div className="flex items-center">
          												<a href="#"	className="me-2 flex items-center justify-center"><i className="ti ti-phone-check"></i></a>
          												<a href="#"	className="me-2 flex items-center justify-center"><i className="ti ti-message-circle-2"></i></a>
          												<a href="#"	className="flex items-center justify-center"><i	className="ti ti-color-swatch"></i></a>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div>
          								<div className="mb-0 card kanban-card">
          									<div className="card-body">
          										<div className="block">
          											<div className="border mb-3 border-purple border-2"></div>
          											<div className="mb-3 flex items-center">
          												<a href="/deals-details"
          													className="flex-shrink-0 me-2 avatar avatar-lg bg-gray"><span
          														className="text-gray-900 avatar-title">EM</span></a>
          												<h6 className="font-medium"><a href="/deals-details">Email Marketing</a></h6>
          											</div>
          										</div>
          										<div className="mb-3 flex flex-col">
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-currency-dollar"></i>
          												$7,40,000
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-mail"></i>
          												vaughan@gmail.com
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-phone"></i>
          												(135) 3489 516
          											</p>
          											<p className="inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-map-pin-2"></i>
          												Phoenix, United States
          											</p>
          										</div>
          										<div className="flex justify-between items-center">
          											<div className="flex items-center">
          												<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded"><img src="/assets/img/profiles/avatar-21.jpg" alt="image" /></a>
          												<a href="javascript:void(0);" className="text-gray-900">Vaughan Lewis</a>
          											</div>
          											<span className="badge badge-sm badge-info-transparent"><i
          													className="me-1 ti ti-progress"></i>95%</span>
          										</div>
          										<div
          											className="pt-3 mt-3 flex items-center justify-between border-t">
          											<span className="text-gray-900"><i className="ti ti-calendar-due text-gray-5"></i> 10 Jan 2024</span>
          											<div className="flex items-center">
          												<a href="#"	className="me-2 flex items-center justify-center"><i className="ti ti-phone-check"></i></a>
          												<a href="#"	className="me-2 flex items-center justify-center"><i className="ti ti-message-circle-2"></i></a>
          												<a href="#"	className="flex items-center justify-center"><i	className="ti ti-color-swatch"></i></a>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="bg-white kanban-list-items">
          						<div className="mb-0 card">
          							<div className="card-body">
          								<div className="flex justify-between items-center">
          									<div>
          										<h4 className="mb-1 font-medium flex items-center"><i className="me-2 ti ti-circle-filled fs-8 text-skyblue"></i>Prospect</h4>
          										<span className="font-normal text-default">30 Leads - $19,94,938</span>
          									</div>
          									<div className="flex items-center">
          										<div className="inline-flex action-icon">
          											<a href="javascript:void(0);"><i className="ti ti-circle-plus"></i></a>
          											<a href="#" className="" data-bs-toggle="modal" data-bs-target="#edit_deals"><i className="ti ti-edit"></i></a>
          											<a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          						<div className="pt-4 kanban-drag-wrap">
          							<div>
          								<div className="card kanban-card">
          									<div className="card-body">
          										<div className="block">
          											<div className="border mb-3 border-skyblue border-2"></div>
          											<div className="mb-3 flex items-center">
          												<a href="/deals-details"
          													className="flex-shrink-0 me-2 avatar avatar-lg bg-gray"><span
          														className="text-gray-900 avatar-title">AP</span></a>
          												<h6 className="font-medium"><a href="/deals-details">App Development</a></h6>
          											</div>
          										</div>
          										<div className="mb-3 flex flex-col">
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-currency-dollar"></i>
          												$3,15,000
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-mail"></i>
          												jessica@gmail.com
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-phone"></i>
          												(158) 3459 596
          											</p>
          											<p className="inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-map-pin-2"></i>
          												Chester, United Kingdom
          											</p>
          										</div>
          										<div className="flex justify-between items-center">
          											<div className="flex items-center">
          												<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded"><img src="/assets/img/profiles/avatar-01.jpg" alt="image" /></a>
          												<a href="javascript:void(0);" className="text-gray-900">Jessica Louise</a>
          											</div>
          											<span className="badge badge-sm badge-info-transparent"><i
          													className="me-1 ti ti-progress"></i>95%</span>
          										</div>
          										<div
          											className="pt-3 mt-3 flex items-center justify-between border-t">
          											<span className="text-gray-900"><i className="ti ti-calendar-due text-gray-5"></i> 10 Jan 2024</span>
          											<div className="flex items-center">
          												<a href="#"	className="me-2 flex items-center justify-center"><i className="ti ti-phone-check"></i></a>
          												<a href="#"	className="me-2 flex items-center justify-center"><i className="ti ti-message-circle-2"></i></a>
          												<a href="#"	className="flex items-center justify-center"><i	className="ti ti-color-swatch"></i></a>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div>
          								<div className="card kanban-card">
          									<div className="card-body">
          										<div className="block">
          											<div className="border mb-3 border-skyblue border-2"></div>
          											<div className="mb-3 flex items-center">
          												<a href="/deals-details"
          													className="flex-shrink-0 me-2 avatar avatar-lg bg-gray"><span
          														className="text-gray-900 avatar-title">SL</span></a>
          												<h6 className="font-medium"><a href="/deals-details">SaaS Licensing</a></h6>
          											</div>
          										</div>
          										<div className="mb-3 flex flex-col">
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-currency-dollar"></i>
          												$6,20,000
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-mail"></i>
          												rachel@gmail.com
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-phone"></i>
          												(154) 6481 075
          											</p>
          											<p className="inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-map-pin-2"></i>
          												Bristol, United Kingdom
          											</p>
          										</div>
          										<div className="flex justify-between items-center">
          											<div className="flex items-center">
          												<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded"><img src="/assets/img/profiles/avatar-23.jpg" alt="image" /></a>
          												<a href="javascript:void(0);" className="text-gray-900">Rachel Hampton</a>
          											</div>
          											<span className="badge badge-sm badge-info-transparent">
          												<i className="me-1 ti ti-progress"></i>15%
          											</span>
          										</div>
          										<div
          											className="pt-3 mt-3 flex items-center justify-between border-t">
          											<span className="text-gray-900"><i className="ti ti-calendar-due text-gray-5"></i> 12 Jan 2024</span>
          											<div className="flex items-center">
          												<a href="#"	className="me-2 flex items-center justify-center"><i className="ti ti-phone-check"></i></a>
          												<a href="#"	className="me-2 flex items-center justify-center"><i className="ti ti-message-circle-2"></i></a>
          												<a href="#"	className="flex items-center justify-center"><i	className="ti ti-color-swatch"></i></a>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div>
          								<div className="mb-0 card kanban-card">
          									<div className="card-body">
          										<div className="block">
          											<div className="border mb-3 border-skyblue border-2"></div>
          											<div className="mb-3 flex items-center">
          												<a href="/deals-details"
          													className="flex-shrink-0 me-2 avatar avatar-lg bg-gray"><span
          														className="text-gray-900 avatar-title">MA</span></a>
          												<h6 className="font-medium"><a href="/deals-details">Mobile App Design</a></h6>
          											</div>
          										</div>
          										<div className="mb-3 flex flex-col">
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-currency-dollar"></i>
          												$5,50,000
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-mail"></i>
          												dawn@gmail.com
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-phone"></i>
          												(163) 6498 256
          											</p>
          											<p className="inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-map-pin-2"></i>
          												Charlotte, United States
          											</p>
          										</div>
          										<div className="flex justify-between items-center">
          											<div className="flex items-center">
          												<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded"><img src="/assets/img/profiles/avatar-22.jpg" alt="image" /></a>
          												<a href="javascript:void(0);" className="text-gray-900">Dawn Mercha</a>
          											</div>
          											<span className="badge badge-sm badge-info-transparent"><i
          													className="me-1 ti ti-progress"></i>65%</span>
          										</div>
          										<div
          											className="pt-3 mt-3 flex items-center justify-between border-t">
          											<span className="text-gray-900"><i className="ti ti-calendar-due text-gray-5"></i> 10 Jan 2024</span>
          											<div className="flex items-center">
          												<a href="#"	className="me-2 flex items-center justify-center"><i className="ti ti-phone-check"></i></a>
          												<a href="#"	className="me-2 flex items-center justify-center"><i className="ti ti-message-circle-2"></i></a>
          												<a href="#"	className="flex items-center justify-center"><i	className="ti ti-color-swatch"></i></a>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="bg-white kanban-list-items">
          						<div className="mb-0 card">
          							<div className="card-body">
          								<div className="flex justify-between items-center">
          									<div>
          										<h4 className="mb-1 font-medium flex items-center"><i className="me-2 text-yellow-600 ti ti-circle-filled fs-8"></i>Proposal</h4>
          										<span className="font-normal text-default">30 Leads - $19,94,938</span>
          									</div>
          									<div className="flex items-center">
          										<div className="inline-flex action-icon">
          											<a href="javascript:void(0);"><i
          												className="ti ti-circle-plus"></i></a>
          											<a href="#" className="" data-bs-toggle="modal" data-bs-target="#edit_deals"><i className="ti ti-edit"></i></a>
          											<a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          						<div className="pt-4 kanban-drag-wrap">
          							<div>
          								<div className="card kanban-card">
          									<div className="card-body">
          										<div className="block">
          											<div className="border mb-3 border-warning border-2"></div>
          											<div className="mb-3 flex items-center">
          												<a href="/deals-details"
          													className="flex-shrink-0 me-2 avatar avatar-lg bg-gray"><span
          														className="text-gray-900 avatar-title">SS</span></a>
          												<h6 className="font-medium"><a href="/deals-details">SEO Services</a></h6>
          											</div>
          										</div>
          										<div className="mb-3 flex flex-col">
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-currency-dollar"></i>
          												$8,40,000
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-mail"></i>
          												jonelle@gmail.com
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-phone"></i>
          												(184) 6348 195
          											</p>
          											<p className="inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-map-pin-2"></i>
          												Coventry, United Kingdom
          											</p>
          										</div>
          										<div className="flex justify-between items-center">
          											<div className="flex items-center">
          												<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded"><img src="/assets/img/profiles/avatar-24.jpg" alt="image" /></a>
          												<a href="javascript:void(0);" className="text-gray-900">Jonelle Curtiss</a>
          											</div>
          											<span className="badge badge-sm badge-info-transparent"><i
          													className="me-1 ti ti-progress"></i>60%</span>
          										</div>
          										<div
          											className="pt-3 mt-3 flex items-center justify-between border-t">
          											<span className="text-gray-900"><i className="ti ti-calendar-due text-gray-5"></i> 10 Jan 2024</span>
          											<div className="flex items-center">
          												<a href="#"	className="me-2 flex items-center justify-center"><i className="ti ti-phone-check"></i></a>
          												<a href="#"	className="me-2 flex items-center justify-center"><i className="ti ti-message-circle-2"></i></a>
          												<a href="#"	className="flex items-center justify-center"><i	className="ti ti-color-swatch"></i></a>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div>
          								<div className="card kanban-card">
          									<div className="card-body">
          										<div className="block">
          											<div className="border mb-3 border-warning border-2"></div>
          											<div className="mb-3 flex items-center">
          												<a href="/deals-details"
          													className="flex-shrink-0 me-2 avatar avatar-lg bg-gray"><span
          														className="text-gray-900 avatar-title">UI</span></a>
          												<h6 className="font-medium"><a href="/deals-details">UX/UI Design</a></h6>
          											</div>
          										</div>
          										<div className="mb-3 flex flex-col">
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-currency-dollar"></i>
          												$4,50,000
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-mail"></i>
          												carol@gmail.com
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-phone"></i>
          												(196) 4862 196
          											</p>
          											<p className="inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-map-pin-2"></i>
          												Manchester, United Kingdom
          											</p>
          										</div>
          										<div className="flex justify-between items-center">
          											<div className="flex items-center">
          												<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded"><img src="/assets/img/profiles/avatar-16.jpg" alt="image" /></a>
          												<a href="javascript:void(0);" className="text-gray-900">Carol Thomas</a>
          											</div>
          											<span className="badge badge-sm badge-info-transparent"><i
          													className="me-1 ti ti-progress"></i>15%</span>
          										</div>
          										<div
          											className="pt-3 mt-3 flex items-center justify-between border-t">
          											<span className="text-gray-900"><i className="ti ti-calendar-due text-gray-5"></i> 12 Jan 2024</span>
          											<div className="flex items-center">
          												<a href="#"	className="me-2 flex items-center justify-center"><i className="ti ti-phone-check"></i></a>
          												<a href="#"	className="me-2 flex items-center justify-center"><i className="ti ti-message-circle-2"></i></a>
          												<a href="#"	className="flex items-center justify-center"><i	className="ti ti-color-swatch"></i></a>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="bg-white me-0 kanban-list-items">
          						<div className="mb-0 card">
          							<div className="card-body">
          								<div className="flex justify-between items-center">
          									<div>
          										<h4 className="mb-1 font-medium flex items-center"><i className="me-2 text-green-600 ti ti-circle-filled fs-8"></i>Won</h4>
          										<span className="font-normal text-default">30 Leads - $19,94,938</span>
          									</div>
          									<div className="flex items-center">
          										<div className="inline-flex action-icon">
          											<a href="javascript:void(0);"><i
          												className="ti ti-circle-plus"></i></a>
          											<a href="#" className="" data-bs-toggle="modal" data-bs-target="#edit_deals"><i className="ti ti-edit"></i></a>
          											<a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          						<div className="pt-4 kanban-drag-wrap">
          							<div>
          								<div className="card kanban-card">
          									<div className="card-body">
          										<div className="block">
          											<div className="border mb-3 border-success border-2"></div>
          											<div className="mb-3 flex items-center">
          												<a href="/deals-details"
          													className="flex-shrink-0 me-2 avatar avatar-lg bg-gray"><span
          														className="text-gray-900 avatar-title">CM</span></a>
          												<h6 className="font-medium"><a href="/deals-details">Cloud Migration</a></h6>
          											</div>
          										</div>
          										<div className="mb-3 flex flex-col">
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-currency-dollar"></i>
          												$2,45,000
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-mail"></i>
          												jonathan@gmail.com
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-phone"></i>
          												(163) 2459 315
          											</p>
          											<p className="inline-flex items-center text-default">
          												<i className="me-2 text-gray-900 ti ti-map-pin-2"></i>
          												London, United Kingdom
          											</p>
          										</div>
          										<div className="flex justify-between items-center">
          											<div className="flex items-center">
          												<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded"><img src="/assets/img/profiles/avatar-10.jpg" alt="image" /></a>
          												<a href="javascript:void(0);" className="text-gray-900">Jonathan Smith</a>
          											</div>
          											<span className="badge badge-sm badge-info-transparent"><i
          													className="me-1 ti ti-progress"></i>85%</span>
          										</div>
          										<div
          											className="pt-3 mt-3 flex items-center justify-between border-t">
          											<span className="text-gray-900"><i className="ti ti-calendar-due text-gray-5"></i> 10 Jan 2024</span>
          											<div className="flex items-center">
          												<a href="#"	className="me-2 flex items-center justify-center"><i className="ti ti-phone-check"></i></a>
          												<a href="#"	className="me-2 flex items-center justify-center"><i className="ti ti-message-circle-2"></i></a>
          												<a href="#"	className="flex items-center justify-center"><i	className="ti ti-color-swatch"></i></a>
          											</div>
          										</div>
          									</div>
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
