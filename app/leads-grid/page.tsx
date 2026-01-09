import { MainWrapper } from "@/components/layout/main-wrapper";

export default function LeadsGridPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Leads</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									CRM
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Leads Grid</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="me-2 mb-2">
          							<div className="border bg-white rounded p-1 me-2 flex items-center icon-list">
          								<a href="/leads" className="me-1 btn btn-icon btn-sm"><i className="ti ti-list-tree"></i></a>
          								<a href="/leads-grid" className="text-white bg-primary btn btn-icon btn-sm active"><i className="ti ti-layout-grid"></i></a>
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
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_leads" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add Lead</a>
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
          							<h5>Leads Grid</h5>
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
          										<h4 className="mb-1 font-semibold flex items-center"><i
          												className="me-2 text-yellow-600 ti ti-circle-filled fs-8"></i>Contacted
          										</h4>
          										<span className="font-medium text-default">02 Leads - $7,50,000</span>
          									</div>
          									<div className="flex items-center">
          										<div className="inline-flex action-icon">
          											<a href="javascript:void(0);"><i
          												className="ti ti-circle-plus"></i></a>
          											<a href="#" className="" data-bs-toggle="modal" data-bs-target="#edit_leads"><i className="ti ti-edit"></i></a>
          											<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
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
          												<a href="/leads-details"
          													className="flex-shrink-0 me-2 avatar avatar-lg bg-gray"><span
          														className="text-gray-900 avatar-title">SM</span></a>
          												<h6 className="font-medium"><a href="/leads-details">Linda White</a>
          												</h6>
          											</div>
          										</div>
          										<div className="mb-3 flex flex-col">
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-report-money"></i>
          												$03,50,000
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-mail"></i>
          												linda@gmail.com
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-phone"></i>
          												(193) 7839 748
          											</p>
          											<p className="inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-map-pin-pin"></i>
          												Austin, United States
          											</p>
          										</div>
          										<div
          											className="pt-3 mt-3 flex items-center justify-between border-t">
          											<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-sm avatar-rounded"><img src="/assets/img/company/company-04.svg" alt="image" /></a>
          											<div className="flex items-center icons-social">
          												<a href="#"
          													className="me-2 flex items-center justify-center"><i
          														className="ti ti-phone-call"></i></a>
          												<a href="#"
          													className="me-2 flex items-center justify-center"><i
          														className="ti ti-brand-hipchat"></i></a>
          												<a href="#"
          													className="flex items-center justify-center"><i
          														className="ti ti-color-swatch"></i></a>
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
          												<a href="/leads-details"
          													className="flex-shrink-0 me-2 avatar avatar-lg bg-gray"><span
          														className="text-gray-900 avatar-title">CJ</span></a>
          												<h6 className="font-medium"><a href="/leads-details">Chris Johnson</a>
          												</h6>
          											</div>
          										</div>
          										<div className="mb-3 flex flex-col">
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-report-money"></i>
          												$3,50,000
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-mail"></i>
          												chris@gmail.com
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-phone"></i>
          												(162) 8920 713
          											</p>
          											<p className="inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-map-pin-pin"></i>
          												Atlanta, United States
          											</p>
          										</div>
          										<div
          											className="pt-3 mt-3 flex items-center justify-between border-t">
          											<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-sm avatar-rounded"><img src="/assets/img/company/company-07.svg" alt="image" /></a>
          											<div className="flex items-center icons-social">
          												<a href="#"
          													className="me-2 flex items-center justify-center"><i
          														className="ti ti-phone-call"></i></a>
          												<a href="#"
          													className="me-2 flex items-center justify-center"><i
          														className="ti ti-brand-hipchat"></i></a>
          												<a href="#"
          													className="flex items-center justify-center"><i
          														className="ti ti-color-swatch"></i></a>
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
          										<h4 className="mb-1 font-semibold flex items-center"><i
          												className="me-2 ti ti-circle-filled fs-8 text-purple"></i>Not
          											Contacted</h4>
          										<span className="font-medium text-default">02 Leads - $7,60,000</span>
          									</div>
          									<div className="flex items-center">
          										<div className="inline-flex action-icon">
          											<a href="javascript:void(0);"><i
          												className="ti ti-circle-plus"></i></a>
          											<a href="#" className="" data-bs-toggle="modal" data-bs-target="#edit_leads"><i className="ti ti-edit"></i></a>
          											<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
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
          												<a href="/leads-details"
          													className="flex-shrink-0 me-2 avatar avatar-lg bg-gray"><span
          														className="text-gray-900 avatar-title">EJ</span></a>
          												<h6 className="font-medium"><a href="/leads-details">Emily Johnson</a>
          												</h6>
          											</div>
          										</div>
          										<div className="mb-3 flex flex-col">
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-report-money"></i>
          												$3,50,000
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-mail"></i>
          												emily@gmail.com
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-phone"></i>
          												(179) 7382 829
          											</p>
          											<p className="inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-map-pin-pin"></i>
          												Newyork, United States
          											</p>
          										</div>
          										<div
          											className="pt-3 mt-3 flex items-center justify-between border-t">
          											<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-sm avatar-rounded"><img src="/assets/img/company/company-06.svg" alt="image" /></a>
          											<div className="flex items-center icons-social">
          												<a href="#"
          													className="me-2 flex items-center justify-center"><i
          														className="ti ti-phone-call"></i></a>
          												<a href="#"
          													className="me-2 flex items-center justify-center"><i
          														className="ti ti-brand-hipchat"></i></a>
          												<a href="#"
          													className="flex items-center justify-center"><i
          														className="ti ti-color-swatch"></i></a>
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
          												<a href="/leads-details"
          													className="flex-shrink-0 me-2 avatar avatar-lg bg-gray"><span
          														className="text-gray-900 avatar-title">MG</span></a>
          												<h6 className="font-medium"><a href="/leads-details">Maria Garcia</a>
          												</h6>
          											</div>
          										</div>
          										<div className="mb-3 flex flex-col">
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-report-money"></i>
          												$4,10,000
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-mail"></i>
          												maria@gmail.com
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-phone"></i>
          												(120) 3728 039
          											</p>
          											<p className="inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-map-pin-pin"></i>
          												Denver, United States
          											</p>
          										</div>
          										<div
          											className="pt-3 mt-3 flex items-center justify-between border-t">
          											<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-sm avatar-rounded"><img src="/assets/img/company/company-05.svg" alt="image" /></a>
          											<div className="flex items-center icons-social">
          												<a href="#"
          													className="me-2 flex items-center justify-center"><i
          														className="ti ti-phone-call"></i></a>
          												<a href="#"
          													className="me-2 flex items-center justify-center"><i
          														className="ti ti-brand-hipchat"></i></a>
          												<a href="#"
          													className="flex items-center justify-center"><i
          														className="ti ti-color-swatch"></i></a>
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
          										<h4 className="mb-1 font-semibold flex items-center"><i
          												className="me-2 text-green-600 ti ti-circle-filled fs-8"></i>Closed
          										</h4>
          										<span className="font-medium text-default">45 Leads - $15,44,540</span>
          									</div>
          									<div className="flex items-center">
          										<div className="inline-flex action-icon">
          											<a href="javascript:void(0);"><i
          												className="ti ti-circle-plus"></i></a>
          											<a href="#" className="" data-bs-toggle="modal" data-bs-target="#edit_leads"><i className="ti ti-edit"></i></a>
          											<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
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
          												<a href="/leads-details"
          													className="flex-shrink-0 me-2 avatar avatar-lg bg-gray"><span
          														className="text-gray-900 avatar-title">JS</span></a>
          												<h6 className="font-medium"><a href="/leads-details">John Smith</a>
          												</h6>
          											</div>
          										</div>
          										<div className="mb-3 flex flex-col">
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-report-money"></i>
          												$3,20,000
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-mail"></i>
          												john@gmail.com
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-phone"></i>
          												(123) 4567 890
          											</p>
          											<p className="inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-map-pin-pin"></i>
          												Chester, United Kingdom
          											</p>
          										</div>
          										<div
          											className="pt-3 mt-3 flex items-center justify-between border-t">
          											<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-sm avatar-rounded"><img src="/assets/img/company/company-01.svg" alt="image" /></a>
          											<div className="flex items-center icons-social">
          												<a href="#"
          													className="me-2 flex items-center justify-center"><i
          														className="ti ti-phone-call"></i></a>
          												<a href="#"
          													className="me-2 flex items-center justify-center"><i
          														className="ti ti-brand-hipchat"></i></a>
          												<a href="#"
          													className="flex items-center justify-center"><i
          														className="ti ti-color-swatch"></i></a>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div>
          								<div className="card kanban-card">
          									<div className="card-body">
          										<div className="block">
          											<div className="border mb-3 border-success border-2"></div>
          											<div className="mb-3 flex items-center">
          												<a href="/leads-details"
          													className="flex-shrink-0 me-2 avatar avatar-lg bg-gray"><span
          														className="text-gray-900 avatar-title">DL</span></a>
          												<h6 className="font-medium"><a href="/leads-details">David Lee</a>
          												</h6>
          											</div>
          										</div>
          										<div className="mb-3 flex flex-col">
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-report-money"></i>
          												$3,10,000
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-mail"></i>
          												david@gmail.com
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-phone"></i>
          												(183) 9302 890
          											</p>
          											<p className="inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-map-pin-pin"></i>
          												Charlotte, United States
          											</p>
          										</div>
          										<div
          											className="pt-3 mt-3 flex items-center justify-between border-t">
          											<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-sm avatar-rounded"><img src="/assets/img/company/company-08.svg" alt="image" /></a>
          											<div className="flex items-center icons-social">
          												<a href="#"
          													className="me-2 flex items-center justify-center"><i
          														className="ti ti-phone-call"></i></a>
          												<a href="#"
          													className="me-2 flex items-center justify-center"><i
          														className="ti ti-brand-hipchat"></i></a>
          												<a href="#"
          													className="flex items-center justify-center"><i
          														className="ti ti-color-swatch"></i></a>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div>
          								<div className="mb-0 card kanban-card">
          									<div className="card-body">
          										<div className="block">
          											<div className="border mb-3 border-success border-2"></div>
          											<div className="mb-3 flex items-center">
          												<a href="/leads-details"
          													className="flex-shrink-0 me-2 avatar avatar-lg bg-gray"><span
          														className="text-gray-900 avatar-title">RM</span></a>
          												<h6 className="font-medium"><a href="/leads-details">Robert Martinez</a>
          												</h6>
          											</div>
          										</div>
          										<div className="mb-3 flex flex-col">
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-report-money"></i>
          												$4,50,000
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-mail"></i>
          												robert@gmail.com
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-phone"></i>
          												(163) 2459 315
          											</p>
          											<p className="inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-map-pin-pin"></i>
          												Bristol, United Kingdom
          											</p>
          										</div>
          										<div
          											className="pt-3 mt-3 flex items-center justify-between border-t">
          											<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-sm avatar-rounded"><img src="/assets/img/company/company-09.svg" alt="image" /></a>
          											<div className="flex items-center icons-social">
          												<a href="#"
          													className="me-2 flex items-center justify-center"><i
          														className="ti ti-phone-call"></i></a>
          												<a href="#"
          													className="me-2 flex items-center justify-center"><i
          														className="ti ti-brand-hipchat"></i></a>
          												<a href="#"
          													className="flex items-center justify-center"><i
          														className="ti ti-color-swatch"></i></a>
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
          										<h4 className="mb-1 font-semibold flex items-center"><i
          												className="me-2 text-red-600 ti ti-circle-filled fs-8"></i>Lost</h4>
          										<span className="font-medium text-default">15 Leads - $14,89,543</span>
          									</div>
          									<div className="flex items-center">
          										<div className="inline-flex action-icon">
          											<a href="javascript:void(0);"><i
          												className="ti ti-circle-plus"></i></a>
          											<a href="#" className="" data-bs-toggle="modal" data-bs-target="#edit_leads"><i className="ti ti-edit"></i></a>
          											<a href="#" data-bs-toggle="modal" data-bs-target="#delete_modal"><i className="ti ti-trash"></i></a>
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
          											<div className="border mb-3 border-danger border-2"></div>
          											<div className="mb-3 flex items-center">
          												<a href="/leads-details"
          													className="flex-shrink-0 me-2 avatar avatar-lg bg-gray"><span
          														className="text-gray-900 avatar-title">MB</span></a>
          												<h6 className="font-medium"><a href="/leads-details">Michael Brown</a>
          												</h6>
          											</div>
          										</div>
          										<div className="mb-3 flex flex-col">
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-report-money"></i>
          												$4,10,000
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-mail"></i>
          												micael@gmail.com
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-phone"></i>
          												(184) 2719 738
          											</p>
          											<p className="inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-map-pin-pin"></i>
          												London, United Kingdom
          											</p>
          										</div>
          										<div
          											className="pt-3 mt-3 flex items-center justify-between border-t">
          											<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-sm avatar-rounded"><img src="/assets/img/company/company-03.svg" alt="image" /></a>
          											<div className="flex items-center icons-social">
          												<a href="#"
          													className="me-2 flex items-center justify-center"><i
          														className="ti ti-phone-call"></i></a>
          												<a href="#"
          													className="me-2 flex items-center justify-center"><i
          														className="ti ti-brand-hipchat"></i></a>
          												<a href="#"
          													className="flex items-center justify-center"><i
          														className="ti ti-color-swatch"></i></a>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div>
          								<div className="card kanban-card">
          									<div className="card-body">
          										<div className="block">
          											<div className="border mb-3 border-danger border-2"></div>
          											<div className="mb-3 flex items-center">
          												<a href="/leads-details"
          													className="flex-shrink-0 me-2 avatar avatar-lg bg-gray"><span
          														className="text-gray-900 avatar-title">KD</span></a>
          												<h6 className="font-medium"><a href="/leads-details">Karen Davis</a>
          												</h6>
          											</div>
          										</div>
          										<div className="mb-3 flex flex-col">
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-report-money"></i>
          												$4,00,000
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-mail"></i>
          												darleeo@gmail.com
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-phone"></i>
          												(163) 2459 315
          											</p>
          											<p className="inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-map-pin-pin"></i>
          												Detroit, United States
          											</p>
          										</div>
          										<div
          											className="pt-3 mt-3 flex items-center justify-between border-t">
          											<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-sm avatar-rounded"><img src="/assets/img/company/company-02.svg" alt="image" /></a>
          											<div className="flex items-center icons-social">
          												<a href="#"
          													className="me-2 flex items-center justify-center"><i
          														className="ti ti-phone-call"></i></a>
          												<a href="#"
          													className="me-2 flex items-center justify-center"><i
          														className="ti ti-brand-hipchat"></i></a>
          												<a href="#"
          													className="flex items-center justify-center"><i
          														className="ti ti-color-swatch"></i></a>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div>
          								<div className="mb-0 card kanban-card">
          									<div className="card-body">
          										<div className="block">
          											<div className="border mb-3 border-danger border-2"></div>
          											<div className="mb-3 flex items-center">
          												<a href="/leads-details"
          													className="flex-shrink-0 me-2 avatar avatar-lg bg-gray"><span
          														className="text-gray-900 avatar-title">JA</span></a>
          												<h6 className="font-medium"><a href="/leads-details">James Anderson</a>
          												</h6>
          											</div>
          										</div>
          										<div className="mb-3 flex flex-col">
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-report-money"></i>
          												$3,40,000
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-mail"></i>
          												james@gmail.com
          											</p>
          											<p className="mb-2 inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-phone"></i>
          												(168) 8392 823
          											</p>
          											<p className="inline-flex items-center text-default">
          												<i className="me-1 text-gray-900 ti ti-map-pin-pin"></i>
          												Manchester, United Kingdom
          											</p>
          										</div>
          										<div
          											className="pt-3 mt-3 flex items-center justify-between border-t">
          											<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-sm avatar-rounded"><img src="/assets/img/company/company-03.svg" alt="image" /></a>
          											<div className="flex items-center icons-social">
          												<a href="#"
          													className="me-2 flex items-center justify-center"><i
          														className="ti ti-phone-call"></i></a>
          												<a href="#"
          													className="me-2 flex items-center justify-center"><i
          														className="ti ti-brand-hipchat"></i></a>
          												<a href="#"
          													className="flex items-center justify-center"><i
          														className="ti ti-color-swatch"></i></a>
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
