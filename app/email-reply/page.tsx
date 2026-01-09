import { MainWrapper } from "@/components/layout/main-wrapper";

export default function EmailReplyPage() {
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
          					<div className="bg-white p-3 border-b mail-detail">
          						<div className="h-full active slimscroll">
          							<div className="slimscroll-active-sidebar">	
          								<div className="flex-wrap mb-3 pb-3 flex items-center justify-between border-b row-gap-2">
          									<div className="dropdown">
          										<button className="border btn btn-white dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          											<span className="me-1 rounded-full badge badge-dark badge-xs">5</span>
          											Peoples
          										</button>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);">Peoples</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);">Rufana</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);">Sean Hill</a>
          											</li>
          											<li>
          												<a className="rounded-sm dropdown-item" href="javascript:void(0);">Cameron Drake</a>
          											</li>
          										</ul>
          									</div>
          									<div className="flex items-center">
          										<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-arrow-back-up"></i></a>
          										<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-arrow-back-up-double"></i></a>
          										<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-arrow-forward"></i></a>
          										<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-bookmarks-filled"></i></a>
          										<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-archive-filled"></i></a>
          										<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-mail-opened-filled"></i></a>
          										<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-printer"></i></a>
          										<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="text-yellow-600 ti ti-star-filled"></i></a>
          									</div>
          								</div>
          								<div className="rounded p-3 mb-3 bg-light-500">
          									<div className="mb-3 pb-3 flex items-center flex-1 border-b">
          										<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          											<img src="/assets/img/profiles/avatar-01.jpg" alt="Img" />
          										</a>
          										<div className="flex-1">
          											<div className="flex-wrap flex items-start justify-between row-gap-2">
          												<div>
          													<h6 className="mb-1"><a href="javascript:void(0);">Angela Thomas</a></h6>
          													<p>Subject: Client Dashboard</p>
          												</div>
          												<div className="flex items-center">
          													<p className="me-2 mb-0">12:45 AM</p>
          													<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-arrow-back-up"></i></a>
          													<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-arrow-back-up-double"></i></a>
          													<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-printer"></i></a>
          												</div>
          											</div>
          										</div>
          									</div>
          									<div className="flex-wrap flex items-center row-gap-2">
          										<p className="mb-0 me-3 text-xs text-gray-900"><span className="text-gray">From: </span> Arman Janes</p>
          										<p className="mb-0 me-3 text-xs text-gray-900"><span className="text-gray">To: </span> Angela Thomas</p>
          										<p className="mb-0 text-xs text-gray-900"><span className="text-gray">Cc: </span> Angela Thomas, Justin Lapointe</p>
          									</div>
          								</div>
          								<div className="card shadow-none">
          									<div className="card-body">
          										<div>
          											<h6 className="mb-3">Dear Angela</h6>
          											<p className="text-gray-900">I am writing to request a meeting to discuss the progress and next steps for Project. 
          												We have reached a critical milestone, and I believe a 
          												discussion will help align our efforts and ensure we are on track to meet our goals.
          											</p>
          											<p className="text-gray-900">
          												am available on Tuesday and Thursday afternoons, 
          												but I am flexible and can adjust to a time that suits you best
          											</p>
          											<p className="text-gray-900">
          												Looking forward to your response.
          											</p>
          											<p className="text-gray-900">Best regards, <br /><b className="mt-1 font-medium flex">Arman</b> </p>
          										</div>
          										<div className="pt-3 my-3 flex items-center justify-between border-t">
          											<h5>Attachments</h5>
          											<a href="javascript:void(0);" className="text-primary font-medium">Download All</a>
          										</div>
          										<div className="flex items-center email-attach">
          											<a href="assets/img/media/email-attach-big-01.jpg" data-fancybox="gallery" className="me-3 avatar avatar-xl gallery-item">
          												<img src="/assets/img/media/email-attach-01.jpg" className="rounded" alt="img" />
          												<span className="avatar avatar-md avatar-rounded"><i className="ti ti-eye"></i></span>
          											</a>
          											<a href="assets/img/media/email-attach-big-02.jpg" data-fancybox="gallery" className="me-3 avatar avatar-xl gallery-item">
          												<img src="/assets/img/media/email-attach-02.jpg" className="rounded" alt="img" />
          												<span className="avatar avatar-md avatar-rounded"><i className="ti ti-eye"></i></span>
          											</a>
          											<a href="assets/img/media/email-attach-big-03.jpg" data-fancybox="gallery" className="me-3 avatar avatar-xl gallery-item">
          												<img src="/assets/img/media/email-attach-03.jpg" className="rounded" alt="img" />
          												<span className="avatar avatar-md avatar-rounded"><i className="ti ti-eye"></i></span>
          											</a>
          										</div>
          									</div>
          								</div>
          								<div className="card shadow-none">
          									<div className="card-body">
          										<div className="rounded p-3 mb-3 bg-light-500">
          											<div className="flex-wrap flex items-center flex-1 row-gap-2">
          												<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          													<img src="/assets/img/profiles/avatar-01.jpg" alt="Img" />
          												</a>
          												<div className="flex-1">
          													<div className="flex-wrap flex items-start justify-between row-gap-2">
          														<div>
          															<h6 className="mb-1"><a href="javascript:void(0);">Arman Janes</a></h6>
          															<div className="flex items-center">
          																<p className="mb-0"><span>To: </span> Me</p>
          																<div className="dropdown">
          																	<button className="border-0 p-0 text-gray-900 btn btn-icon dropdown-toggle bg-transparent btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          																	</button>
          																	<ul className="dropdown-menu dropdown-menu-end">
          																		<li>
          																			<a className="dropdown-item" href="javascript:void(0);"><span className="text-gray">From :</span> Arman Janes arman343@example.com</a>
          																		</li>
          																		<li>
          																			<a className="dropdown-item" href="javascript:void(0);"><span className="text-gray">To :</span> Angela Thomas ange4565@example.com</a>
          																		</li>
          																		<li>
          																			<a className="dropdown-item" href="javascript:void(0);"><span className="text-gray">Date :</span> 12 May 2025, 09:45 PM </a>
          																		</li>
          																	</ul>
          																</div>
          															</div>
          														</div>
          														<div className="flex items-center">
          															<p className="me-2 mb-0">Yesterday 01:22 AM</p>
          															<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-arrow-back-up"></i></a>
          															<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-arrow-back-up-double"></i></a>
          															<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-printer"></i></a>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          										<div>
          											<h6 className="mb-2">Dear Arman</h6>
          											<p className="text-gray-900">Introduction Mail from Techsolutions!!!</p>
          											<p className="text-gray-900">Best regards <br /><b className="mt-1 font-medium inline-flex">Arman</b></p>
          										</div>
          										<form action="email.html">
          											<div className="border rounded mt-3">
          												<div className="p-3 pb-2 relative border-b">
          													<div className="flex items-center tag-with-img">
          														<label className="me-2 form-label">To</label>
          														<input className="border-0 h-full input-tags form-control" id="inputBox" type="text" data-role="tagsinput"  name="Label" value="Angela Thomas"  />
          													</div>
          													<div className="flex items-center email-cc">
          														<a href="javascript:void(0);" className="me-2 inline-flex">Cc</a>
          														<a href="javascript:void(0);" className="inline-flex">Bcc</a>
          													</div>
          												</div>
          												<div className="p-3">
          													<div className="mb-3">
          														<textarea rows="2" className="border-0 p-0 form-control"></textarea>
          													</div>
          												</div>
          												<div className="p-3 flex items-center justify-between border-t">
          													<div className="flex items-center">
          														<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-paperclip"></i></a>
          														<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-photo"></i></a>
          														<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-link"></i></a>
          														<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-pencil"></i></a>
          														<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-mood-smile"></i></a>
          													</div>
          													<div className="flex items-center">
          														<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-calendar-repeat"></i></a>
          														<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-trash"></i></a>
          														<button type="submit" className="ms-2 inline-flex items-center btn btn-primary">Send <i className="ms-2 ti ti-arrow-right"></i></button>
          													</div>
          												</div>
          											</div>
          										</form>
          									</div>
          								</div>
          								<div className="text-center">
          									<a href="javascript:void(0);" className="btn btn-dark btn-sm">View Older Messages</a>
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
