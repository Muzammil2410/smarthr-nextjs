import { MainWrapper } from "@/components/layout/main-wrapper";

export default function GroupVideoCallPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          		<div className="page-wrapper">
          			<div className="pb-4 content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Calls</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Application
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Calls</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="me-2 mb-2">
          							<div className="me-1 relative inline-flex input-icon-start">
          								<span className="input-icon-addon">
          									<i className="ti ti-search"></i>
          								  </span>
          								<input type="text" className="form-control" placeholder="Search Notes" />
          							</div>
          						</div>
          						<div className="mb-2">
          							<a href="#" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add People</a>
          						</div>
          					</div>
          				</div>
          				
          
                          <div className="flex row-gap-3">
                              <div className="flex-1 main-img">
                                  <div className="call-img">
                                      <img src="/assets/img/call/call-01.jpg" className="rounded w-full img-fluid" alt="img" />
                                      <div className="w-full call-overlay-top">
                                          <div className="flex justify-between items-center">
                                              <div className="flex">
                                                  <a href="#" className="me-2 flex justify-center items-center rounded-full pin-icon"><i className="ti ti-pinned"></i></a>
                                                  <span className="flex items-center badge badge-dark">John L. Hoover</span>
                                              </div>
                                              <div className="flex justify-between items-center">
                                                  <span className="me-2 flex items-center text-gray-900 badge badge-light"><i className="ti ti-point-filled"></i>10:15</span>
                                                  <a href="javascript:void(0);" className="bg-gray-100 flex justify-center items-center rounded-full pin-icon win-maximize text-gray"><i className="ti ti-maximize"></i></a>
                                              </div>
                                          </div>
                                      </div>
                                      <div className="flex-wrap flex items-center w-full call-overlay-bottom justify-content-sm-between">
                                          <a href="javascript:void(0);" className="rounded flex items-center justify-center options-icon guest-off"><i className="ti ti-user-off"></i></a>
                                          <div className="flex justify-center items-center call-option rounded-pill">
                                              <a href="javascript:void(0);" className="rounded me-2 bg-gray-100 flex justify-center items-center options-icon"><i className="ti ti-microphone"></i></a>
                                              <a href="javascript:void(0);" className="rounded me-2 bg-gray-100 flex justify-center items-center options-icon"><i className="ti ti-video"></i></a>
                                              <a href="javascript:void(0);" className="rounded me-2 bg-gray-100 flex justify-center items-center options-icon"><i className="ti ti-message"></i></a>
                                              <a href="javascript:void(0);" className="rounded bg-red-600 flex justify-center items-center call-icon"><i className="ti ti-phone"></i></a>
                                              <a href="javascript:void(0);" className="rounded mx-2 bg-gray-100 flex justify-center items-center options-icon"><i className="ti ti-volume"></i></a>
                                              <a href="javascript:void(0);" className="rounded me-2 bg-gray-100 flex justify-center items-center options-icon"><i className="ti ti-mood-smile"></i></a>
                                              <a href="javascript:void(0);" className="rounded bg-gray-100 flex justify-center items-center options-icon"><i className="ti ti-device-imac-share"></i></a>
                                          </div>
                                          <a href="javascript:void(0);" className="rounded bg-gray-100 flex items-center justify-center options-icon" id="show-message"><i className="ti ti-dots"></i></a>
                                      </div>
                                  </div>
                              </div>
                              <div className="chat-active-users">
                                  <div className="others guests">
                                      <div className="mb-3 call-img">
                                          <img src="/assets/img/call/call-02.jpg" className="rounded img-fluid" alt="img" />
                                          <div className="call-overlay-sidetop">
                                              <a href="#" className="bg-gray-100 rounded-full pin-icon"><i className="ti ti-pinned"></i></a>
                                          </div>
                                          <div className="flex justify-center items-center w-full call-overlay-sidedown">
                                              <span className="text-xs text-gray-900 badge badge-light badge-sm">Joanne Conner</span>
                                          </div>
                                      </div>
                                      <div className="mb-3 call-img">
                                          <img src="/assets/img/call/call-03.jpg" className="rounded img-fluid" alt="img" />
                                          <div className="flex justify-center items-center w-full call-overlay-sidedown">
                                              <span className="text-xs text-gray-900 badge badge-light badge-sm">Thomas Benson</span>
                                          </div>
                                      </div>
                                      <div className="mb-3 call-img">
                                          <img src="/assets/img/call/call-04.jpg" className="rounded img-fluid" alt="img" />
                                          <div className="flex justify-center items-center w-full call-overlay-sidedown">
                                              <span className="text-xs text-gray-900 badge badge-light badge-sm">Kallie Amaro</span>
                                          </div>
                                      </div>
                                      <div className="mb-3 call-img">
                                          <img src="/assets/img/call/call-05.jpg" className="rounded img-fluid" alt="img" />
                                          <div className="flex justify-center items-center w-full call-overlay-sidedown">
                                              <span className="text-xs text-gray-900 badge badge-light badge-sm">Joanne Conner </span>
                                          </div>
                                      </div>
                                      <div className="call-img">
                                          <img src="/assets/img/call/call-06.jpg" className="rounded img-fluid" alt="img" />
                                          <div className="flex justify-center items-center w-full call-overlay-sidedown">
                                              <span className="text-xs text-gray-900 badge badge-light badge-sm">Diane Hollis</span>
                                          </div>
                                      </div>
                                  </div>
                              </div>
          					<div className="right-user-side chat-rooms" id="chat-room">
          						<div className="border-0 mb-0 card slime-grp">
          							<div
          								className="p-3 pb-0 border-0 card-header">
          								<div className="border-b">
          									<ul className="mb-3 items-center nav nav-pills chat-user-tabs" id="pills-tab" role="tablist">
          										<li className="flex-1 nav-item" role="presentation">
          											<button className="w-full nav-link btn-light btn active" data-bs-toggle="pill" data-bs-target="#pills-home" type="button" role="tab" aria-selected="true">
          												Chat
          											</button>
          										</li>
          										<li className="nav-item" role="presentation">
          											<button className="w-full nav-link btn btn-light" data-bs-toggle="pill" data-bs-target="#pills-profile" type="button" role="tab" aria-selected="false" tabindex="-1">
          												Partcipants(10)
          											</button>
          										</li>
          										<li><a href="#" className="mb-0 bg-red-600 rounded-full close_profile close_profile4 avatar avatar-sm">
          											<i className="ti ti-x"></i>
          										</a></li>
          									</ul>
          								</div>
          							</div>
          							<div className="p-3 card-body slimscroll">
          								<div className="tab-content">
          									<div className="tab-pane fade show active" id="pills-home" role="tabpanel">
          										<div className="p-0 chat-msg-blk">
          											<div className="chats">
          												<div className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-01.jpg" alt="image" />
          												</div>
          												<div className="flex-1 chat-content">
          													<div className="message-content">
          														<h4>Hi Everyone.!</h4>
          													</div>
          													<div className="flex justify-end chat-profile-name">
          														<h6>10:00 AM</h6>
          													</div>
          												</div>
          											</div>
          											<div className="chats chats-right">
          												<div className="flex-1 chat-content">
          													<div className="message-content">
          														<h4>Good Morning..! Today we have meeting about the new policy.</h4>
          													</div>
          													<div className="text-right chat-profile-name">
          														<h6><i className="bx bx-check-double"></i> 10:00</h6>
          													</div>
          												</div>
          												<div className="flex-shrink-0 ms-2 avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-02.jpg" alt="image" />
          												</div>
          											</div>
          											<div className="chats">
          												<div className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-01.jpg" alt="image" />
          												</div>
          												<div className="flex-1 chat-content">
          													<div className="message-content">
          														<h4>Great.! This is the second new product that comes in this week.</h4>
          													</div>
          													<div className="flex justify-end chat-profile-name">
          														<h6>10:00 AM</h6>
          													</div>
          												</div>
          											</div>
          											<div className="chats">
          												<div className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-01.jpg"
          														alt="image" />
          												</div>
          												<div className="flex-1 chat-content">
          													<div className="message-content">
          														<h4>Nice..which category it belongs to?</h4>
          													</div>
          													<div className="flex justify-end chat-profile-name">
          														<h6>10:00 AM</h6>
          													</div>
          												</div>
          											</div>
          											<div className="chats">
          												<div className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-01.jpg"
          														alt="image" />
          												</div>
          												<div className="flex-1 chat-content">
          													<div className="message-content">
          														<h4>Great.! This is the second new product that comes in
          															this week.</h4>
          													</div>
          													<div className="flex justify-end chat-profile-name">
          														<h6>10:00 AM</h6>
          													</div>
          												</div>
          											</div>
          											<div className="chats">
          												<div className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-01.jpg"
          														alt="image" />
          												</div>
          												<div className="flex-1 chat-content">
          													<div className="message-content">
          														<h4>Hi.! Good Morning all.</h4>
          													</div>
          													<div className="flex justify-end chat-profile-name">
          														<h6>10:00 AM</h6>
          													</div>
          												</div>
          											</div>
          											<div className="chats">
          												<div className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-01.jpg"
          														alt="image" />
          												</div>
          												<div className="flex-1 chat-content">
          													<div className="message-content">
          														<h4>Nice..which category it belongs to?</h4>
          													</div>
          													<div className="flex justify-end chat-profile-name">
          														<h6>10:00 AM</h6>
          													</div>
          												</div>
          											</div>
          											<div className="chats chats-right">
          												<div className="flex-1 chat-content">
          													<div className="message-content">
          														<h4>Good Morning..! Today we have meeting about the new
          															product.</h4>
          													</div>
          													<div className="text-right chat-profile-name">
          														<h6><i className="bx bx-check-double"></i> 10:00</h6>
          													</div>
          												</div>
          												<div className="flex-shrink-0 ms-2 avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-02.jpg"
          														alt="image" />
          												</div>
          											</div>
          											<div className="mb-0 chats">
          												<div className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          													<img src="/assets/img/users/user-01.jpg"
          														alt="image" />
          												</div>
          												<div className="flex-1 chat-content">
          													<div className="message-content">
          														<h4>Great.! This is the second new product that comes in
          															this week.</h4>
          													</div>
          													<div className="flex justify-end chat-profile-name">
          														<h6>10:00 AM</h6>
          													</div>
          												</div>
          											</div>
          										</div>
          										<div className="chat-footer">
          											<form>
          												<div className="smile-col comman-icon">
          													<a href="#"><i className="far fa-smile"></i></a>
          												</div>
          												<div className="attach-col comman-icon">
          													<a href="#"><i className="fas fa-paperclip"></i></a>
          												</div>
          												<div className="micro-col comman-icon">
          													<a href="#"><i className="bx bx-microphone"></i></a>
          												</div>
          												<input type="text" className="form-control chat_form"
          													placeholder="Enter Message....." />
          												<div className="send-chat comman-icon">
          													<a href="#" className="rounded"><i data-feather="send"></i></a>
          												</div>
          											</form>
          										</div>
          									</div>
          									<div className="tab-pane fade" id="pills-profile" role="tabpanel">
          										<div>
          											<div className="rounded p-2 mb-3 flex items-center justify-between bg-gray-100">
          												<div className="flex items-center">
          													<a href="#" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          														<img src="/assets/img/profiles/avatar-11.jpg" alt="Img" />
          													</a>
          													<div>
          														<h6 className="font-medium inline-flex items-center">
          															<a href="#">Anthony Lewis</a>
          														</h6>
          													</div>
          												</div>
          												<div className="flex items-center">
          													<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-microphone"></i></a>
          													<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-video"></i></a>
          												</div>
          											</div>
          											<div className="rounded p-2 mb-3 flex items-center justify-between bg-gray-100">
          												<div className="flex items-center">
          													<a href="#" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          														<img src="/assets/img/profiles/avatar-12.jpg" alt="Img" />
          													</a>
          													<div>
          														<h6 className="font-medium inline-flex items-center">
          															<a href="#">Harvey Smith</a>
          														</h6>
          													</div>
          												</div>
          												<div className="flex items-center">
          													<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-microphone"></i></a>
          													<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-video"></i></a>
          												</div>
          											</div>
          											<div className="rounded p-2 mb-3 flex items-center justify-between bg-gray-100">
          												<div className="flex items-center">
          													<a href="#" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          														<img src="/assets/img/profiles/avatar-13.jpg" alt="Img" />
          													</a>
          													<div>
          														<h6 className="font-medium inline-flex items-center">
          															<a href="#">Doglas Martini</a>
          														</h6>
          													</div>
          												</div>
          												<div className="flex items-center">
          													<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-microphone"></i></a>
          													<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-video"></i></a>
          												</div>
          											</div>
          											<div className="rounded p-2 mb-3 flex items-center justify-between bg-gray-100">
          												<div className="flex items-center">
          													<a href="#" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          														<img src="/assets/img/profiles/avatar-14.jpg" alt="Img" />
          													</a>
          													<div>
          														<h6 className="font-medium inline-flex items-center">
          															<a href="#">Brian Villalobos</a>
          														</h6>
          													</div>
          												</div>
          												<div className="flex items-center">
          													<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-microphone"></i></a>
          													<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-video"></i></a>
          												</div>
          											</div>
          											<div className="rounded p-2 mb-3 flex items-center justify-between bg-gray-100">
          												<div className="flex items-center">
          													<a href="#" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          														<img src="/assets/img/profiles/avatar-15.jpg" alt="Img" />
          													</a>
          													<div>
          														<h6 className="font-medium inline-flex items-center">
          															<a href="#">Linda Ray</a>
          														</h6>
          													</div>
          												</div>
          												<div className="flex items-center">
          													<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-microphone"></i></a>
          													<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-video"></i></a>
          												</div>
          											</div>
          											<div className="rounded p-2 mb-3 flex items-center justify-between bg-gray-100">
          												<div className="flex items-center">
          													<a href="#" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          														<img src="/assets/img/profiles/avatar-16.jpg" alt="Img" />
          													</a>
          													<div>
          														<h6 className="font-medium inline-flex items-center">
          															<a href="#">Benjamin</a>
          														</h6>
          													</div>
          												</div>
          												<div className="flex items-center">
          													<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-microphone"></i></a>
          													<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-video"></i></a>
          												</div>
          											</div>
          											<div className="rounded p-2 mb-3 flex items-center justify-between bg-gray-100">
          												<div className="flex items-center">
          													<a href="#" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          														<img src="/assets/img/profiles/avatar-17.jpg" alt="Img" />
          													</a>
          													<div>
          														<h6 className="font-medium inline-flex items-center">
          															<a href="#">Kaitlin</a>
          														</h6>
          													</div>
          												</div>
          												<div className="flex items-center">
          													<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-microphone"></i></a>
          													<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-video"></i></a>
          												</div>
          											</div>
          											<div className="rounded p-2 mb-3 flex items-center justify-between bg-gray-100">
          												<div className="flex items-center">
          													<a href="#" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          														<img src="/assets/img/profiles/avatar-18.jpg" alt="Img" />
          													</a>
          													<div>
          														<h6 className="font-medium inline-flex items-center">
          															<a href="#">Freda</a>
          														</h6>
          													</div>
          												</div>
          												<div className="flex items-center">
          													<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-microphone"></i></a>
          													<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-video"></i></a>
          												</div>
          											</div>
          											<div className="rounded p-2 mb-3 flex items-center justify-between bg-gray-100">
          												<div className="flex items-center">
          													<a href="#" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          														<img src="/assets/img/profiles/avatar-19.jpg" alt="Img" />
          													</a>
          													<div>
          														<h6 className="font-medium inline-flex items-center">
          															<a href="#">Alwin</a>
          														</h6>
          													</div>
          												</div>
          												<div className="flex items-center">
          													<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-microphone"></i></a>
          													<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-video"></i></a>
          												</div>
          											</div>
          											<div className="rounded p-2 flex items-center justify-between bg-gray-100">
          												<div className="flex items-center">
          													<a href="#" className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
          														<img src="/assets/img/profiles/avatar-20.jpg" alt="Img" />
          													</a>
          													<div>
          														<h6 className="font-medium inline-flex items-center">
          															<a href="#">Joseph Collins</a>
          														</h6>
          													</div>
          												</div>
          												<div className="flex items-center">
          													<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-microphone"></i></a>
          													<a href="#" className="btn btn-sm btn-icon"><i className="ti ti-video"></i></a>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
                          </div>
        </div>
      </div>
    </MainWrapper>
  );
}
