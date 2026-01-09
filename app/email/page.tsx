import { MainWrapper } from "@/components/layout/main-wrapper";

export default function EmailPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          		<div className="page-wrapper">
          			<div className="p-0 content">
          				<div className="hidden md:flex">
          					<div className="border-r border-b email-sidebar">
          						<div className="h-full active slimscroll">
          							<div className="slimscroll-active-sidebar">					
          								<div className="p-3">
          									<div className="bg-white rounded p-2 mb-4 shadow-md">
          										<div className="flex items-center">
          											<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-md">
          												<img src="/assets/img/profiles/avatar-02.jpg" className="rounded-full" alt="Img" />
          											</a>
          											<div>
          												<h6 className="mb-1"><a href="javascript:void(0);">James Hong</a></h6>
          												<p>Jnh343@example.com</p>
          											</div>
          										</div>
          									</div>
          									<a href="javascript:void(0);" className="w-full btn btn-primary" id="compose_mail"><i className="me-2 ti ti-edit"></i>Compose</a>
          									<div className="mt-4">
          										<h5 className="mb-2">Emails</h5>
          										<div className="mb-4 pb-4 block border-b email-tags">
          											<a href="/email" className="p-2 rounded flex items-center justify-between active">
          												<span className="font-medium flex items-center"><i className="me-2 ti ti-inbox text-gray"></i>Inbox</span>
          												<span className="badge badge-danger rounded-pill badge-xs">56</span>
          											</a>
          											<a href="javascript:void(0);" className="p-2 rounded flex items-center justify-between">
          												<span className="font-medium flex items-center"><i className="me-2 ti ti-star text-gray"></i>Starred</span>
          												<span className="text-xs font-semibold badge text-gray rounded-pill">46</span>
          											</a>
          											<a href="javascript:void(0);" className="p-2 rounded flex items-center justify-between">
          												<span className="font-medium flex items-center"><i className="me-2 ti ti-rocket text-gray"></i>Sent</span>
          												<span className="badge text-gray rounded-pill">14</span>
          											</a>
          											<a href="javascript:void(0);" className="p-2 rounded flex items-center justify-between">
          												<span className="font-medium flex items-center"><i className="me-2 ti ti-file text-gray"></i>Drafts</span>
          												<span className="badge text-gray rounded-pill">12</span>
          											</a>
          											<a href="javascript:void(0);" className="p-2 rounded flex items-center justify-between">
          												<span className="font-medium flex items-center"><i className="me-2 ti ti-trash text-gray"></i>Deleted</span>
          												<span className="badge text-gray rounded-pill">08</span>
          											</a>
          											<a href="javascript:void(0);" className="p-2 rounded flex items-center justify-between">
          												<span className="font-medium flex items-center"><i className="me-2 ti ti-info-octagon text-gray"></i>Spam</span>
          												<span className="badge text-gray rounded-pill">0</span>
          											</a>
          											<div>
          												<div className="more-menu">
          													<a href="javascript:void(0);" className="p-2 rounded flex items-center justify-between">
          														<span className="font-medium flex items-center"><i className="me-2 ti ti-location-up text-gray"></i>Important</span>
          														<span className="badge text-gray rounded-pill">12</span>
          													</a>
          													<a href="javascript:void(0);" className="p-2 rounded flex items-center justify-between">
          														<span className="font-medium flex items-center"><i className="me-2 ti ti-transition-top text-gray"></i>All Emails</span>
          														<span className="badge text-gray rounded-pill">34</span>
          													</a>
          												</div>
          												<div className="mt-2 view-all">
          													<a href="javascript:void(0);" className="font-medium viewall-button"><span>Show More</span><i className="ms-2 text-xs fa fa-chevron-down"></i></a>
          												</div>
          											</div>
          										</div>
          									</div>
          									<div className="mb-4 pb-4 border-b">
          										<div className="mb-2 flex items-center justify-between">
          											<h5>Labels</h5>
          											<a href="javascript:void(0);"><i className="text-primary text-base ti ti-square-rounded-plus-filled"></i></a>
          										</div>
          										<div>
          											<a href="javascript:void(0);" className="py-1 font-medium flex items-center text-gray-900">
          												<i className="me-2 text-green-600 ti ti-square-rounded"></i>
          												Team Events
          											</a>
          											<a href="javascript:void(0);" className="py-1 font-medium flex items-center text-gray-900">
          												<i className="me-2 text-yellow-600 ti ti-square-rounded"></i>
          												Work
          											</a>
          											<a href="javascript:void(0);" className="py-1 font-medium flex items-center text-gray-900">
          												<i className="me-2 text-red-600 ti ti-square-rounded"></i>
          												External
          											</a>	
          											<a href="javascript:void(0);" className="py-1 font-medium flex items-center text-gray-900">
          												<i className="me-2 ti ti-square-rounded text-skyblue"></i>
          												Projects
          											</a>
          											<div>
          												<div className="more-menu-2">
          													<a href="javascript:void(0);" className="py-1 font-medium flex items-center text-gray-900">
          														<i className="me-2 ti ti-square-rounded text-purple"></i>
          														Applications
          													</a>
          													<a href="javascript:void(0);" className="py-1 font-medium flex items-center text-gray-900">
          														<i className="me-2 text-blue-600 ti ti-square-rounded"></i>
          														Desgin
          													</a>
          												</div>
          												<div className="mt-2 view-all">
          													<a href="javascript:void(0);" className="font-medium viewall-button-2"><span>Show More</span><i className="ms-2 text-xs fa fa-chevron-down"></i></a>
          												</div>
          											</div>
          										</div>
          									</div>
          									<div className="mb-4 pb-4 border-b">
          										<div className="mb-2 flex items-center justify-between">
          											<h5>Folders</h5>
          											<a href="javascript:void(0);"><i className="text-primary text-base ti ti-square-rounded-plus-filled"></i></a>
          										</div>
          										<div>
          											<a href="javascript:void(0);" className="py-1 font-medium flex items-center text-gray-900">
          												<i className="me-2 text-red-600 ti ti-folder-filled"></i>
          												Projects
          											</a>
          											<a href="javascript:void(0);" className="py-1 font-medium flex items-center text-gray-900">
          												<i className="me-2 text-yellow-600 ti ti-folder-filled"></i>
          												Personal
          											</a>
          											<a href="javascript:void(0);" className="py-1 font-medium flex items-center text-gray-900">
          												<i className="me-2 text-green-600 ti ti-folder-filled"></i>
          												Finance
          											</a>	
          											<div>
          												<div className="more-menu-3">
          													<a href="javascript:void(0);" className="py-1 font-medium flex items-center text-gray-900">
          														<i className="me-2 text-blue-600 ti ti-folder-filled"></i>
          														Projects
          													</a>
          													<a href="javascript:void(0);" className="py-1 font-medium flex items-center text-gray-900">
          														<i className="me-2 text-primary ti ti-folder-filled"></i>
          														Personal
          													</a>
          												</div>
          												<div className="mt-2 view-all">
          													<a href="javascript:void(0);" className="font-medium viewall-button-3"><span>Show More</span><i className="ms-2 text-xs fa fa-chevron-down"></i></a>
          												</div>
          											</div>
          										</div>
          									</div>
          									<div className="rounded text-center p-4 bg-gray-900 relative">
          										<span className="bg-white mb-2 rounded-full avatar avatar-lg">
          											<i className="text-gray-900 ti ti-alert-triangle"></i>
          										</span>
          										<h6 className="text-white mb-3">Enjoy Unlimited Access on a small price monthly.</h6>
          										<a href="javascript:void(0);" className="btn btn-white">Upgrade Now <i className="ti ti-arrow-right"></i></a>
          										<div className="box-bg">
          											<span className="bg-right"><img src="/assets/img/bg/email-bg-01.png" alt="Img" /></span>
          											<span className="bg-left"><img src="/assets/img/bg/email-bg-02.png" alt="Img" /></span>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="bg-white flex-1 border-r border-b mail-notifications">
          						<div className="h-full active slimscroll">
          							<div className="slimscroll-active-sidebar">	
          								<div className="p-3">
          									<div className="flex-wrap flex items-center justify-between row-gap-3">
          										<div>
          											<h5 className="mb-1">Inbox</h5>
          											<div className="flex items-center">
          												<span>2345 Emails</span>
          												<i className="text-primary mx-1 ti ti-point-filled"></i>
          												<span>56 Unread</span>
          											</div>
          										</div>
          										<div className="flex items-center">
          											<div className="me-3 relative input-icon">
          												<span className="input-icon-addon">
          													<i className="ti ti-search"></i>
          												</span>
          												<input type="text" className="form-control" placeholder="Search Email" />
          											</div>
          											<div className="flex items-center">
          												<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-filter-edit"></i></a>
          												<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-settings"></i></a>
          												<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-refresh"></i></a>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="list-group list-group-flush mails-list">
          									<div className="p-3 border-b list-group-item">
          										<div className="mb-2 flex items-center">
          											<div className="flex-shrink-0 me-2 flex items-center form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          											<div className="flex-wrap flex items-center flex-1 row-gap-2">
          												<a href="/email-reply" className="me-2 avatar bg-purple avatar-rounded">
          													<span className="avatar-title">CD</span>
          												</a>
          												<div className="flex-1">
          													<div className="flex items-start justify-between">
          														<div>
          															<h6 className="mb-1"><a href="/email-reply">Justin Lapointe</a></h6>
          															<span className="font-semibold">Client Dashboard</span>
          														</div>
          														<div className="flex items-center">
          															<div className="dropdown">
          																<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          																	<i className="ti ti-dots"></i>
          																</button>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="/email-reply">Open Email</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Reply</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Reply All</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Forward</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Forward As Attachment</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Mark As Unread</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Move to Junk</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Mute</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Delete</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Archive</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Move To</a>
          																	</li>
          																</ul>
          															</div>
          															<span><i className="text-green-600 ti ti-point-filled"></i>3:13 PM</span>
          														</div>
          													</div>
          													<p>It seems that recipients are receiving...</p>
          												</div>
          											</div>
          										</div>
          										<div className="flex items-center justify-between">
          											<div className="flex items-center">
          												<span className="me-2 flex items-center btn btn-sm bg-transparent-dark"><i className="me-2 ti ti-folder-open"></i>3</span>
          												<span className="flex items-center btn btn-sm bg-transparent-dark"><i className="me-2 ti ti-photo"></i>+24</span>
          											</div>
          											<div className="flex items-center">
          												<span><i className="text-yellow-600 ti ti-star-filled"></i></span>
          												<span className="mx-2 badge badge-soft-info"><i className="me-1 ti ti-square"></i>Projects</span>
          												<a href="javascript:void(0);" className="badge badge-dark rounded-pill badge-xs">+1</a>
          											</div>
          										</div>
          									</div>
          									<div className="p-3 border-b list-group-item">
          										<div className="mb-2 flex items-center">
          											<div className="flex-shrink-0 me-2 flex items-center form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          											<div className="flex-wrap flex items-center flex-1 row-gap-2">
          												<a href="/email-reply" className="me-2 avatar avatar-md avatar-rounded">
          													<img src="/assets/img/profiles/avatar-01.jpg" alt="Img" />
          												</a>
          												<div className="flex-1">
          													<div className="flex items-start justify-between">
          														<div>
          															<h6 className="mb-1"><a href="/email-reply">Rufana</a></h6>
          															<span className="font-semibold">UI project</span>
          														</div>
          														<div className="flex items-center">
          															<div className="dropdown">
          																<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          																	<i className="ti ti-dots"></i>
          																</button>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="/email-reply">Open Email</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Reply</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Reply All</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Forward</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Forward As Attachment</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Mark As Unread</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Move to Junk</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Mute</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Delete</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Archive</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Move To</a>
          																	</li>
          																</ul>
          															</div>
          															<span><i className="text-red-600 ti ti-point-filled"></i>3:13 PM</span>
          														</div>
          													</div>
          													<p>Regardless, you can usually expect an increase</p>
          												</div>
          											</div>
          										</div>
          										<div className="flex items-center justify-between">
          											<a href="javascript:void(0);"><img src="/assets/img/icons/google-meet.svg" alt="Img" /></a>
          											<div className="flex items-center">
          												<span><i className="text-yellow-600 ti ti-star-filled"></i></span>
          												<span className="mx-2 badge badge-soft-purple"><i className="me-1 ti ti-square"></i>Applications</span>
          												<a href="javascript:void(0);" className="badge badge-dark rounded-pill badge-xs">+1</a>
          											</div>
          										</div>
          									</div>
          									<div className="p-3 border-b list-group-item">
          										<div className="mb-2 flex items-center">
          											<div className="flex-shrink-0 me-2 flex items-center form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          											<div className="flex-wrap flex items-center flex-1 row-gap-2">
          												<a href="/email-reply" className="me-2 avatar avatar-md avatar-rounded">
          													<img src="/assets/img/profiles/avatar-03.jpg" alt="Img" />
          												</a>
          												<div className="flex-1">
          													<div className="flex items-start justify-between">
          														<div>
          															<h6 className="mb-1"><a href="/email-reply">Cameron Drake</a></h6>
          															<span className="font-semibold">You’re missing</span>
          														</div>
          														<div className="flex items-center">
          															<div className="dropdown">
          																<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          																	<i className="ti ti-dots"></i>
          																</button>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="/email-reply">Open Email</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Reply</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Reply All</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Forward</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Forward As Attachment</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Mark As Unread</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Move to Junk</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Mute</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Delete</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Archive</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Move To</a>
          																	</li>
          																</ul>
          															</div>
          															<span><i className="text-red-600 ti ti-point-filled"></i>3:13 PM</span>
          														</div>
          													</div>
          													<p>Here are a few catchy email subject line examples </p>
          												</div>
          											</div>
          										</div>
          										<div className="flex items-center justify-between">
          											<div className="flex items-center">
          												<span className="text-sm flex items-center btn btn-sm bg-transparent-dark"><i className="me-2 ti ti-video"></i>1</span>
          											</div>
          											<div className="flex items-center">
          												<span><i className="text-yellow-600 ti ti-star-filled"></i></span>
          												<span className="mx-2 badge badge-soft-danger"><i className="me-1 ti ti-square"></i>External</span>
          												<a href="javascript:void(0);" className="badge badge-dark rounded-pill badge-xs">+1</a>
          											</div>
          										</div>
          									</div>
          									<div className="p-3 border-b list-group-item">
          										<div className="mb-2 flex items-center">
          											<div className="flex-shrink-0 me-2 flex items-center form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          											<div className="flex-wrap flex items-center flex-1 row-gap-2">
          												<a href="/email-reply" className="me-2 avatar avatar-md avatar-rounded">
          													<img src="/assets/img/profiles/avatar-04.jpg" alt="Img" />
          												</a>
          												<div className="flex-1">
          													<div className="flex items-start justify-between">
          														<div>
          															<h6 className="mb-1"><a href="/email-reply">Sean Hill</a></h6>
          															<span className="font-semibold">How Have You Progressed</span>
          														</div>
          														<div className="flex items-center">
          															<div className="dropdown">
          																<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          																	<i className="ti ti-dots"></i>
          																</button>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="/email-reply">Open Email</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Reply</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Reply All</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Forward</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Forward As Attachment</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Mark As Unread</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Move to Junk</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Mute</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Delete</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Archive</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Move To</a>
          																	</li>
          																</ul>
          															</div>
          															<span><i className="text-red-600 ti ti-point-filled"></i>3:13 PM</span>
          														</div>
          													</div>
          													<p>You can write effective retargeting subject</p>
          												</div>
          											</div>
          										</div>
          										<div className="flex items-center justify-between">
          											<div className="flex items-center">
          												<span className="flex items-center btn btn-sm bg-transparent-dark"><i className="me-2 ti ti-photo"></i>1</span>
          											</div>
          											<div className="flex items-center">
          												<span className="badge badge-soft-success"><i className="me-1 ti ti-square"></i>Team Events</span>
          											</div>
          										</div>
          									</div>
          									<div className="p-3 border-b list-group-item">
          										<div className="mb-2 flex items-center">
          											<div className="flex-shrink-0 me-2 flex items-center form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          											<div className="flex-wrap flex items-center flex-1 row-gap-2">
          												<a href="/email-reply" className="me-2 avatar avatar-md avatar-rounded">
          													<img src="/assets/img/profiles/avatar-05.jpg" alt="Img" />
          												</a>
          												<div className="flex-1">
          													<div className="flex items-start justify-between">
          														<div>
          															<h6 className="mb-1"><a href="/email-reply">Kevin Alley</a></h6>
          															<span className="font-semibold">Flash. Sale. Alert.</span>
          														</div>
          														<div className="flex items-center">
          															<div className="dropdown">
          																<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          																	<i className="ti ti-dots"></i>
          																</button>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="/email-reply">Open Email</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Reply</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Reply All</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Forward</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Forward As Attachment</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Mark As Unread</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Move to Junk</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Mute</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Delete</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Archive</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Move To</a>
          																	</li>
          																</ul>
          															</div>
          															<span><i className="text-red-600 ti ti-point-filled"></i>3:13 PM</span>
          														</div>
          													</div>
          													<p>You can also use casual language,</p>
          												</div>
          											</div>
          										</div>
          										<div className="flex items-center justify-between">
          											<div className="flex items-center">
          												<span className="flex items-center btn btn-sm bg-transparent-dark"><i className="me-2 ti ti-link"></i>1</span>
          											</div>
          											<div className="flex items-center">
          												<span className="me-2 badge badge-soft-danger"><i className="me-1 ti ti-square"></i>External</span>
          												<a href="javascript:void(0);" className="badge badge-dark rounded-pill badge-xs">+1</a>
          											</div>
          										</div>
          									</div>
          									<div className="p-3 border-b list-group-item">
          										<div className="mb-2 flex items-center">
          											<div className="flex-shrink-0 me-2 flex items-center form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          											<div className="flex-wrap flex items-center flex-1 row-gap-2">
          												<a href="/email-reply" className="me-2 avatar avatar-md avatar-rounded">
          													<img src="/assets/img/profiles/avatar-08.jpg" alt="Img" />
          												</a>
          												<div className="flex-1">
          													<div className="flex items-start justify-between">
          														<div>
          															<h6 className="mb-1"><a href="/email-reply">Linda Zimmer</a></h6>
          															<span className="font-semibold">Products the celebs are</span>
          														</div>
          														<div className="flex items-center">
          															<div className="dropdown">
          																<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          																	<i className="ti ti-dots"></i>
          																</button>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="/email-reply">Open Email</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Reply</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Reply All</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Forward</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Forward As Attachment</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Mark As Unread</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Move to Junk</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Mute</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Delete</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Archive</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Move To</a>
          																	</li>
          																</ul>
          															</div>
          															<span><i className="text-red-600 ti ti-point-filled"></i>3:13 PM</span>
          														</div>
          													</div>
          													<p>It seems that recipients are receiving...</p>
          												</div>
          											</div>
          										</div>
          										<div className="flex items-center justify-between">
          											<div className="flex items-center">
          												<span className="flex items-center btn btn-sm bg-transparent-dark"><i className="me-2 ti ti-link"></i>1</span>
          											</div>
          											<div className="flex items-center">
          												<span className="me-2 badge badge-soft-warning"><i className="me-1 ti ti-square"></i>Work</span>
          												<a href="javascript:void(0);" className="badge badge-dark rounded-pill badge-xs">+1</a>
          											</div>
          										</div>
          									</div>
          									<div className="p-3 border-b list-group-item">
          										<div className="mb-2 flex items-center">
          											<div className="flex-shrink-0 me-2 flex items-center form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          											<div className="flex-wrap flex items-center flex-1 row-gap-2">
          												<a href="/email-reply" className="me-2 bg-green-600 avatar avatar-rounded">
          													<span className="avatar-title">ER</span>
          												</a>
          												<div className="flex-1">
          													<div className="flex items-start justify-between">
          														<div>
          															<h6 className="mb-1"><a href="/email-reply">Emly Reachel</a></h6>
          															<span className="font-semibold">No Subject</span>
          														</div>
          														<div className="flex items-center">
          															<div className="dropdown">
          																<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          																	<i className="ti ti-dots"></i>
          																</button>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="/email-reply">Open Email</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Reply</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Reply All</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Forward</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Forward As Attachment</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Mark As Unread</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Move to Junk</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Mute</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Delete</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Archive</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Move To</a>
          																	</li>
          																</ul>
          															</div>
          															<span><i className="text-red-600 ti ti-point-filled"></i>3:13 PM</span>
          														</div>
          													</div>
          													<p>Announcing Fake Name Generator Premium</p>
          												</div>
          											</div>
          										</div>
          										<div className="flex items-center justify-between">
          											<div className="flex items-center">
          												<span className="flex items-center btn btn-sm bg-transparent-dark"><i className="me-2 ti ti-folder-open"></i>3</span>
          											</div>
          											<div className="flex items-center">
          												<span className="badge badge-soft-info"><i className="me-1 ti ti-square"></i>Projects</span>
          											</div>
          										</div>
          									</div>
          									<div className="p-3 list-group-item">
          										<div className="mb-2 flex items-center">
          											<div className="flex-shrink-0 me-2 flex items-center form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          											<div className="flex-wrap flex items-center flex-1 row-gap-2">
          												<a href="/email-reply" className="me-2 avatar avatar-md avatar-rounded">
          													<img src="/assets/img/profiles/avatar-07.jpg" alt="Img" />
          												</a>
          												<div className="flex-1">
          													<div className="flex items-start justify-between">
          														<div>
          															<h6 className="mb-1"><a href="/email-reply">Sean Hill</a></h6>
          															<span className="font-semibold">You’re missing</span>
          														</div>
          														<div className="flex items-center">
          															<div className="dropdown">
          																<button className="rounded-full btn btn-icon btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          																	<i className="ti ti-dots"></i>
          																</button>
          																<ul className="p-3 dropdown-menu dropdown-menu-end">
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="/email-reply">Open Email</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Reply</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Reply All</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Forward</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Forward As Attachment</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Mark As Unread</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Move to Junk</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Mute</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Delete</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Archive</a>
          																	</li>
          																	<li>
          																		<a className="rounded-sm dropdown-item" href="javascript:void(0);">Move To</a>
          																	</li>
          																</ul>
          															</div>
          															<span><i className="text-red-600 ti ti-point-filled"></i>3:13 PM</span>
          														</div>
          													</div>
          													<p>Regardless, you can usually expect an increase</p>
          												</div>
          											</div>
          										</div>
          										<div className="flex items-center justify-between">
          											<div className="flex items-center">
          												<span className="me-2 flex items-center btn btn-sm bg-transparent-dark"><i className="me-2 ti ti-folder-open"></i>3</span>
          												<span className="flex items-center btn btn-sm bg-transparent-dark"><i className="me-2 ti ti-photo"></i>+24</span>
          											</div>
          											<div className="flex items-center">
          												<span><i className="text-yellow-600 ti ti-star-filled"></i></span>
          												<span className="mx-2 badge badge-soft-info"><i className="me-1 ti ti-square"></i>Applications</span>
          												<a href="javascript:void(0);" className="badge badge-dark rounded-pill badge-xs">+1</a>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          				<div className="bg-white p-3 hidden sm:flex items-center justify-between footer">
          					<p className="mb-0">2014 - 2025 &copy; SmartHR.</p>
          					<p>Designed & Developed By <a href="javascript:void(0);" className="text-primary">Dreams</a></p>
          				</div>
          			</div>
        </div>
      </div>
    </MainWrapper>
  );
}
