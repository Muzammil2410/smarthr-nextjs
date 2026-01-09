import { MainWrapper } from "@/components/layout/main-wrapper";

export default function VideoCallPage() {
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
                                      <div className="relative input-icon-start">
                                          <span className="input-icon-addon">
          									<i className="ti ti-search"></i>
          								</span>
                                          <input type="text" className="form-control" placeholder="Search" />
                                      </div>
                                  </div>
                                  <div className="mb-2">
                                      <a href="#" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Add People</a>
                                  </div>
                                  <div className="ms-2 head-icons">
                                      <a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
                                          <i className="ti ti-chevrons-up"></i>
                                      </a>
                                  </div>
                              </div>
          
                          </div>
          
                          <div className="row">
          
                              
                              <div className="col-xxl-12">
                                  <div className="flex single-video">
                                      <div className="flex-1 join-video">
                                          <img src="/assets/img/video/video.jpg" className="img-fluid" alt="Logo" />
                                          <div className="chat-active-users">
                                              <div className="video-avatar">
                                                  <img src="/assets/img/video/user-01.jpg" className="img-fluid" alt="Logo" />
                                                  <div className="user-name">
                                                      <span>Joanne Conner</span>
                                                  </div>
                                              </div>
                                          </div>
          
                                          <div className="flex items-center record-item">
                                              <div className="me-2 record-time">
                                                  <span>40:12</span>
                                              </div>
                                              <a href="javascript:void(0);" className="video-expand btnFullscreen	">
                                                  <i className="ti ti-maximize"></i>
                                              </a>
                                          </div>
                                          <div className="more-icon">
                                              <a href="javascript:void(0);" className="mic-off">
                                                  <i className="bx bx-microphone-off"></i>
                                              </a>
                                          </div>
                                          <div className="flex-wrap flex items-center w-full call-overlay-bottom justify-content-sm-between">
                                              <a href="javascript:void(0);" className="rounded flex items-center justify-center options-icon guest-off"><i className="ti ti-user-off"></i></a>
                                              <div className="flex justify-center items-center call-option rounded-pill">
                                                  <a href="javascript:void(0);" className="rounded me-2 bg-gray-100 flex justify-center items-center options-icon"><i className="ti ti-microphone"></i></a>
                                                  <a href="javascript:void(0);" className="rounded me-2 bg-gray-100 flex justify-center items-center options-icon"><i className="ti ti-video"></i></a>
                                                  <a href="javascript:void(0);" className="rounded bg-red-600 flex justify-center items-center call-icon"><i className="ti ti-phone"></i></a>
                                                  <a href="javascript:void(0);" className="rounded mx-2 bg-gray-100 flex justify-center items-center options-icon"><i className="ti ti-volume"></i></a>
                                                  <a href="javascript:void(0);" className="rounded bg-gray-100 flex justify-center items-center options-icon"><i className="ti ti-device-imac-share"></i></a>
                                              </div>
                                              <a href="javascript:void(0);" className="rounded bg-gray-100 flex items-center justify-center options-icon" id="show-message"><i className="ti ti-dots"></i></a>
                                          </div>
                                      </div>
                                      <div className="right-user-side chat-rooms" id="chat-room">
                                          <div className="border-0 mb-0 card slime-grp">
                                              <div className="p-3 pb-0 border-0 card-header">
                                                  <div className="flex items-center justify-between">
                                                      <h5>Chat</h5>
                                                      <a href="#" className="mb-0 bg-red-600 rounded-full close_profile close_profile4 avatar avatar-sm">
                                                          <i className="ti ti-x"></i>
                                                      </a>
                                                  </div>
                                              </div>
                                              <div className="p-3 card-body slimscroll">
                                                  <div>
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
                                                                  <img src="/assets/img/users/user-01.jpg" alt="image" />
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
                                                                  <img src="/assets/img/users/user-01.jpg" alt="image" />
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
                                                                  <img src="/assets/img/users/user-01.jpg" alt="image" />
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
                                                                  <img src="/assets/img/users/user-01.jpg" alt="image" />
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
                                                                  <img src="/assets/img/users/user-02.jpg" alt="image" />
                                                              </div>
                                                          </div>
                                                          <div className="mb-0 chats">
                                                              <div className="flex-shrink-0 me-2 avatar avatar-md avatar-rounded">
                                                                  <img src="/assets/img/users/user-01.jpg" alt="image" />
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
                                                              <input type="text" className="form-control chat_form" placeholder="Enter Message....." />
                                                              <div className="send-chat comman-icon">
                                                                  <a href="#" className="rounded"><i data-feather="send"></i></a>
                                                              </div>
                                                          </form>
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
